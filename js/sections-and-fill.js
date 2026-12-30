window.EduExam = window.EduExam || {};

/**
 * Mục chi tiết trong từng bài học SGK Kết nối tri thức (66 bài Tin học 6–9)
 * Đồng bộ 100% mã bài học theo Phụ lục III – Kế hoạch giáo dục môn Tin học 2026–2027
 * TRƯỜNG PTDT BÁN TRÚ THCS NGUYỄN KHUYẾN (Xã Cư Prao) – Tổ Toán – Tin – KHTN – GDTC – CN
 * + Câu hỏi mẫu dạng Điền khuyết (fill / ĐK) cho 4/4 dạng Trắc nghiệm (kèm câu hỏi tích hợp AI)
 */
window.EduExam.LESSON_SECTIONS = {
  // ===== TIN HỌC 6 (17 BÀI) =====
  "TIN6-B1": ["1. Thông tin và dữ liệu (Tr. 5)", "2. Tầm quan trọng của thông tin (Tr. 6)"],
  "TIN6-B2": ["1. Xử lí thông tin (Tr. 8)", "2. Xử lí thông tin trong máy tính (Tr. 9)"],
  "TIN6-B3": ["1. Biểu diễn thông tin trong máy tính (Tr. 11)", "2. Đơn vị đo thông tin (Tr. 13)"],
  "TIN6-B4": ["1. Mạng máy tính là gì? (Tr. 15)", "2. Lợi ích của mạng máy tính (Tr. 16)", "3. Các thành phần của mạng máy tính (Tr. 17)"],
  "TIN6-B5": ["1. Internet là gì? (Tr. 19)", "2. Đặc điểm và lợi ích của Internet (Tr. 20)"],
  "TIN6-B6": ["1. Tổ chức thông tin trên Internet (Tr. 23)", "2. Trình duyệt web (Tr. 24)"],
  "TIN6-B7": ["1. Máy tìm kiếm (Tr. 26)", "2. Thực hành tìm kiếm thông tin bằng từ khoá (Tr. 27)"],
  "TIN6-B8": ["1. Thư điện tử (Tr. 29)", "2. Tạo tài khoản và sử dụng thư điện tử (Tr. 31)"],
  "TIN6-B9": ["1. Một số tác hại và nguy cơ khi sử dụng Internet (Tr. 34)", "2. Bảo vệ thông tin cá nhân và tài khoản (Tr. 36)"],
  "TIN6-B10": ["1. Sơ đồ tư duy là gì? (Tr. 40)", "2. Tạo sơ đồ tư duy bằng phần mềm (Tr. 42)"],
  "TIN6-B11": ["1. Định dạng văn bản (Tr. 45)", "2. In văn bản (Tr. 47)"],
  "TIN6-B12": ["1. Trình bày thông tin ở dạng bảng (Tr. 49)", "2. Thực hành tạo và chỉnh sửa bảng (Tr. 51)"],
  "TIN6-B13": ["1. Công cụ tìm kiếm Ctrl+F (Tr. 53)", "2. Tìm kiếm và thay thế Ctrl+H (Tr. 54)"],
  "TIN6-B14": ["1. Lập kế hoạch và biên soạn sổ lưu niệm (Tr. 56)", "2. Hoàn thiện định dạng, căn lề trang và xuất bản tệp (Tr. 58)"],
  "TIN6-B15": ["1. Thuật toán là gì? (Tr. 61)", "2. Mô tả thuật toán bằng liệt kê và sơ đồ khối (Tr. 63)"],
  "TIN6-B16": ["1. Cấu trúc tuần tự (Tr. 66)", "2. Cấu trúc rẽ nhánh (Tr. 67)", "3. Cấu trúc lặp (Tr. 68)"],
  "TIN6-B17": ["1. Chương trình máy tính (Tr. 70)", "2. Thực hành tạo và gỡ lỗi chương trình trên Scratch (Tr. 72)"],

  // ===== TIN HỌC 7 (16 BÀI) =====
  "TIN7-B1": ["1. Thiết bị vào – ra cơ bản (Tr. 5)", "2. An toàn thiết bị máy tính (Tr. 7)"],
  "TIN7-B2": ["1. Hệ điều hành (Tr. 9)", "2. Phần mềm ứng dụng và phân loại tệp (Tr. 11)"],
  "TIN7-B3": ["1. Tổ chức lưu trữ tệp theo cây thư mục (Tr. 14)", "2. Sao lưu và phòng chống virus (Tr. 16)"],
  "TIN7-B4": ["1. Mạng xã hội trên Internet (Tr. 19)", "2. Các kênh trao đổi thông tin thông dụng (Tr. 21)"],
  "TIN7-B5": ["1. Giao tiếp văn minh trên mạng (Tr. 24)", "2. Ứng xử trước bắt nạt qua mạng (Tr. 26)"],
  "TIN7-B6": ["1. Phần mềm bảng tính (Tr. 29)", "2. Nhập và quản lí dữ liệu trên trang tính (Tr. 31)"],
  "TIN7-B7": ["1. Kiểu dữ liệu và công thức (Tr. 34)", "2. Sao chép công thức tự động (Tr. 36)"],
  "TIN7-B8": ["1. Sử dụng các hàm SUM, AVERAGE, MAX, MIN, COUNT (Tr. 39)", "2. Thực hành thống kê dữ liệu (Tr. 41)"],
  "TIN7-B9": ["1. Định dạng dữ liệu số, tiền tệ, ngày tháng (Tr. 44)", "2. Căn lề, gộp ô, kẻ viền và tô màu bảng tính (Tr. 46)"],
  "TIN7-B10": ["1. Chèn, xoá hàng cột và hoàn thiện bảng tính (Tr. 48)", "2. Thiết lập trang in và in bảng tính (Tr. 50)"],
  "TIN7-B11": ["1. Tạo bài trình chiếu và cấu trúc phân cấp (Tr. 53)", "2. Chèn ảnh, chọn chủ đề (Theme) và trình chiếu (Tr. 55)"],
  "TIN7-B12": ["1. Định dạng đối tượng chữ, ảnh và màu tương phản (Tr. 57)", "2. Hiệu ứng chuyển trang (Transitions) & đối tượng (Animations) (Tr. 59)"],
  "TIN7-B13": ["1. Chèn bảng số liệu, biểu đồ và đa phương tiện (Tr. 62)", "2. Trình chiếu thử nghiệm và hoàn thiện báo cáo dự án (Tr. 64)"],
  "TIN7-B14": ["1. Bài toán tìm kiếm (Tr. 66)", "2. Thuật toán tìm kiếm tuần tự (Tr. 68)"],
  "TIN7-B15": ["1. Ý tưởng chia đôi của tìm kiếm nhị phân (Tr. 71)", "2. Mô phỏng các bước tìm kiếm nhị phân (Tr. 73)"],
  "TIN7-B16": ["1. Bài toán sắp xếp (Tr. 76)", "2. Thuật toán sắp xếp nổi bọt & sắp xếp chọn (Tr. 78)"],

  // ===== TIN HỌC 8 (16 BÀI ĐỊNH HƯỚNG a + NHÁNH b) =====
  "TIN8-B1": ["1. Máy tính cơ khí (Tr. 5)", "2. Máy tính điện tử & 5 thế hệ (Tr. 7)", "3. Máy tính thay đổi thế giới (Tr. 9)"],
  "TIN8-B2": ["1. Đặc điểm của thông tin số (Tr. 11)", "2. Độ tin cậy của thông tin trong môi trường số (Tr. 12)"],
  "TIN8-B3": ["1. Tìm kiếm nâng cao (dấu ngoặc kép, filetype) (Tr. 14)", "2. Thực hành khai thác và tổng hợp nguồn tin (Tr. 15)"],
  "TIN8-B4": ["1. Sử dụng công nghệ kĩ thuật số có đạo đức, văn hoá (Tr. 17)", "2. Tôn trọng bản quyền sản phẩm số (Tr. 19)"],
  "TIN8-B5": ["1. Địa chỉ tương đối và địa chỉ tuyệt đối (Tr. 22)", "2. Ứng dụng giải quyết bài toán thực tế (Tr. 24)"],
  "TIN8-B6": ["1. Sắp xếp dữ liệu (Sort) (Tr. 27)", "2. Lọc dữ liệu (Filter) (Tr. 29)"],
  "TIN8-B7": ["1. Các dạng biểu đồ phổ biến (Cột, Đường, Tròn) (Tr. 33)", "2. Tạo và tuỳ chỉnh biểu đồ (Tr. 35)"],
  "TIN8-B8a": ["1. Tạo danh sách liệt kê (Bullets) và đánh số (Numbering) (Tr. 39)", "2. Chèn, bố trí hình ảnh và thiết kế trang bìa (Tr. 41)"],
  "TIN8-B9a": ["1. Tạo đầu trang (Header), chân trang (Footer) (Tr. 44)", "2. Đánh số trang tự động và căn chỉnh lề in (Tr. 46)"],
  "TIN8-B10a": ["1. Định dạng bố cục (Layout), phông chữ, màu nền (Tr. 49)", "2. Thêm số trang chiếu và chân trang tự động (Tr. 51)"],
  "TIN8-B11a": ["1. Sử dụng bản mẫu (Template) & Slide Master (Tr. 54)", "2. Chèn siêu liên kết (Hyperlink) tới tài liệu/video (Tr. 56)"],
  "TIN8-B8b-11b": ["1. Làm quen GIMP và chỉnh sửa ảnh cơ bản (Tr. 59)", "2. Quản lí lớp ảnh (Layer) và ghép ảnh sáng tạo (Tr. 66)"],
  "TIN8-B12": ["1. Từ thuật toán đến chương trình (Tr. 73)", "2. Chuyển kịch bản thành khối lệnh Scratch (Tr. 75)"],
  "TIN8-B13": ["1. Biến, hằng và 3 kiểu dữ liệu cơ bản (Tr. 76)", "2. Biểu thức số học, so sánh và lôgic (Tr. 78)"],
  "TIN8-B14": ["1. Cấu trúc tuần tự, rẽ nhánh lồng nhau, lặp có điều kiện (Tr. 80)", "2. Thực hành xây dựng trò chơi đoán số (Tr. 83)"],
  "TIN8-B15": ["1. Kiểm thử và phân loại lỗi chương trình (Tr. 86)", "2. Phát hiện và gỡ lỗi lôgic trên Scratch (Tr. 88)"],
  "TIN8-B16": ["1. Tin học trong các ngành nghề (Tr. 91)", "2. Bình đẳng giới trong lĩnh vực CNTT (Tr. 93)"],

  // ===== TIN HỌC 9 (17 BÀI ĐỊNH HƯỚNG a + NHÁNH b) =====
  "TIN9-B1": ["1. Thiết bị có gắn bộ xử lí thông tin (Tr. 5)", "2. Tác động của công nghệ kĩ thuật số (Tr. 7)"],
  "TIN9-B2": ["1. Vai trò thông tin trong giải quyết vấn đề (Tr. 10)", "2. 4 tiêu chí đánh giá chất lượng thông tin (Tr. 12)"],
  "TIN9-B3": ["1. Thiết lập bộ tiêu chí thẩm định nguồn tin (Tr. 14)", "2. Thực hành phát hiện sai lệch và trích dẫn nguồn (Tr. 15)"],
  "TIN9-B4": ["1. Tác động tiêu cực của công nghệ số (Tr. 16)", "2. Quy định pháp lí khi sử dụng Internet (Tr. 18)"],
  "TIN9-B5": ["1. Tìm hiểu phần mềm mô phỏng (PhET, GeoGebra) (Tr. 22)", "2. Lợi ích và giới hạn của mô phỏng trong học tập (Tr. 24)"],
  "TIN9-B6": ["1. Khai thác tham số đầu vào trên phần mềm mô phỏng (Tr. 25)", "2. So sánh kết quả mô phỏng với lí thuyết khoa học (Tr. 27)"],
  "TIN9-B7": ["1. Đính kèm đa phương tiện vào sơ đồ tư duy & trang chiếu (Tr. 29)", "2. Xuất bản và chia sẻ sản phẩm trực tuyến (Tr. 31)"],
  "TIN9-B8": ["1. Kết hợp slide, sơ đồ tư duy và video thuyết trình (Tr. 33)", "2. Cộng tác và thu nhận phản hồi qua bảng tương tác số (Tr. 35)"],
  "TIN9-B9a": ["1. Công cụ xác thực dữ liệu Data Validation (Tr. 38)", "2. Thiết lập danh sách chọn & cảnh báo lỗi nhập liệu (Tr. 40)"],
  "TIN9-B10a": ["1. Cú pháp hàm đếm có điều kiện COUNTIF (Tr. 43)", "2. Thực hành thống kê dữ liệu với COUNTIF (Tr. 45)"],
  "TIN9-B11a": ["1. Cú pháp hàm tính tổng có điều kiện SUMIF (Tr. 47)", "2. Thực hành tổng hợp thu – chi theo khoản mục (Tr. 49)"],
  "TIN9-B12a": ["1. Cú pháp hàm điều kiện IF và hàm IF lồng nhau (Tr. 51)", "2. Ứng dụng IF xếp loại và kiểm soát cân đối chi tiêu (Tr. 53)"],
  "TIN9-B13a": ["1. Liên kết dữ liệu giữa các trang tính (Sheet) (Tr. 55)", "2. Trực quan hoá biểu đồ và hoàn thiện quản lí tài chính (Tr. 57)"],
  "TIN9-B9b-13b": ["1. Giao diện phần mềm làm video và dòng thời gian Timeline (Tr. 59)", "2. Biên tập phân cảnh, chèn phụ đề, âm thanh và xuất .mp4 (Tr. 64)"],
  "TIN9-B14": ["1. Quy trình giải quyết vấn đề (Tr. 68)", "2. Kĩ thuật chia nhỏ (phân rã) bài toán (Tr. 70)"],
  "TIN9-B15": ["1. Khái niệm bài toán tin học (Input – Output) (Tr. 72)", "2. Chuyển giao nhiệm vụ cho máy tính thực hiện (Tr. 74)"],
  "TIN9-B16": ["1. Thực hành lập chương trình giải bài toán trên Scratch (Tr. 76)", "2. Chạy thử, gỡ lỗi luồng dữ liệu và tối ưu chương trình (Tr. 79)"],
  "TIN9-B17": ["1. Các nhóm nghề Tin học ứng dụng (ICT) & KHMT (CS) (Tr. 82)", "2. Bình đẳng giới và định hướng chọn tổ hợp THPT (Tr. 84)"]
};

window.EduExam.FILL_QUESTIONS = [
  {
    id: "Q6-FILL-01", subjectId: "tinhoc", grade: 6, lessonId: "TIN6-B1", yccdCode: "TIN6.A.01", type: "fill", level: "biet", status: "approved",
    content: "Điền từ thích hợp vào chỗ trống: Thông tin khi được ghi lên vật mang tin sẽ trở thành ..........",
    answerText: "dữ liệu", unit: "", explanation: "Dữ liệu là thông tin dưới dạng được chứa trong vật mang tin."
  },
  {
    id: "Q6-FILL-02", subjectId: "tinhoc", grade: 6, lessonId: "TIN6-B2", yccdCode: "TIN6.A.02", type: "fill", level: "biet", status: "approved",
    content: "Điền từ thích hợp: Quá trình xử lí thông tin gồm 4 bước: thu nhận, lưu trữ, xử lí và .......... thông tin.",
    answerText: "truyền", unit: "", explanation: "4 hoạt động: thu nhận, lưu trữ, xử lí và truyền thông tin."
  },
  {
    id: "Q6-FILL-03", subjectId: "tinhoc", grade: 6, lessonId: "TIN6-B3", yccdCode: "TIN6.A.03", type: "fill", level: "hieu", status: "approved",
    content: "Điền từ thích hợp: Mọi dữ liệu trong máy tính đều được mã hoá thành dãy .......... chỉ gồm hai kí hiệu 0 và 1.",
    answerText: "bit", unit: "", explanation: "Máy tính biểu diễn mọi dữ liệu bằng dãy bit (hệ nhị phân)."
  },
  {
    id: "Q6-FILL-04", subjectId: "tinhoc", grade: 6, lessonId: "TIN6-B4", yccdCode: "TIN6.B.01", type: "fill", level: "hieu", status: "approved",
    content: "Điền từ thích hợp: Mạng kết nối các thiết bị bằng sóng vô tuyến (không cần dây cáp) phổ biến hiện nay gọi là mạng ..........",
    answerText: "Wi-Fi (không dây)", unit: "", explanation: "Mạng không dây (Wi-Fi) sử dụng sóng vô tuyến."
  },
  {
    id: "Q6-FILL-05", subjectId: "tinhoc", grade: 6, lessonId: "TIN6-B8", yccdCode: "TIN6.C.03", type: "fill", level: "biet", status: "approved",
    content: "Điền kí hiệu còn thiếu: Địa chỉ thư điện tử có cấu trúc chuẩn là <tên_đăng_nhập> .......... <tên_miền>.",
    answerText: "@", unit: "", explanation: "Kí hiệu @ ngăn cách tên đăng nhập và tên miền máy chủ thư."
  },
  {
    id: "Q7-FILL-01", subjectId: "tinhoc", grade: 7, lessonId: "TIN7-B2", yccdCode: "TIN7.A.02", type: "fill", level: "biet", status: "approved",
    content: "Điền cụm từ thích hợp: .......... là phần mềm hệ thống quản lí phần cứng và làm môi trường để các phần mềm ứng dụng hoạt động.",
    answerText: "Hệ điều hành", unit: "", explanation: "Hệ điều hành (Windows, macOS, Linux, Android, iOS) điều khiển phần cứng và quản lí phần mềm ứng dụng."
  },
  {
    id: "Q7-FILL-02", subjectId: "tinhoc", grade: 7, lessonId: "TIN7-B7", yccdCode: "TIN7.E.02", type: "fill", level: "hieu", status: "approved",
    content: "Điền từ thích hợp: Trong bảng tính, hàm .......... dùng để tính tổng các giá trị số trong một vùng dữ liệu.",
    answerText: "SUM", unit: "", explanation: "Hàm SUM tính tổng các số."
  },
  {
    id: "Q8-FILL-01", subjectId: "tinhoc", grade: 8, lessonId: "TIN8-B5", yccdCode: "TIN8.E.01", type: "fill", level: "biet", status: "approved",
    content: "Điền kí hiệu thích hợp: Để biến địa chỉ tương đối B2 thành địa chỉ tuyệt đối trong Excel, ta thêm kí hiệu .......... trước cả tên cột và tên hàng.",
    answerText: "$", unit: "", explanation: "Kí hiệu $ cố định cột/hàng tạo thành $B$2."
  },
  {
    id: "Q8-FILL-02", subjectId: "tinhoc", grade: 8, lessonId: "TIN8-B6", yccdCode: "TIN8.E.02", type: "fill", level: "hieu", status: "approved",
    content: "Điền từ tiếng Anh thích hợp: Trong thẻ Data của Excel, lệnh .......... dùng để sắp xếp và lệnh Filter dùng để lọc dữ liệu.",
    answerText: "Sort", unit: "", explanation: "Sort là sắp xếp dữ liệu, Filter là lọc dữ liệu."
  },
  {
    id: "Q9-FILL-01", subjectId: "tinhoc", grade: 9, lessonId: "TIN9-B2", yccdCode: "TIN9.C.01", type: "fill", level: "biet", status: "approved",
    content: "Điền từ thích hợp: Bốn tiêu chí đánh giá chất lượng thông tin gồm: tính mới, tính chính xác, tính đầy đủ và tính ..........",
    answerText: "sử dụng được", unit: "", explanation: "4 tiêu chí chất lượng thông tin chuẩn SGK Tin học 9 KNTT."
  },
  {
    id: "Q9-FILL-02", subjectId: "tinhoc", grade: 9, lessonId: "TIN9-B11a", yccdCode: "TIN9.Ea.03", type: "fill", level: "hieu", status: "approved",
    content: "Điền tên hàm thích hợp: Trong Excel, hàm .......... dùng để tính tổng giá trị các ô thoả mãn một điều kiện cho trước.",
    answerText: "SUMIF", unit: "", explanation: "SUMIF(range, criteria, [sum_range]) tính tổng có điều kiện."
  },
  {
    id: "Q-TOAN6-FILL-01", subjectId: "toan", grade: 6, lessonId: "TOAN6-B2", yccdCode: "TOAN6.SH.02", type: "fill", level: "biet", status: "approved",
    content: "Điền số thích hợp: Số nguyên tố chẵn duy nhất trong tập hợp các số tự nhiên là số ..........",
    answerText: "2", unit: "", explanation: "2 là số nguyên tố chẵn duy nhất."
  },
  {
    id: "Q-KHTN8-FILL-01", subjectId: "khtn", grade: 8, lessonId: "KHTN8-B1", yccdCode: "KHTN8.HH.01", type: "fill", level: "biet", status: "approved",
    content: "Điền từ thích hợp: Dung dịch có giá trị pH = 7 là môi trường .........., không làm đổi màu giấy quỳ tím.",
    answerText: "trung tính", unit: "", explanation: "pH = 7 là môi trường trung tính."
  },
  {
    id: "Q-SD8-FILL-01", subjectId: "sudia", grade: 8, lessonId: "SD8-DL1", yccdCode: "SD8.DL.01", type: "fill", level: "biet", status: "approved",
    content: "Điền cụm từ thích hợp: Khí hậu Việt Nam mang tính chất .......... ẩm gió mùa.",
    answerText: "nhiệt đới", unit: "", explanation: "Khí hậu Việt Nam là nhiệt đới ẩm gió mùa."
  },
  {
    id: "Q-TA8-FILL-01", subjectId: "tienganh", grade: 8, lessonId: "TA8-U16", yccdCode: "TA8.HK1.01", type: "fill", level: "hieu", status: "approved",
    content: "Fill in the blank with ONE word: The Gong Culture Space in the Central Highlands is recognized by UNESCO as an intangible cultural ..........",
    answerText: "heritage", unit: "", explanation: "Intangible cultural heritage = di sản văn hoá phi vật thể."
  }
];
