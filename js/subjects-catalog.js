window.EduExam = window.EduExam || {};

/**
 * Hệ thống đa môn học Chương trình GDPT 2018 cấp THCS (Lớp 6, 7, 8, 9)
 * Bộ sách: Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)
 * Chuẩn đánh giá: TT 22/2021, CV 7991/BGDĐT, CV 3175 (Ngữ văn), CV 1498 & 1853/SGDĐT Đắk Lắk
 */
(function () {
  const mkLesson = (id, code, title, hk, examWindow, periods, yccdCode, competency, biet, hieu, vandung, subDiscipline = "") => ({
    id, code, title, hk, examWindow, periods, track: "all", yccdCode, competency, subDiscipline,
    yccd: { biet, hieu, vandung }
  });

  window.EduExam.SUBJECTS = {
    tinhoc: {
      id: "tinhoc",
      name: "Tin học",
      shortName: "Tin học",
      icon: "💻",
      color: "#1d4ed8",
      textbook: "Tin học – Kết nối tri thức với cuộc sống",
      defaultPreset: "cv7991_standard",
      legalNote: "CV 7991/BGDĐT-GDTrH & CV 1853/SGDĐT-GDPT Đắk Lắk (hỗ trợ kết hợp Thực hành máy tính)",
      grades: window.EduExam.CURRICULUM.grades
    },

    toan: {
      id: "toan",
      name: "Toán học",
      shortName: "Toán",
      icon: "📐",
      color: "#0369a1",
      textbook: "Toán – Kết nối tri thức với cuộc sống",
      defaultPreset: "cv7991_standard",
      legalNote: "CV 7991/BGDĐT-GDTrH & CV 1498/SGDĐT-GDPT Đắk Lắk (Năng lực TD, MH, GQ, GT, SD)",
      grades: {
        6: {
          id: 6, name: "Toán 6", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "T6-C1", code2018: "Số và Đại số", name: "Chương I–II: Tập hợp số tự nhiên & Tính chia hết",
              lessons: [
                mkLesson("TOAN6-B1", "Chương I", "Tập hợp số tự nhiên, các phép tính và luỹ thừa", 1, "GHK1", 12, "TOAN6.SH.01", "TD, GQ",
                  ["Nhận biết được tập hợp, phần tử thuộc tập hợp và cách ghi số tự nhiên, số La Mã."],
                  ["Thực hiện được các phép tính cộng, trừ, nhân, chia, luỹ thừa với số mũ tự nhiên và thứ tự thực hiện phép tính."],
                  ["Vận dụng tính chất phép tính để tính nhẩm, tính nhanh và giải quyết bài toán thực tiễn mua bán, tính chi phí."]),
                mkLesson("TOAN6-B2", "Chương II", "Tính chia hết, Số nguyên tố, ƯCLN và BCNN", 1, "GHK1", 12, "TOAN6.SH.02", "TD, GQ, MH",
                  ["Nhận biết được quan hệ chia hết, dấu hiệu chia hết cho 2, 3, 5, 9; khái niệm số nguyên tố, hợp số."],
                  ["Phân tích được một số tự nhiên ra thừa số nguyên tố; tìm được ƯCLN và BCNN của hai hay ba số."],
                  ["Vận dụng ƯCLN, BCNN giải quyết bài toán thực tiễn (chia nhóm, xếp hàng, chu kì gặp nhau)."])
              ]
            },
            {
              id: "T6-C3", code2018: "Số và Đại số", name: "Chương III: Số nguyên",
              lessons: [
                mkLesson("TOAN6-B3", "Chương III", "Tập hợp số nguyên và các phép tính với số nguyên", 1, "CHK1", 14, "TOAN6.SH.03", "TD, GQ",
                  ["Nhận biết được số nguyên âm, số đối và thứ tự trên tập hợp số nguyên Z."],
                  ["Thực hiện được cộng, trừ, nhân, chia số nguyên và quy tắc dấu ngoặc."],
                  ["Vận dụng số nguyên biểu diễn nhiệt độ, độ cao, lỗ lãi và giải bài toán thực tiễn."])
              ]
            },
            {
              id: "T6-C4", code2018: "Hình học trực quan", name: "Chương IV–V: Hình phẳng thực tiễn & Tính đối xứng",
              lessons: [
                mkLesson("TOAN6-B4", "Chương IV-V", "Các hình phẳng (tam giác đều, vuông, lục giác đều, hình thoi) & Đối xứng", 1, "CHK1", 14, "TOAN6.HH.01", "TD, MH, SD",
                  ["Nhận dạng được hình vuông, tam giác đều, lục giác đều, hình thoi, hình bình hành, hình thang cân và trục/tâm đối xứng."],
                  ["Tính được chu vi và diện tích các hình phẳng cơ bản từ kích thước cho trước."],
                  ["Vận dụng tính diện tích, chu vi để tính chi phí lát gạch, làm hàng rào trong thực tế."])
              ]
            },
            {
              id: "T6-C6", code2018: "Số và Đại số", name: "Chương VI–VII: Phân số và Số thập phân",
              lessons: [
                mkLesson("TOAN6-B5", "Chương VI", "Phân số và các phép tính phân số", 2, "GHK2", 14, "TOAN6.SH.04", "TD, GQ",
                  ["Nhận biết được phân số tối giản, hai phân số bằng nhau và hỗn số."],
                  ["Thực hiện được các phép tính cộng, trừ, nhân, chia phân số và hai bài toán cơ bản về phân số."],
                  ["Vận dụng tỉ số phần trăm, bài toán phân số giải quyết tình huống đời sống."]),
                mkLesson("TOAN6-B6", "Chương VII", "Số thập phân và ước lượng, làm tròn số", 2, "GHK2", 10, "TOAN6.SH.05", "TD, GQ",
                  ["Nhận biết được số thập phân âm, số đối và quy tắc làm tròn số thập phân."],
                  ["Thực hiện được bốn phép tính với số thập phân và tính tỉ số phần trăm."],
                  ["Giải quyết bài toán tính tiền điện, chiết khấu giảm giá, lãi suất tiết kiệm đơn giản."])
              ]
            },
            {
              id: "T6-C8", code2018: "Hình học & Thống kê", name: "Chương VIII–IX: Hình học phẳng cơ bản & Dữ liệu xác suất",
              lessons: [
                mkLesson("TOAN6-B7", "Chương VIII", "Điểm, đường thẳng, đoạn thẳng, tia và góc", 2, "CHK2", 14, "TOAN6.HH.02", "TD, SD",
                  ["Nhận biết được điểm, đường thẳng cắt nhau/song song, trung điểm đoạn thẳng, góc nhọn/vuông/tù/bẹt."],
                  ["Tính được độ dài đoạn thẳng nhờ trung điểm; đo và so sánh được số đo góc."],
                  ["Vận dụng kiến thức đoạn thẳng, góc mô tả các đối tượng hình học trong thực tế."]),
                mkLesson("TOAN6-B8", "Chương IX", "Dữ liệu, Biểu đồ cột và Xác suất thực nghiệm", 2, "CHK2", 10, "TOAN6.TK.01", "GT, MH, GQ",
                  ["Đọc và mô tả được dữ liệu từ bảng thống kê, biểu đồ tranh, biểu đồ cột và cột kép."],
                  ["Tính được xác suất thực nghiệm của một sự kiện trong trò chơi tung đồng xu, xúc xắc."],
                  ["Nhận xét xu hướng dữ liệu thực tiễn và đưa ra kết luận hợp lí từ biểu đồ."])
              ]
            }
          ]
        },
        7: {
          id: 7, name: "Toán 7", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "T7-C1", code2018: "Số và Đại số", name: "Chương I–II: Số hữu tỉ & Số thực",
              lessons: [
                mkLesson("TOAN7-B1", "Chương I", "Tập hợp số hữu tỉ Q và các phép tính", 1, "GHK1", 12, "TOAN7.SH.01", "TD, GQ",
                  ["Nhận biết được số hữu tỉ, số đối và thứ tự trên trục số."],
                  ["Thực hiện thành thạo phép tính cộng, trừ, nhân, chia, luỹ thừa số hữu tỉ và quy tắc chuyển vế."],
                  ["Vận dụng tính toán số hữu tỉ giải bài toán thực tiễn về tài chính, đo lường."]),
                mkLesson("TOAN7-B2", "Chương II", "Số vô tỉ, Căn bậc hai số học và Số thực R", 1, "CHK1", 10, "TOAN7.SH.02", "TD, GQ",
                  ["Nhận biết được số thập phân vô hạn tuần hoàn/không tuần hoàn, số vô tỉ, căn bậc hai số học và giá trị tuyệt đối."],
                  ["Tính được căn bậc hai số học của số chính phương và làm tròn số thực theo độ chính xác cho trước."],
                  ["Vận dụng căn bậc hai tính cạnh hình vuông, bán kính hình tròn trong bài toán thực tiễn."])
              ]
            },
            {
              id: "T7-C3", code2018: "Hình học phẳng", name: "Chương III–IV: Góc, Đường thẳng song song & Tam giác bằng nhau",
              lessons: [
                mkLesson("TOAN7-B3", "Chương III", "Góc ở vị trí đặc biệt, Tia phân giác & Hai đường thẳng song song", 1, "GHK1", 12, "TOAN7.HH.01", "TD, GT",
                  ["Nhận biết được góc kề bù, góc đối đỉnh, cặp góc so le trong/đồng vị và tiên đề Euclid."],
                  ["Tính được số đo góc dựa vào tính chất hai đường thẳng song song và tia phân giác."],
                  ["Chứng minh hai đường thẳng song song và giải thích cấu trúc song song trong thực tế."]),
                mkLesson("TOAN7-B4", "Chương IV", "Tổng ba góc tam giác và Các trường hợp bằng nhau của tam giác", 1, "CHK1", 16, "TOAN7.HH.02", "TD, GQ, GT",
                  ["Nêu được định lí tổng ba góc tam giác và 3 trường hợp bằng nhau của tam giác (c.c.c, c.g.c, g.c.g)."],
                  ["Chứng minh được hai tam giác bằng nhau, hai đoạn thẳng hoặc hai góc bằng nhau."],
                  ["Vận dụng tam giác bằng nhau đo khoảng cách gián tiếp (bề rộng con sông, chiều cao vật) và chứng minh tính chất tam giác cân."])
              ]
            },
            {
              id: "T7-C5", code2018: "Thống kê & Đại số", name: "Chương V–VII: Biểu đồ, Tỉ lệ thức & Đa thức một biến",
              lessons: [
                mkLesson("TOAN7-B5", "Chương V-VI", "Biểu đồ quạt tròn, Biểu đồ đoạn thẳng & Tỉ lệ thức, Đại lượng tỉ lệ", 2, "GHK2", 16, "TOAN7.DS.01", "MH, GQ",
                  ["Nhận biết được tỉ lệ thức, tính chất dãy tỉ số bằng nhau và đại lượng tỉ lệ thuận/nghịch."],
                  ["Tìm được x, y từ dãy tỉ số bằng nhau; đọc hiểu biểu đồ hình quạt tròn và biểu đồ đoạn thẳng."],
                  ["Giải bài toán thực tiễn chia tỉ lệ (chia sản lượng, tính số công nhân/thời gian hoàn thành công việc)."]),
                mkLesson("TOAN7-B6", "Chương VII", "Biểu thức đại số và Đa thức một biến", 2, "CHK2", 16, "TOAN7.DS.02", "TD, GQ",
                  ["Nhận biết được đa thức một biến, bậc, hệ số cao nhất, hệ số tự do và nghiệm của đa thức."],
                  ["Thực hiện được cộng, trừ, nhân, chia đa thức một biến."],
                  ["Thiết lập đa thức biểu diễn chu vi/diện tích/doanh thu và tính giá trị tại điều kiện thực tế."])
              ]
            },
            {
              id: "T7-C8", code2018: "Hình học & Xác suất", name: "Chương VIII–X: Xác suất, Đường đồng quy & Hình khối",
              lessons: [
                mkLesson("TOAN7-B7", "Chương VIII-X", "Biến cố, Quan hệ trong tam giác & Hình lăng trụ đứng", 2, "CHK2", 18, "TOAN7.HH.03", "TD, MH, GQ",
                  ["Nhận biết biến cố chắc chắn/không thể/ngẫu nhiên; bất đẳng thức tam giác; hình hộp chữ nhật, hình lập phương, lăng trụ đứng."],
                  ["Tính được xác suất biến cố đơn giản; tính diện tích xung quanh và thể tích hình lăng trụ đứng."],
                  ["Vận dụng tính thể tích bể nước, diện tích sơn phòng học hoặc lều trại hình lăng trụ đứng."])
              ]
            }
          ]
        },
        8: {
          id: 8, name: "Toán 8", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "T8-C1", code2018: "Số và Đại số", name: "Chương I–II: Đa thức nhiều biến & Hằng đẳng thức đáng nhớ",
              lessons: [
                mkLesson("TOAN8-B1", "Chương I", "Đơn thức, Đa thức nhiều biến và các phép tính", 1, "GHK1", 12, "TOAN8.DS.01", "TD, GQ",
                  ["Nhận biết được đơn thức, đa thức nhiều biến, đơn thức đồng dạng và bậc của đa thức."],
                  ["Thực hiện thu gọn, cộng, trừ, nhân đa thức và chia đa thức cho đơn thức."],
                  ["Biểu diễn các đại lượng thực tiễn (diện tích mảnh vườn, chi phí) bằng đa thức nhiều biến."]),
                mkLesson("TOAN8-B2", "Chương II", "7 Hằng đẳng thức đáng nhớ & Phân tích đa thức thành nhân tử", 1, "CHK1", 14, "TOAN8.DS.02", "TD, GQ",
                  ["Nhận biết và viết đúng 7 hằng đẳng thức đáng nhớ."],
                  ["Khai triển, rút gọn biểu thức và phân tích đa thức thành nhân tử bằng đặt nhân tử chung, hằng đẳng thức, nhóm hạng tử."],
                  ["Vận dụng hằng đẳng thức tính nhanh, tìm giá trị lớn nhất/nhỏ nhất hoặc giải phương trình tích."])
              ]
            },
            {
              id: "T8-C3", code2018: "Hình học phẳng", name: "Chương III–IV: Tứ giác & Định lí Thalès",
              lessons: [
                mkLesson("TOAN8-B3", "Chương III", "Tứ giác, Hình thang cân, Hình bình hành, Hình chữ nhật, Hình thoi, Hình vuông", 1, "GHK1", 16, "TOAN8.HH.01", "TD, GT, GQ",
                  ["Nêu được định nghĩa, tính chất và dấu hiệu nhận biết các loại tứ giác đặc biệt."],
                  ["Chứng minh một tứ giác là hình bình hành, hình chữ nhật, hình thoi hoặc hình vuông."],
                  ["Vận dụng tính chất các tứ giác đặc biệt vào bài toán chứng minh tổng hợp và thiết kế thực tiễn."]),
                mkLesson("TOAN8-B4", "Chương IV", "Định lí Thalès, Đường trung bình & Tính chất đường phân giác", 1, "CHK1", 12, "TOAN8.HH.02", "TD, MH, GQ",
                  ["Phát biểu được định lí Thalès thuận/đảo, tính chất đường trung bình và đường phân giác tam giác."],
                  ["Tính được độ dài đoạn thẳng chưa biết nhờ định lí Thalès và đường trung bình."],
                  ["Ứng dụng định lí Thalès đo gián tiếp chiều cao cây, toà nhà hoặc khoảng cách giữa hai điểm bị ngăn cách."])
              ]
            },
            {
              id: "T8-C6", code2018: "Đại số & Hình học", name: "Chương VI–IX: Phân thức đại số, Phương trình bậc nhất & Tam giác đồng dạng",
              lessons: [
                mkLesson("TOAN8-B5", "Chương VI-VII", "Phân thức đại số, Phương trình bậc nhất & Hàm số bậc nhất y = ax + b", 2, "GHK2", 20, "TOAN8.DS.03", "TD, MH, GQ",
                  ["Nhận biết điều kiện xác định phân thức, dạng phương trình bậc nhất ax+b=0 và đồ thị hàm số y=ax+b."],
                  ["Rút gọn, thực hiện phép tính phân thức; giải phương trình bậc nhất; vẽ đồ thị hàm số y=ax+b."],
                  ["Giải bài toán bằng cách lập phương trình (chuyển động, năng suất) và mô hình hoá cước taxi/tiền điện bằng hàm bậc nhất."]),
                mkLesson("TOAN8-B6", "Chương IX-X", "Tam giác đồng dạng, Định lí Pythagore & Hình chóp đều", 2, "CHK2", 20, "TOAN8.HH.03", "TD, MH, GQ",
                  ["Nêu được 3 trường hợp đồng dạng của tam giác, định lí Pythagore và công thức diện tích/thể tích hình chóp đều."],
                  ["Chứng minh hai tam giác đồng dạng, suy ra tỉ lệ thức độ dài; tính thể tích hình chóp tam giác/tứ giác đều."],
                  ["Vận dụng Pythagore và tam giác đồng dạng giải bài toán đo đạc thực tiễn."])
              ]
            }
          ]
        },
        9: {
          id: 9, name: "Toán 9", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "T9-C1", code2018: "Số và Đại số", name: "Chương I–III: Hệ phương trình, Bất phương trình & Căn thức",
              lessons: [
                mkLesson("TOAN9-B1", "Chương I-II", "Hệ hai phương trình bậc nhất hai ẩn & Bất phương trình bậc nhất một ẩn", 1, "GHK1", 16, "TOAN9.DS.01", "TD, MH, GQ",
                  ["Nhận biết nghiệm của hệ phương trình bậc nhất hai ẩn và bất đẳng thức, bất phương trình bậc nhất một ẩn."],
                  ["Giải được hệ phương trình bằng phương pháp thế, cộng đại số và giải bất phương trình bậc nhất một ẩn."],
                  ["Giải bài toán thực tiễn bằng cách lập hệ phương trình (năng suất, mua bán, hỗn hợp, chuyển động)."]),
                mkLesson("TOAN9-B2", "Chương III", "Căn bậc hai, Căn bậc ba và Biến đổi biểu thức chứa căn", 1, "CHK1", 14, "TOAN9.DS.02", "TD, GQ",
                  ["Nhận biết điều kiện xác định của căn thức bậc hai và khái niệm căn bậc ba."],
                  ["Thực hiện các phép biến đổi đơn giản, trục căn thức ở mẫu và rút gọn biểu thức chứa căn bậc hai."],
                  ["Vận dụng rút gọn căn thức tìm giá trị của x thoả mãn điều kiện cho trước hoặc tìm GTLN/GTNN."])
              ]
            },
            {
              id: "T9-C4", code2018: "Hình học phẳng", name: "Chương IV–V: Hệ thức lượng tam giác vuông & Đường tròn",
              lessons: [
                mkLesson("TOAN9-B3", "Chương IV", "Tỉ số lượng giác góc nhọn (sin, cos, tan, cot) & Hệ thức cạnh – góc", 1, "GHK1", 12, "TOAN9.HH.01", "TD, MH, GQ",
                  ["Nêu được định nghĩa sin, cos, tan, cot của góc nhọn trong tam giác vuông và tỉ số lượng giác các góc đặc biệt 30°, 45°, 60°."],
                  ["Giải được tam giác vuông khi biết hai yếu tố cạnh/góc."],
                  ["Vận dụng tỉ số lượng giác tính chiều cao tháp, góc nâng, khoảng cách an toàn trong thực tiễn."]),
                mkLesson("TOAN9-B4", "Chương V", "Đường tròn, Tiếp tuyến, Góc ở tâm và Góc nội tiếp", 1, "CHK1", 16, "TOAN9.HH.02", "TD, GT, GQ",
                  ["Nhận biết vị trí tương đối của đường thẳng và đường tròn, tính chất hai tiếp tuyến cắt nhau, độ dài cung và diện tích quạt tròn."],
                  ["Chứng minh đường thẳng là tiếp tuyến, tính số đo góc ở tâm, góc nội tiếp và diện tích hình quạt tròn."],
                  ["Giải bài toán hình học tổng hợp về đường tròn phục vụ ôn thi tuyển sinh vào lớp 10 THPT."])
              ]
            },
            {
              id: "T9-C6", code2018: "Đại số & Hình khối", name: "Chương VI–X: Hàm số y=ax², Phương trình bậc hai, Viète, Tứ giác nội tiếp & Hình trụ/nón/cầu",
              lessons: [
                mkLesson("TOAN9-B5", "Chương VI", "Hàm số y = ax², Phương trình bậc hai một ẩn & Định lí Viète", 2, "GHK2", 18, "TOAN9.DS.03", "TD, MH, GQ",
                  ["Nhận biết đồ thị Parabol y = ax² (a ≠ 0), công thức nghiệm biệt thức Δ và hệ thức Viète."],
                  ["Giải phương trình bậc hai; tính giá trị biểu thức đối xứng giữa hai nghiệm nhờ định lí Viète."],
                  ["Giải bài toán thực tiễn lập phương trình bậc hai và tìm tham số m thoả mãn điều kiện nghiệm."]),
                mkLesson("TOAN9-B6", "Chương VII-X", "Thống kê – Xác suất, Tứ giác nội tiếp & Hình trụ, Hình nón, Hình cầu", 2, "CHK2", 20, "TOAN9.HH.03", "TD, MH, GQ",
                  ["Nhận biết tứ giác nội tiếp, đa giác đều, công thức diện tích và thể tích hình trụ, hình nón, hình cầu."],
                  ["Chứng minh tứ giác nội tiếp; tính xác suất không gian mẫu; tính thể tích hình trụ/nón/cầu."],
                  ["Vận dụng giải bài toán tổng hợp không gian thực tế (thùng chứa, bồn nước, nón lá) chuẩn cấu trúc thi vào 10."])
              ]
            }
          ]
        }
      }
    },

    nguvan: {
      id: "nguvan",
      name: "Ngữ văn",
      shortName: "Ngữ văn",
      icon: "📖",
      color: "#b45309",
      textbook: "Ngữ văn – Kết nối tri thức với cuộc sống",
      defaultPreset: "nguvan_cv3175",
      legalNote: "Công văn 3175/BGDĐT-GDTrH & CV 7991: Đọc hiểu (4,0đ) + Viết (6,0đ), bắt buộc dùng ngữ liệu ngoài SGK!",
      grades: {
        6: {
          id: 6, name: "Ngữ văn 6", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "NV6-1", code2018: "Đọc hiểu văn bản", name: "Đọc hiểu Truyện đồng thoại, Thơ lục bát & Kí (Ngữ liệu ngoài SGK)",
              lessons: [
                mkLesson("NV6-B1", "Đọc hiểu HK1", "Truyện đồng thoại, Thơ lục bát & Văn bản miêu tả/biểu cảm", 1, "CHK1", 30, "NV6.DH.01", "NN, VH",
                  ["Nhận biết được ngôi kể, nhân vật, chi tiết tiêu biểu trong truyện; thể thơ lục bát, vần, nhịp và biện pháp tu từ (so sánh, nhân hoá, ẩn dụ)."],
                  ["Phân tích được tác dụng của biện pháp tu từ, ý nghĩa chi tiết và tình cảm của tác giả thể hiện qua ngữ liệu ngoài SGK."],
                  ["Rút ra được bài học ứng xử nhân văn và liên hệ thực tế bản thân từ văn bản đọc hiểu."]),
                mkLesson("NV6-B2", "Đọc hiểu HK2", "Truyện truyền thuyết, Cổ tích & Văn bản thông tin, Nghị luận", 2, "CHK2", 30, "NV6.DH.02", "NN, VH",
                  ["Nhận biết được yếu tố kì ảo trong truyền thuyết/cổ tích; sa-pô, đề mục trong văn bản thông tin; ý kiến, lí lẽ trong văn bản nghị luận."],
                  ["Giải thích được ý nghĩa của chi tiết kì ảo hoặc mối quan hệ giữa ý kiến, lí lẽ và bằng chứng trong văn bản."],
                  ["Đánh giá được thông điệp văn bản và kết nối với vấn đề bảo vệ thiên nhiên, truyền thống văn hoá."])
              ]
            },
            {
              id: "NV6-2", code2018: "Viết tạo lập văn bản", name: "Viết bài văn Tự sự, Biểu cảm & Nghị luận (6,0 điểm)",
              lessons: [
                mkLesson("NV6-B3", "Viết HK1", "Viết bài văn kể lại một trải nghiệm của bản thân / ghi lại cảm xúc về bài thơ lục bát", 1, "CHK1", 20, "NV6.VI.01", "NN, VH",
                  ["Xác định đúng yêu cầu về kiểu bài, ngôi kể thứ nhất, bố cục 3 phần Mở – Thân – Kết."],
                  ["Sắp xếp trình tự sự việc hợp lí, kết hợp kể chuyện với miêu tả và bộc lộ cảm xúc chân thực."],
                  ["Viết hoàn chỉnh bài văn giàu cảm xúc, diễn đạt mạch lạc, đúng chính tả và rút ra ý nghĩa sâu sắc từ trải nghiệm."]),
                mkLesson("NV6-B4", "Viết HK2", "Viết bài văn trình bày ý kiến về một hiện tượng đời sống / đóng vai nhân vật kể lại truyện", 2, "CHK2", 20, "NV6.VI.02", "NN, VH",
                  ["Nêu rõ được vấn đề nghị luận và lập trường đồng tình hay phản đối."],
                  ["Triển khai được lí lẽ thuyết phục kết hợp dẫn chứng thực tế tiêu biểu."],
                  ["Tạo lập bài văn nghị luận hoặc tự sự sáng tạo chặt chẽ, có góc nhìn riêng của học sinh lớp 6."])
              ]
            }
          ]
        },
        7: {
          id: 7, name: "Ngữ văn 7", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "NV7-1", code2018: "Đọc hiểu văn bản", name: "Đọc hiểu Truyện ngắn, Thơ bốn/năm chữ, Tản văn & Truyện ngụ ngôn",
              lessons: [
                mkLesson("NV7-B1", "Đọc hiểu HK1", "Truyện ngắn, Thơ bốn chữ – năm chữ & Tản văn, Tuỳ bút (Ngữ liệu ngoài SGK)", 1, "CHK1", 32, "NV7.DH.01", "NN, VH",
                  ["Nhận biết được đề tài, chủ đề, nhân vật, vần nhịp thơ bốn/năm chữ, biện pháp tu từ (nói giảm nói tránh, điệp ngữ, phó từ)."],
                  ["Phân tích được nét đặc sắc về tính cách nhân vật, hình ảnh thơ và tác dụng của các biện pháp nghệ thuật."],
                  ["Bày tỏ quan điểm cá nhân và rút ra thông điệp sống tích cực từ ngữ liệu mới."]),
                mkLesson("NV7-B2", "Đọc hiểu HK2", "Truyện ngụ ngôn, Tục ngữ, Truyện khoa học viễn tưởng & Văn bản nghị luận", 2, "CHK2", 32, "NV7.DH.02", "NN, VH",
                  ["Nhận biết được đặc điểm truyện ngụ ngôn, tục ngữ, yếu tố khoa học/tưởng tượng và luận điểm trong văn bản nghị luận."],
                  ["Giải thích được bài học ẩn dụ sâu xa trong truyện ngụ ngôn hoặc sự mạch lạc, liên kết của văn bản."],
                  ["Liên hệ giải quyết các tình huống đạo đức, ứng xử trong đời sống học đường."])
              ]
            },
            {
              id: "NV7-2", code2018: "Viết tạo lập văn bản", name: "Viết bài văn Phân tích nhân vật, Biểu cảm & Nghị luận xã hội",
              lessons: [
                mkLesson("NV7-B3", "Viết HK1", "Viết bài văn phân tích đặc điểm nhân vật / biểu cảm về con người hoặc sự việc", 1, "CHK1", 20, "NV7.VI.01", "NN, VH",
                  ["Đảm bảo cấu trúc bài văn phân tích/biểu cảm chuẩn mực, xác định đúng đối tượng."],
                  ["Lựa chọn dẫn chứng chi tiết tiêu biểu để làm nổi bật phẩm chất nhân vật hoặc tình cảm sâu sắc."],
                  ["Viết bài văn mạch lạc, giàu sức gợi, thể hiện sự cảm thụ tinh tế và chính kiến cá nhân."]),
                mkLesson("NV7-B4", "Viết HK2", "Viết bài văn nghị luận về một vấn đề trong đời sống (tán thành / phản đối)", 2, "CHK2", 20, "NV7.VI.02", "NN, VH",
                  ["Xác định đúng vấn đề nghị luận và cấu trúc luận điểm – lí lẽ – bằng chứng."],
                  ["Lập luận sắc sảo, có dẫn chứng xác thực từ đời sống xã hội và trường học."],
                  ["Hoàn thiện bài nghị luận có sức thuyết phục cao, đề xuất giải pháp thực tế phù hợp lứa tuổi."])
              ]
            }
          ]
        },
        8: {
          id: 8, name: "Ngữ văn 8", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "NV8-1", code2018: "Đọc hiểu văn bản", name: "Đọc hiểu Truyện lịch sử, Thơ Đường luật, Hài kịch & Truyện cười",
              lessons: [
                mkLesson("NV8-B1", "Đọc hiểu HK1", "Truyện lịch sử, Thơ thất ngôn bát cú / tứ tuyệt Đường luật & Văn bản nghị luận", 1, "CHK1", 32, "NV8.DH.01", "NN, VH",
                  ["Nhận biết bối cảnh lịch sử, luật thơ Đường (niêm, luật, vần, đối), từ tượng hình/tượng thanh, đảo ngữ, câu hỏi tu từ."],
                  ["Phân tích giá trị biểu đạt của nghệ thuật đối, đảo ngữ và tư tưởng yêu nước, nhân đạo trong văn bản."],
                  ["Liên hệ trách nhiệm của thế hệ trẻ đối với lịch sử, văn hoá dân tộc."]),
                mkLesson("NV8-B2", "Đọc hiểu HK2", "Truyện hiện đại, Thơ tự do & Hài kịch (Ngữ liệu ngoài SGK)", 2, "CHK2", 32, "NV8.DH.02", "NN, VH",
                  ["Nhận biết xung đột kịch, lời thoại, chi tiết trào phúng, thành phần biệt lập và mạch cảm xúc thơ tự do."],
                  ["Phân tích hiệu quả tiếng cười phê phán hoặc vẻ đẹp tâm hồn con người trong ngữ liệu ngoài SGK."],
                  ["Đánh giá ý nghĩa nhân sinh của tác phẩm đối với lối sống hiện đại."])
              ]
            },
            {
              id: "NV8-2", code2018: "Viết tạo lập văn bản", name: "Viết bài văn Nghị luận xã hội & Phân tích tác phẩm văn học",
              lessons: [
                mkLesson("NV8-B3", "Viết HK1", "Viết bài văn nghị luận về một vấn đề đời sống / phân tích bài thơ Đường luật", 1, "CHK1", 20, "NV8.VI.01", "NN, VH",
                  ["Xác định đúng trọng tâm đề bài, triển khai bố cục rõ ràng."],
                  ["Kết hợp nhuần nhuyễn phân tích nội dung chủ đề và nét đặc sắc nghệ thuật (hoặc lí lẽ – dẫn chứng xã hội)."],
                  ["Viết bài văn chặt chẽ, sâu sắc, thể hiện tư duy độc lập và ngôn từ trong sáng."]),
                mkLesson("NV8-B4", "Viết HK2", "Viết bài văn phân tích một tác phẩm truyện / nghị luận về vấn đề đặt ra từ tác phẩm", 2, "CHK2", 20, "NV8.VI.02", "NN, VH",
                  ["Giới thiệu tác giả, tác phẩm và khái quát chủ đề chính."],
                  ["Phân tích được cốt truyện, tình huống, nhân vật và nghệ thuật trần thuật đặc sắc."],
                  ["Đánh giá giá trị tư tưởng – thẩm mĩ của tác phẩm và liên hệ thực tiễn sâu sắc."])
              ]
            }
          ]
        },
        9: {
          id: 9, name: "Ngữ văn 9", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "NV9-1", code2018: "Đọc hiểu văn bản", name: "Đọc hiểu Truyện truyền kì, Truyện thơ Nôm, Thơ song thất lục bát & Truyện trinh thám/Bi kịch",
              lessons: [
                mkLesson("NV9-B1", "Đọc hiểu HK1", "Truyện truyền kì, Thơ song thất lục bát, Truyện thơ Nôm & Văn bản nghị luận", 1, "CHK1", 34, "NV9.DH.01", "NN, VH",
                  ["Nhận biết đặc trưng thể loại truyền kì, song thất lục bát, truyện thơ Nôm, điển tích – điển cố, cách dẫn trực tiếp/gián tiếp."],
                  ["Phân tích giá trị nghệ thuật và tư tưởng nhân văn, khát vọng công lí trong ngữ liệu ngoài SGK."],
                  ["Trình bày suy nghĩ phản biện và bài học nhân sinh có chiều sâu từ văn bản."]),
                mkLesson("NV9-B2", "Đọc hiểu HK2", "Thơ hiện đại, Truyện ngắn hiện đại, Bi kịch & Văn bản thông tin tổng hợp", 2, "CHK2", 34, "NV9.DH.02", "NN, VH",
                  ["Nhận biết kết cấu, điểm nhìn trần thuật, xung đột bi kịch, câu rút gọn/đặc biệt và các phương tiện phi ngôn ngữ."],
                  ["Phân tích sự kết hợp hài hoà giữa nội dung tư tưởng và hình thức nghệ thuật trong ngữ liệu mới."],
                  ["Liên hệ sâu sắc với trách nhiệm công dân và định hướng giá trị sống của học sinh cuối cấp THCS."])
              ]
            },
            {
              id: "NV9-2", code2018: "Viết tạo lập văn bản", name: "Viết đoạn/bài Nghị luận văn học & Nghị luận xã hội (Chuẩn thi vào 10)",
              lessons: [
                mkLesson("NV9-B3", "Viết HK1", "Viết bài văn nghị luận về một vấn đề cần giải quyết / phân tích tác phẩm thơ/truyện", 1, "CHK1", 22, "NV9.VI.01", "NN, VH",
                  ["Đảm bảo cấu trúc chuẩn nghị luận, nêu đúng vấn đề trọng tâm cần giải quyết."],
                  ["Triển khai hệ thống luận điểm mạch lạc, phản biện góc nhìn trái chiều và đưa dẫn chứng thuyết phục."],
                  ["Đề xuất hệ thống giải pháp khả thi, sáng tạo; diễn đạt giàu sức biểu cảm và lập luận sắc bén."]),
                mkLesson("NV9-B4", "Viết HK2", "Viết đoạn văn NLVH (2,0đ) và bài văn NLXH (4,0đ) chuẩn cấu trúc tuyển sinh lớp 10 Đắk Lắk", 2, "CHK2", 22, "NV9.VI.02", "NN, VH",
                  ["Tuân thủ dung lượng, hình thức đoạn văn và bài văn nghị luận."],
                  ["Phân tích tinh tế đặc sắc nghệ thuật – nội dung ngữ liệu và bàn luận vấn đề xã hội đa chiều."],
                  ["Tạo lập bài viết có chiều sâu tư duy, ngôn ngữ chuẩn xác, sáng tạo đáp ứng chuẩn đầu ra lớp 9."])
              ]
            }
          ]
        }
      }
    },

    khtn: {
      id: "khtn",
      name: "Khoa học tự nhiên",
      shortName: "KHTN",
      icon: "🧪",
      color: "#059669",
      textbook: "Khoa học tự nhiên – Kết nối tri thức với cuộc sống",
      defaultPreset: "cv7991_standard",
      isIntegrated: true,
      subDisciplines: ["Vật lí", "Hoá học", "Sinh học"],
      legalNote: "Môn tích hợp 3 phân môn (Vật lí – Hoá học – Sinh học) · Chuẩn CV 7991 & Sở GD&ĐT Đắk Lắk",
      grades: {
        6: {
          id: 6, name: "KHTN 6", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "KHTN6-1", code2018: "Chất & Sự biến đổi", name: "Mở đầu, Đo lường & Các thể của chất, Oxygen, Hỗn hợp",
              lessons: [
                mkLesson("KHTN6-B1", "Chương I", "Mở đầu về KHTN & Đo chiều dài, khối lượng, thời gian, nhiệt độ", 1, "GHK1", 14, "KHTN6.VL.01", "NT, TH",
                  ["Nêu được các quy tắc an toàn phòng thực hành, đơn vị đo chiều dài (m), khối lượng (kg), thời gian (s), nhiệt độ (°C)."],
                  ["Lựa chọn đúng dụng cụ đo có GHĐ và ĐCNN phù hợp với vật cần đo."],
                  ["Vận dụng thao tác đo chính xác và xử lí sai số trong thí nghiệm thực tế."], "Vật lí"),
                mkLesson("KHTN6-B2", "Chương II-IV", "Các thể của chất, Oxygen – Không khí, Vật liệu & Tách chất khỏi hỗn hợp", 1, "CHK1", 22, "KHTN6.HH.01", "NT, TH, VD",
                  ["Nhận biết 3 thể rắn–lỏng–khí, thành phần không khí (21% O₂, 78% N₂), hỗn hợp đồng nhất và không đồng nhất."],
                  ["Giải thích được sự nóng chảy, sôi, bay hơi và phân biệt phương pháp lọc, cô cạn, chiết."],
                  ["Đề xuất phương pháp tách muối ăn từ nước biển hoặc tách dầu ăn lẫn nước trong đời sống."], "Hoá học")
              ]
            },
            {
              id: "KHTN6-2", code2018: "Vật sống", name: "Tế bào, Cơ thể đa bào & Đa dạng thế giới sống",
              lessons: [
                mkLesson("KHTN6-B3", "Chương V-VII", "Tế bào, Từ tế bào đến cơ thể & Đa dạng sinh học (Virus, Vi khuẩn, Thực vật, Động vật)", 1, "CHK1", 30, "KHTN6.SH.01", "NT, VD",
                  ["Nêu được 3 thành phần chính của tế bào, cấp độ tổ chức cơ thể và 5 giới sinh vật."],
                  ["Phân biệt tế bào nhân sơ/nhân thực, tế bào thực vật/động vật; phân biệt virus và vi khuẩn."],
                  ["Đề xuất biện pháp phòng tránh bệnh do virus/vi khuẩn và bảo vệ đa dạng sinh học rừng Tây Nguyên."], "Sinh học")
              ]
            },
            {
              id: "KHTN6-3", code2018: "Năng lượng & Trái Đất", name: "Lực, Năng lượng & Trái Đất – Bầu trời",
              lessons: [
                mkLesson("KHTN6-B4", "Chương VIII-X", "Lực, Trọng lượng, Lực ma sát, Năng lượng & Hệ Mặt Trời", 2, "CHK2", 34, "KHTN6.VL.02", "NT, TH, VD",
                  ["Nhận biết tác dụng của lực, lực tiếp xúc/không tiếp xúc, đơn vị lực (N), các dạng năng lượng và các hành tinh Hệ Mặt Trời."],
                  ["Biểu diễn được lực bằng mũi tên; giải thích nguyên nhân xuất hiện lực ma sát và các pha của Mặt Trăng."],
                  ["Vận dụng công thức P = 10.m, cách tăng/giảm ma sát có ích và đề xuất giải pháp tiết kiệm năng lượng điện."], "Vật lí")
              ]
            }
          ]
        },
        7: {
          id: 7, name: "KHTN 7", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "KHTN7-1", code2018: "Chất & Nguyên tử", name: "Nguyên tử, Bảng tuần hoàn & Phân tử, Hoá trị",
              lessons: [
                mkLesson("KHTN7-B1", "Chương I-II", "Nguyên tử, Nguyên tố hoá học, Bảng tuần hoàn, Phân tử & Công thức hoá học", 1, "GHK1", 26, "KHTN7.HH.01", "NT, TH, VD",
                  ["Nêu được cấu tạo nguyên tử (p, n, e), kí hiệu hoá học, nguyên tắc sắp xếp Bảng tuần hoàn và khái niệm liên kết ion/cộng hoá trị."],
                  ["Tính được khối lượng phân tử (amu) và xác định phần trăm khối lượng các nguyên tố trong hợp chất."],
                  ["Lập được công thức hoá học của hợp chất dựa vào quy tắc hoá trị và phần trăm nguyên tố."], "Hoá học")
              ]
            },
            {
              id: "KHTN7-2", code2018: "Năng lượng", name: "Tốc độ, Âm thanh, Ánh sáng & Từ trường",
              lessons: [
                mkLesson("KHTN7-B2", "Chương III-VI", "Tốc độ, Đồ thị quãng đường – thời gian, Sóng âm, Phản xạ ánh sáng & Nam châm", 1, "CHK1", 34, "KHTN7.VL.01", "NT, TH, VD",
                  ["Nêu được công thức tốc độ v = s/t, đơn vị tần số (Hz), định luật phản xạ ánh sáng và đặc điểm từ trường nam châm."],
                  ["Đọc hiểu đồ thị s–t; giải thích độ cao/độ to của âm, sự tạo ảnh qua gương phẳng và cách chế tạo nam châm điện."],
                  ["Tính tốc độ chuyển động, khoảng cách an toàn giao thông và đề xuất biện pháp chống ô nhiễm tiếng ồn."], "Vật lí")
              ]
            },
            {
              id: "KHTN7-3", code2018: "Vật sống", name: "Trao đổi chất, Quang hợp, Hô hấp, Cảm ứng & Sinh sản",
              lessons: [
                mkLesson("KHTN7-B3", "Chương VII-X", "Quang hợp, Hô hấp tế bào, Trao đổi nước ở sinh vật & Sinh trưởng, Sinh sản", 2, "CHK2", 40, "KHTN7.SH.01", "NT, TH, VD",
                  ["Viết được phương trình chữ quang hợp và hô hấp tế bào; nêu các hình thức sinh sản vô tính/hữu tính."],
                  ["Giải thích vai trò của khí khổng, mạch gỗ/mạch rây và mối quan hệ giữa quang hợp với hô hấp tế bào."],
                  ["Vận dụng kiến thức tưới nước, bón phân hợp lí và nhân giống vô tính (giâm, chiết, ghép) cho cây trồng cà phê/sầu riêng."], "Sinh học")
              ]
            }
          ]
        },
        8: {
          id: 8, name: "KHTN 8", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "KHTN8-1", code2018: "Phản ứng hoá học", name: "Phản ứng hoá học, Mol, Tỉ khối, Dung dịch, Acid – Base – Muối",
              lessons: [
                mkLesson("KHTN8-B1", "Chương I-II", "Phản ứng hoá học, Định luật BTKL, Mol, Nồng độ dung dịch & Acid – Base – pH – Oxide – Muối", 1, "CHK1", 40, "KHTN8.HH.01", "NT, TH, VD",
                  ["Nêu được định luật bảo toàn khối lượng, khái niệm mol, nồng độ C%, CM, thang pH và tính chất đặc trưng của Acid, Base, Oxide, Muối."],
                  ["Lập được phương trình hoá học cân bằng; nhận biết dung dịch acid/base bằng giấy quỳ tím và chỉ số pH."],
                  ["Tính khối lượng, thể tích khí (đkc 24,79 L/mol) theo phương trình hoá học và ứng dụng xử lí đất chua bằng vôi bột ở Tây Nguyên."], "Hoá học")
              ]
            },
            {
              id: "KHTN8-2", code2018: "Năng lượng", name: "Khối lượng riêng, Áp suất, Đòn bẩy, Điện học & Nhiệt học",
              lessons: [
                mkLesson("KHTN8-B2", "Chương III-VI", "Khối lượng riêng, Áp suất chất lỏng/khí quyển, Lực đẩy Archimedes, Mạch điện & Năng lượng nhiệt", 2, "GHK2", 36, "KHTN8.VL.01", "NT, TH, VD",
                  ["Nêu được công thức khối lượng riêng D=m/V, áp suất p=F/S, lực đẩy Archimedes FA=d.V, tác dụng dòng điện và 3 hình thức truyền nhiệt."],
                  ["Giải thích hiện tượng nổi/chìm, bình thông nhau, sơ đồ mạch điện đơn giản và nguyên tắc an toàn điện."],
                  ["Tính áp suất, lực đẩy Archimedes và giải thích ứng dụng giữ nhiệt, cách nhiệt trong thực tế."], "Vật lí")
              ]
            },
            {
              id: "KHTN8-3", code2018: "Cơ thể người & Sinh thái", name: "Các hệ cơ quan cơ thể người & Hệ sinh thái",
              lessons: [
                mkLesson("KHTN8-B3", "Chương VII-VIII", "Hệ vận động, Tiêu hoá, Tuần hoàn, Hô hấp, Thần kinh & Quần thể, Quần xã, Hệ sinh thái", 2, "CHK2", 34, "KHTN8.SH.01", "NT, VD",
                  ["Nêu được cấu tạo và chức năng chính của các hệ cơ quan trong cơ thể người; khái niệm chuỗi và lưới thức ăn."],
                  ["Giải thích cơ chế đông máu, miễn dịch, phản xạ và cân bằng tự nhiên trong hệ sinh thái."],
                  ["Đề xuất chế độ dinh dưỡng, phòng chống bệnh tim mạch/hô hấp, thuốc lá điện tử và bảo vệ môi trường."], "Sinh học")
              ]
            }
          ]
        },
        9: {
          id: 9, name: "KHTN 9", totalPeriods: 140, tracks: null,
          topics: [
            {
              id: "KHTN9-1", code2018: "Năng lượng", name: "Cơ năng, Quang học (Khúc xạ, Thấu kính) & Điện từ học (Định luật Ohm, Công suất)",
              lessons: [
                mkLesson("KHTN9-B1", "Chương I-IV", "Động năng, Thế năng, Khúc xạ – Thấu kính, Định luật Ohm, Công – Công suất điện & Cảm ứng điện từ", 1, "CHK1", 40, "KHTN9.VL.01", "NT, TH, VD",
                  ["Viết được công thức động năng, thế năng, định luật khúc xạ ánh sáng, định luật Ohm I = U/R, công suất P = U.I và dòng điện xoay chiều."],
                  ["Vẽ ảnh tạo bởi thấu kính hội tụ/phân kì; tính điện trở tương đương mạch nối tiếp và song song."],
                  ["Tính điện năng tiêu thụ (kWh), tiền điện hộ gia đình và vận dụng bảo toàn cơ năng giải bài toán thực tiễn."], "Vật lí")
              ]
            },
            {
              id: "KHTN9-2", code2018: "Hoá học vô cơ & hữu cơ", name: "Kim loại, Phi kim, Alkane, Alkene, Ethylic Alcohol, Acetic Acid, Lipid – Carbohydrate – Polymer",
              lessons: [
                mkLesson("KHTN9-B2", "Chương VI-X", "Dãy hoạt động hoá học kim loại, Hydrocarbon, Ethylic Alcohol, Acetic Acid, Tinh bột, Protein & Polymer", 2, "GHK2", 40, "KHTN9.HH.01", "NT, TH, VD",
                  ["Nêu được dãy hoạt động hoá học của kim loại, công thức cấu tạo của CH₄, C₂H₄, C₂H₅OH, CH₃COOH và khái niệm độ cồn."],
                  ["Viết được các phương trình hoá học minh hoạ tính chất kim loại, phản ứng cộng bromine, phản ứng ester hoá và lên men rượu."],
                  ["Tính hiệu suất phản ứng hữu cơ, giải thích tác hại rượu bia/rác thải nhựa polymer và biện pháp sử dụng hợp lí."], "Hoá học")
              ]
            },
            {
              id: "KHTN9-3", code2018: "Di truyền & Tiến hoá", name: "DNA, Gene, Nguyên phân – Giảm phân, Quy luật Mendel & Tiến hoá",
              lessons: [
                mkLesson("KHTN9-B3", "Chương XI-XIII", "Cấu trúc DNA – RNA – Protein, Đột biến, Quy luật di truyền Mendel, Di truyền người & Tiến hoá", 2, "CHK2", 30, "KHTN9.SH.01", "NT, TH, VD",
                  ["Trình bày được nguyên tắc bổ sung (A–T, G–C), cơ chế nhân đôi DNA, phiên mã, dịch mã và các quy luật phân li, phân li độc lập của Mendel."],
                  ["Tính được số nucleotide từng loại trên phân tử DNA và viết sơ đồ lai một/hai cặp tính trạng."],
                  ["Giải thích cơ sở khoa học của Luật Hôn nhân gia đình (cấm kết hôn cận huyết) và ứng dụng công nghệ gene."], "Sinh học")
              ]
            }
          ]
        }
      }
    },

    sudia: {
      id: "sudia",
      name: "Lịch sử và Địa lí",
      shortName: "Sử & Địa",
      icon: "🌍",
      color: "#0e7490",
      textbook: "Lịch sử và Địa lí – Kết nối tri thức với cuộc sống",
      defaultPreset: "sudia_cv1853",
      isIntegrated: true,
      subDisciplines: ["Lịch sử", "Địa lí"],
      legalNote: "Công văn 1853/SGDĐT-GDPT Sở GD&ĐT Đắk Lắk & CV 7991: Tích hợp cân đối 50% Lịch sử – 50% Địa lí",
      grades: {
        6: {
          id: 6, name: "Lịch sử và Địa lí 6", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "SD6-LS", code2018: "Phân môn Lịch sử", name: "Lịch sử 6: Xã hội nguyên thuỷ, Cổ đại & Việt Nam thời Bắc thuộc",
              lessons: [
                mkLesson("SD6-LS1", "Lịch sử HK1", "Vì sao phải học Lịch sử, Xã hội nguyên thuỷ & Các quốc gia cổ đại phương Đông – phương Tây", 1, "CHK1", 26, "SD6.LS.01", "THLS, NTLS",
                  ["Nhận biết các loại tư liệu lịch sử, cách tính thời gian (Công lịch), dấu tích người tối cổ ở Việt Nam và thành tựu văn minh Ai Cập, Lưỡng Hà, Hy Lạp, La Mã."],
                  ["Giải thích vai trò của các dòng sông lớn đối với sự hình thành quốc gia cổ đại phương Đông."],
                  ["Liên hệ giá trị còn tồn tại đến ngày nay của các thành tựu văn minh cổ đại (chữ viết, lịch pháp, Olympic)."], "Lịch sử"),
                mkLesson("SD6-LS2", "Lịch sử HK2", "Đông Nam Á cổ đại & Việt Nam từ thế kỉ VII TCN đến đầu thế kỉ X (Văn Lang – Âu Lạc, Bắc thuộc)", 2, "CHK2", 26, "SD6.LS.02", "NTLS, VDLS",
                  ["Nêu được đời sống vật chất, tinh thần của cư dân Văn Lang – Âu Lạc và các cuộc khởi nghĩa tiêu biểu (Hai Bà Trưng, Bà Triệu, Lý Bí, Ngô Quyền)."],
                  ["Phân tích nguyên nhân, diễn biến chính và ý nghĩa lịch sử của chiến thắng Bạch Đằng năm 938."],
                  ["Rút ra bài học về tinh thần yêu nước, giữ gìn bản sắc văn hoá dân tộc qua hơn 1000 năm Bắc thuộc."], "Lịch sử")
              ]
            },
            {
              id: "SD6-DL", code2018: "Phân môn Địa lí", name: "Địa lí 6: Bản đồ, Trái Đất, Khí hậu, Thuỷ quyển & Sinh quyển",
              lessons: [
                mkLesson("SD6-DL1", "Địa lí HK1", "Hệ thống kinh vĩ tuyến, Tỉ lệ bản đồ, Chuyển động Trái Đất & Cấu tạo Trái Đất", 1, "CHK1", 26, "SD6.DL.01", "NTDL, THDL",
                  ["Xác định được kinh tuyến gốc, xích đạo, toạ độ địa lí, các hệ quả chuyển động tự quay quanh trục và quanh Mặt Trời."],
                  ["Tính được khoảng cách thực tế dựa vào tỉ lệ bản đồ và tính giờ khu vực theo múi giờ GMT."],
                  ["Giải thích hiện tượng ngày đêm luân phiên, các mùa trong năm và hiện tượng động đất, núi lửa."], "Địa lí"),
                mkLesson("SD6-DL2", "Địa lí HK2", "Khí hậu – Biến đổi khí hậu, Nước trên Trái Đất & Đất, Sinh vật", 2, "CHK2", 27, "SD6.DL.02", "NTDL, VDDL",
                  ["Phân biệt được thời tiết và khí hậu; nêu các đới khí hậu trên Trái Đất và các bộ phận của một con sông."],
                  ["Đọc hiểu biểu đồ nhiệt độ – lượng mưa và giải thích vai trò của rừng nhiệt đới."],
                  ["Đề xuất hành động thiết thực của học sinh ứng phó với biến đổi khí hậu và bảo vệ nguồn nước ngọt."], "Địa lí")
              ]
            }
          ]
        },
        7: {
          id: 7, name: "Lịch sử và Địa lí 7", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "SD7-LS", code2018: "Phân môn Lịch sử", name: "Lịch sử 7: Thế giới trung đại & Đại Việt thời Ngô – Đinh – Tiền Lê – Lý – Trần – Hồ – Lê sơ",
              lessons: [
                mkLesson("SD7-LS1", "Lịch sử HK1", "Tây Âu trung đại, Trung Quốc, Ấn Độ, Đông Nam Á & Đại Việt thời Ngô – Lý", 1, "CHK1", 26, "SD7.LS.01", "NTLS, VDLS",
                  ["Nêu được đặc trưng lãnh địa phong kiến, các cuộc phát kiến địa lí, Văn hoá Phục hưng và công cuộc xây dựng Đại Việt thời Lý."],
                  ["Phân tích ý nghĩa chiến thắng trên sông Như Nguyệt (Lý Thường Kiệt) và chủ trương 'Tiên phát chế nhân'."],
                  ["Liên hệ giá trị lịch sử của Chiếu dời đô và bài thơ 'Nam quốc sơn hà'."], "Lịch sử"),
                mkLesson("SD7-LS2", "Lịch sử HK2", "Ba lần kháng chiến chống Mông – Nguyên thời Trần, Khởi nghĩa Lam Sơn & Đại Việt thời Lê sơ", 2, "CHK2", 26, "SD7.LS.02", "NTLS, VDLS",
                  ["Trình bày các chiến thắng tiêu biểu thời Trần (Đông Bộ Đầu, Chương Dương, Bạch Đằng 1288) và khởi nghĩa Lam Sơn (Lê Lợi, Nguyễn Trãi)."],
                  ["Phân tích nguyên nhân thắng lợi và nghệ thuật quân sự 'vườn không nhà trống', 'đánh vào lòng người'."],
                  ["Rút ra bài học đoàn kết toàn dân và tôn vinh các danh nhân văn hoá (Trần Quốc Tuấn, Nguyễn Trãi)."], "Lịch sử")
              ]
            },
            {
              id: "SD7-DL", code2018: "Phân môn Địa lí", name: "Địa lí 7: Các châu lục trên thế giới (Âu, Á, Phi, Mỹ, Đại Dương, Nam Cực)",
              lessons: [
                mkLesson("SD7-DL1", "Địa lí HK1", "Thiên nhiên, dân cư, xã hội và phương thức khai thác tự nhiên ở Châu Âu & Châu Á", 1, "CHK1", 26, "SD7.DL.01", "NTDL, THDL",
                  ["Trình bày được vị trí địa lí, đặc điểm địa hình, khí hậu gió mùa châu Á và cơ cấu dân số già ở châu Âu."],
                  ["Giải thích đặc điểm phân bố dân cư không đều và vấn đề bảo vệ môi trường ở châu Âu, châu Á."],
                  ["Phân tích bản đồ/số liệu so sánh đặc điểm tự nhiên và kinh tế nổi bật giữa các khu vực châu Á."], "Địa lí"),
                mkLesson("SD7-DL2", "Địa lí HK2", "Châu Phi, Châu Mỹ, Châu Đại Dương và Châu Nam Cực", 2, "CHK2", 27, "SD7.DL.02", "NTDL, VDDL",
                  ["Nêu được đặc điểm hoang mạc Sahara, rừng nhiệt đới Amazon, sự đa dạng thiên nhiên Bắc–Nam Mỹ và châu Nam Cực."],
                  ["Giải thích nguyên nhân suy giảm rừng Amazon và tình trạng khô hạn ở châu Phi, Australia."],
                  ["Đánh giá tác động của băng tan ở Nam Cực đối với mực nước biển và Việt Nam."], "Địa lí")
              ]
            }
          ]
        },
        8: {
          id: 8, name: "Lịch sử và Địa lí 8", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "SD8-LS", code2018: "Phân môn Lịch sử", name: "Lịch sử 8: Cách mạng tư sản, Việt Nam thế kỉ XVI–XIX & Kháng chiến chống Pháp",
              lessons: [
                mkLesson("SD8-LS1", "Lịch sử HK1", "Cách mạng tư sản, Cách mạng công nghiệp & Việt Nam thời Trịnh–Nguyễn, Phong trào Tây Sơn", 1, "CHK1", 26, "SD8.LS.01", "NTLS, VDLS",
                  ["Nêu được kết quả Cách mạng tư sản Anh, Mỹ, Pháp; tác động Cách mạng công nghiệp và công lao của phong trào Tây Sơn – Quang Trung."],
                  ["Phân tích ý nghĩa chiến thắng Rạch Gầm – Xoài Mút (1785) và Ngọc Hồi – Đống Đa (1789) trong sự nghiệp thống nhất đất nước."],
                  ["Đánh giá vai trò của Nguyễn Huệ – Quang Trung và quá trình xác lập chủ quyền Hoàng Sa, Trường Sa thời Chúa Nguyễn – nhà Nguyễn."], "Lịch sử"),
                mkLesson("SD8-LS2", "Lịch sử HK2", "Chiến tranh thế giới thứ nhất, Cách mạng tháng Mười Nga & Việt Nam kháng chiến chống Pháp (1858–1918)", 2, "CHK2", 26, "SD8.LS.02", "NTLS, VDLS",
                  ["Trình bày quá trình thực dân Pháp xâm lược Việt Nam (1858–1884), phong trào Cần vương, khởi nghĩa Yên Thế và phong trào yêu nước đầu thế kỉ XX."],
                  ["So sánh xu hướng cứu nước của Phan Bội Châu (bạo động) và Phan Châu Trinh (cải cách)."],
                  ["Giải thích vì sao phong trào yêu nước đầu thế kỉ XX thất bại và yêu cầu lịch sử tìm ra con đường cứu nước mới."], "Lịch sử")
              ]
            },
            {
              id: "SD8-DL", code2018: "Phân môn Địa lí", name: "Địa lí 8: Địa lí tự nhiên Việt Nam (Vị trí, Địa hình, Khí hậu, Sông ngòi, Đất – Sinh vật, Biển đảo)",
              lessons: [
                mkLesson("SD8-DL1", "Địa lí HK1", "Vị trí địa lí, Phạm vi lãnh thổ, Địa hình, Khoáng sản & Khí hậu Việt Nam", 1, "CHK1", 26, "SD8.DL.01", "NTDL, THDL",
                  ["Trình bày được đặc điểm vị trí địa lí, 3/4 diện tích là đồi núi, tính chất nhiệt đới ẩm gió mùa của khí hậu Việt Nam."],
                  ["Giải thích đặc điểm cao nguyên badan xếp tầng ở Tây Nguyên (Đắk Lắk) và sự phân hoá khí hậu Bắc–Nam, Đông–Tây."],
                  ["Phân tích ảnh hưởng của địa hình và khí hậu Tây Nguyên đến phát triển cây công nghiệp lâu năm (cà phê, hồ tiêu, cao su)."], "Địa lí"),
                mkLesson("SD8-DL2", "Địa lí HK2", "Thuỷ văn Việt Nam, Thổ nhưỡng – Sinh vật & Biển đảo Việt Nam", 2, "CHK2", 27, "SD8.DL.02", "NTDL, VDDL",
                  ["Nêu được 3 nhóm đất chính (feralit, phù sa, mùn núi cao), hệ thống sông lớn (Hồng, Mê Kông, Sêrêpốk) và các vùng biển Việt Nam theo Luật Biển."],
                  ["Phân tích giá trị của đất đỏ badan vùng Tây Nguyên và nguồn lợi kinh tế – quốc phòng của Biển Đông."],
                  ["Đề xuất giải pháp bảo vệ chủ quyền biển đảo (Hoàng Sa, Trường Sa) và phòng chống hạn hán, lũ quét ở địa phương."], "Địa lí")
              ]
            }
          ]
        },
        9: {
          id: 9, name: "Lịch sử và Địa lí 9", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "SD9-LS", code2018: "Phân môn Lịch sử", name: "Lịch sử 9: Thế giới & Việt Nam từ 1918 đến nay (ĐCSVN, CMT8 1945, Điện Biên Phủ, Đại thắng 1975, Đổi mới)",
              lessons: [
                mkLesson("SD9-LS1", "Lịch sử HK1", "Thế giới 1918–1945, Phong trào cách mạng Việt Nam 1918–1945 & Cách mạng tháng Tám 1945", 1, "CHK1", 26, "SD9.LS.01", "NTLS, VDLS",
                  ["Nêu được vai trò Nguyễn Ái Quốc trong thành lập Đảng Cộng sản Việt Nam (1930) và diễn biến Tổng khởi nghĩa Cách mạng tháng Tám 1945."],
                  ["Phân tích nguyên nhân thắng lợi và ý nghĩa lịch sử của Cách mạng tháng Tám, sự ra đời nước Việt Nam Dân chủ Cộng hoà."],
                  ["Liên hệ bài học chớp thời cơ và tinh thần đại đoàn kết toàn dân tộc."], "Lịch sử"),
                mkLesson("SD9-LS2", "Lịch sử HK2", "Kháng chiến chống Pháp (1945–1954), Chống Mỹ (1954–1975 – Chiến thắng Buôn Ma Thuột) & Công cuộc Đổi mới", 2, "CHK2", 26, "SD9.LS.02", "NTLS, VDLS",
                  ["Trình bày ý nghĩa chiến thắng Điện Biên Phủ (1954), Chiến dịch Tây Nguyên mở màn bằng trận then chốt Buôn Ma Thuột (10/3/1975) và Chiến dịch Hồ Chí Minh."],
                  ["Phân tích vì sao Bộ Chính trị chọn Buôn Ma Thuột làm điểm đột phá mở màn Tổng tiến công mùa Xuân 1975."],
                  ["Đánh giá thành tựu công cuộc Đổi mới từ 1986 đến nay và trách nhiệm thế hệ trẻ tỉnh Đắk Lắk."], "Lịch sử")
              ]
            },
            {
              id: "SD9-DL", code2018: "Phân môn Địa lí", name: "Địa lí 9: Địa lí Dân cư, Các ngành kinh tế & 7 Vùng kinh tế Việt Nam (Tây Nguyên)",
              lessons: [
                mkLesson("SD9-DL1", "Địa lí HK1", "Dân cư – Lao động, Nông – Lâm – Thuỷ sản, Công nghiệp & Dịch vụ Việt Nam", 1, "CHK1", 26, "SD9.DL.01", "NTDL, THDL",
                  ["Trình bày đặc điểm dân số đông, 54 dân tộc, phân bố nông nghiệp, công nghiệp trọng điểm và thương mại – du lịch Việt Nam."],
                  ["Phân tích nhân tố tự nhiên và kinh tế – xã hội ảnh hưởng tới sự phát triển nông nghiệp hàng hoá và công nghiệp."],
                  ["Xử lí bảng số liệu cơ cấu GDP, nhận xét chuyển dịch cơ cấu kinh tế Việt Nam theo hướng công nghiệp hoá."], "Địa lí"),
                mkLesson("SD9-DL2", "Địa lí HK2", "Các vùng kinh tế Việt Nam (Trọng tâm vùng Tây Nguyên, Đông Nam Bộ, ĐBSCL) & Phát triển bền vững", 2, "CHK2", 27, "SD9.DL.02", "NTDL, VDDL",
                  ["Nêu được vị trí chiến lược, thế mạnh cây công nghiệp (cà phê, hồ tiêu), thuỷ điện, du lịch sinh thái – văn hoá cồng chiêng vùng Tây Nguyên."],
                  ["Phân tích những khó khăn (mùa khô kéo dài, biến động giá nông sản, độ che phủ rừng) và giải pháp phát triển bền vững Tây Nguyên."],
                  ["Đề xuất giải pháp nâng cao giá trị thương hiệu Cà phê Buôn Ma Thuột và phát triển du lịch bền vững tỉnh Đắk Lắk."], "Địa lí")
              ]
            }
          ]
        }
      }
    },

    tienganh: {
      id: "tienganh",
      name: "Tiếng Anh",
      shortName: "Tiếng Anh",
      icon: "🇬🇧",
      color: "#7c3aed",
      textbook: "Tiếng Anh Global Success – Kết nối tri thức với cuộc sống",
      defaultPreset: "tienganh_thcs",
      legalNote: "SGK Global Success (KNTT 6–9) · CV 7991: Ngữ âm, Từ vựng – Ngữ pháp, Đọc hiểu & Viết",
      grades: {
        6: {
          id: 6, name: "Tiếng Anh 6 (Global Success)", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "TA6-1", code2018: "Semester 1 (Units 1–6)", name: "My New School, My House, Friends, Neighbourhood, Natural Wonders & Tet",
              lessons: [
                mkLesson("TA6-U13", "Units 1–3", "Present Simple, Adverbs of frequency, Possessive case, Prepositions of place & Present Continuous", 1, "GHK1", 26, "TA6.HK1.01", "GT, NN",
                  ["Nhận biết cách phát âm /ɑː/–/ʌ/, /s/–/z/, /b/–/p/ và từ vựng chủ đề trường học, nhà cửa, bạn bè."],
                  ["Sử dụng đúng thì Hiện tại đơn, Hiện tại tiếp diễn và giới từ chỉ vị trí trong câu giao tiếp."],
                  ["Đọc hiểu đoạn văn ngắn và viết đoạn văn (40–60 từ) mô tả ngôi nhà hoặc người bạn thân."]),
                mkLesson("TA6-U46", "Units 4–6", "Comparative adjectives, Countable/Uncountable nouns, Must/Mustn't & Should/Shouldn't", 1, "CHK1", 26, "TA6.HK1.02", "GT, NN",
                  ["Nhận biết dạng so sánh hơn của tính từ ngắn/dài và cách dùng some, any, much, many, should."],
                  ["Vận dụng đúng so sánh hơn, must/mustn't, should/shouldn't trong tình huống chỉ đường và ngày Tết."],
                  ["Đọc hiểu và viết đoạn văn ngắn giới thiệu danh lam thắng cảnh hoặc phong tục Tết quê em."])
              ]
            },
            {
              id: "TA6-2", code2018: "Semester 2 (Units 7–12)", name: "Television, Sports, Cities, Houses in the Future, Greener World & Robots",
              lessons: [
                mkLesson("TA6-U712", "Units 7–12", "Wh-questions, Conjunctions, Past Simple, Possessive pronouns, Future Simple (will), First Conditional & Superlatives", 2, "CHK2", 53, "TA6.HK2.01", "GT, NN",
                  ["Nhận biết động từ quá khứ đơn, đại từ sở hữu, câu điều kiện loại 1 và so sánh nhất."],
                  ["Chia đúng động từ ở thì Quá khứ đơn, Tương lai đơn và hoàn thành câu điều kiện loại 1 về bảo vệ môi trường."],
                  ["Viết lại câu giữ nguyên nghĩa và viết đoạn văn ngắn về ngôi nhà tương lai hoặc cách bảo vệ môi trường (3Rs)."])
              ]
            }
          ]
        },
        7: {
          id: 7, name: "Tiếng Anh 7 (Global Success)", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "TA7-1", code2018: "Semester 1 (Units 1–6)", name: "Hobbies, Healthy Living, Community Service, Music & Arts, Food & Drink, School",
              lessons: [
                mkLesson("TA7-U16", "Units 1–6", "Verbs of liking + V-ing, Simple sentences, Past Simple, Comparisons (as...as / different from), Quantifiers & Prepositions of time", 1, "CHK1", 52, "TA7.HK1.01", "GT, NN",
                  ["Nhận biết phát âm đuôi -ed (/t/, /d/, /ɪd/), động từ chỉ sở thích và cấu trúc so sánh as...as, different from."],
                  ["Vận dụng chính xác thì Quá khứ đơn, cấu trúc so sánh và danh từ đếm được/không đếm được trong bài đọc điền từ."],
                  ["Viết lại câu đồng nghĩa và viết đoạn văn (60–80 từ) về sở thích, sống khoẻ hoặc hoạt động cộng đồng."])
              ]
            },
            {
              id: "TA7-2", code2018: "Semester 2 (Units 7–12)", name: "Traffic, Films, Festivals, Energy Sources, Travelling in the Future & English-speaking Countries",
              lessons: [
                mkLesson("TA7-U712", "Units 7–12", "It indicating distance, Should/Shouldn't, Although/However, Yes/No questions, Present Continuous, Future Simple & Articles a/an/the", 2, "CHK2", 53, "TA7.HK2.01", "GT, NN",
                  ["Nhận biết cấu trúc khoảng cách (How far... / It is...), liên từ tương phản (Although/Though/However) và mạo từ a/an/the."],
                  ["Phân biệt cách dùng Although và However; chuyển đổi câu hợp lí và đọc hiểu văn bản về năng lượng tái tạo."],
                  ["Viết đoạn văn ngắn đề xuất cách tiết kiệm năng lượng hoặc giới thiệu lễ hội truyền thống địa phương."])
              ]
            }
          ]
        },
        8: {
          id: 8, name: "Tiếng Anh 8 (Global Success)", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "TA8-1", code2018: "Semester 1 (Units 1–6)", name: "Leisure Time, Life in the Countryside, Teenagers, Ethnic Groups of Viet Nam, Customs, Lifestyles",
              lessons: [
                mkLesson("TA8-U16", "Units 1–6", "Verbs of liking, Comparative adverbs, Compound sentences, Wh-questions, Zero article & First Conditional (unless)", 1, "CHK1", 52, "TA8.HK1.01", "GT, NN",
                  ["Nhận biết trạng từ so sánh hơn, câu ghép (however, therefore, otherwise), từ vựng về các dân tộc Việt Nam (Ê-đê, nhà dài, cồng chiêng)."],
                  ["Sử dụng chính xác câu ghép, câu điều kiện loại 1 (if / unless) và mạo từ trong bài tập ngữ pháp – đọc hiểu."],
                  ["Viết đoạn văn (80–100 từ) giới thiệu văn hoá các dân tộc Tây Nguyên hoặc thói quen giải trí lành mạnh của học sinh."])
              ]
            },
            {
              id: "TA8-2", code2018: "Semester 2 (Units 7–12)", name: "Environmental Protection, Shopping, Natural Disasters, Communication, Science & Life on Other Planets",
              lessons: [
                mkLesson("TA8-U712", "Units 7–12", "Complex sentences with time clauses, Past Continuous, Prepositions of time/place & Reported Speech (Statements & Questions)", 2, "CHK2", 53, "TA8.HK2.01", "GT, NN",
                  ["Nhận biết thì Quá khứ tiếp diễn (when/while) và quy tắc lùi thì, đổi trạng từ trong Câu tường thuật (Reported Speech)."],
                  ["Chuyển đổi chính xác câu trực tiếp sang câu tường thuật (câu trần thuật và câu hỏi) và hoàn thành mệnh đề thời gian."],
                  ["Viết đoạn văn bày tỏ quan điểm về bảo vệ môi trường hoặc lợi ích của công nghệ giao tiếp tương lai."])
              ]
            }
          ]
        },
        9: {
          id: 9, name: "Tiếng Anh 9 (Global Success)", totalPeriods: 105, tracks: null,
          topics: [
            {
              id: "TA9-1", code2018: "Semester 1 (Units 1–6)", name: "Local Community, City Life, Healthy Living, Remembering the Past, Experiences & Vietnamese Lifestyle",
              lessons: [
                mkLesson("TA9-U16", "Units 1–6", "Question words + to-infinitive, Phrasal verbs, Double comparatives, Modal verbs in 1st Conditional, Wish + Past Simple & Present Perfect", 1, "CHK1", 52, "TA9.HK1.01", "GT, NN",
                  ["Nhận biết cụm động từ (phrasal verbs), cấu trúc so sánh kép (The more..., the more...), câu ước với Wish và thì Hiện tại hoàn thành."],
                  ["Vận dụng chính xác Phrasal verbs, Wish, Past Continuous và động từ theo sau bởi to-V / V-ing."],
                  ["Viết lại câu giữ nguyên nghĩa chuẩn cấu trúc thi vào lớp 10 và viết đoạn văn (100–120 từ) về cộng đồng/trải nghiệm."])
              ]
            },
            {
              id: "TA9-2", code2018: "Semester 2 (Units 7–12)", name: "Natural Wonders, Tourism, World Englishes, Planet Earth, Electronic Devices & Career Paths",
              lessons: [
                mkLesson("TA9-U712", "Units 7–12", "Reported Yes/No questions, Defining & Non-defining Relative Clauses, Suggest/Advise + V-ing & Adverbial clauses (concession/result/reason)", 2, "CHK2", 53, "TA9.HK2.01", "GT, NN",
                  ["Nhận biết đại từ quan hệ (who, whom, which, whose, that), câu đề nghị (suggest/recommend) và mệnh đề trạng ngữ (although, so...that, such...that)."],
                  ["Kết hợp câu bằng mệnh đề quan hệ xác định/không xác định và chuyển đổi câu tường thuật Yes/No chính xác."],
                  ["Đọc hiểu văn bản chuẩn tuyển sinh lớp 10 và viết đoạn văn về định hướng nghề nghiệp hoặc thiết bị điện tử trong học tập."])
              ]
            }
          ]
        }
      }
    },

    gdcd: {
      id: "gdcd",
      name: "Giáo dục công dân",
      shortName: "GDCD",
      icon: "⚖️",
      color: "#dc2626",
      textbook: "Giáo dục công dân – Kết nối tri thức với cuộc sống",
      defaultPreset: "cv7991_standard",
      legalNote: "CV 7991/BGDĐT-GDTrH & Sở GD&ĐT Đắk Lắk: Đánh giá tình huống đạo đức, kĩ năng sống & pháp luật",
      grades: {
        6: {
          id: 6, name: "GDCD 6", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "GD6-1", code2018: "Giáo dục đạo đức & KNS", name: "Tự hào truyền thống, Yêu thương con người, Siêng năng, Tôn trọng sự thật & Tự lập",
              lessons: [
                mkLesson("GD6-B1", "Bài 1–6", "Truyền thống gia đình – dòng họ, Yêu thương con người, Siêng năng kiên trì, Tôn trọng sự thật, Tự lập & Tự nhận thức bản thân", 1, "CHK1", 18, "GD6.DD.01", "ĐC, PT",
                  ["Nêu được khái niệm, biểu hiện và ý nghĩa của lòng yêu thương con người, siêng năng kiên trì, tôn trọng sự thật và tính tự lập."],
                  ["Phân biệt được hành vi đúng chuẩn mực đạo đức với hành vi ỷ lại, gian dối, vô cảm."],
                  ["Xử lí hợp lí các tình huống đạo đức học đường và xây dựng kế hoạch rèn luyện tính tự lập."])
              ]
            },
            {
              id: "GD6-2", code2018: "KNS & Pháp luật", name: "Ứng phó tình huống nguy hiểm, Tiết kiệm & Quyền trẻ em",
              lessons: [
                mkLesson("GD6-B2", "Bài 7–12", "Ứng phó với tình huống nguy hiểm, Tiết kiệm, Công dân nước CHXHCN Việt Nam & Quyền, bổn phận trẻ em", 2, "CHK2", 17, "GD6.PL.01", "ĐC, TG",
                  ["Nhận biết các tình huống nguy hiểm (thiên tai, bắt cóc, đuối nước), 4 nhóm quyền cơ bản và bổn phận của trẻ em theo Luật Trẻ em."],
                  ["Giải thích cách xử lí an toàn khi gặp nguy hiểm và ý nghĩa của lối sống tiết kiệm."],
                  ["Đề xuất giải pháp tự bảo vệ quyền trẻ em và phản ánh hành vi xâm hại đến Tổng đài 111/người có trách nhiệm."])
              ]
            }
          ]
        },
        7: {
          id: 7, name: "GDCD 7", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "GD7-1", code2018: "Đạo đức & Kĩ năng sống", name: "Truyền thống quê hương, Quan tâm chia sẻ, Học tập tự giác, Giữ chữ tín & Bảo tồn di sản",
              lessons: [
                mkLesson("GD7-B1", "Bài 1–6", "Tự hào truyền thống quê hương, Quan tâm cảm thông, Tự giác tích cực học tập, Giữ chữ tín, Bảo tồn di sản & Ứng phó tâm lí căng thẳng", 1, "CHK1", 18, "GD7.DD.01", "ĐC, PT",
                  ["Nêu được biểu hiện của giữ chữ tín, học tập tự giác và các loại di sản văn hoá (vật thể, phi vật thể như Không gian văn hoá Cồng chiêng Tây Nguyên)."],
                  ["Phân tích tác hại của sự thiếu trung thực, thất hứa và nguyên nhân gây căng thẳng tâm lí ở tuổi vị thành niên."],
                  ["Đề xuất việc làm cụ thể góp phần bảo tồn di sản văn hoá quê hương Đắk Lắk và vượt qua áp lực học tập."])
              ]
            },
            {
              id: "GD7-2", code2018: "Pháp luật & KNS", name: "Phòng chống bạo lực học đường, Quản lí tiền & Phòng chống tệ nạn xã hội",
              lessons: [
                mkLesson("GD7-B2", "Bài 7–10", "Phòng chống bạo lực học đường, Quản lí tiền hiệu quả & Phòng chống tệ nạn xã hội", 2, "CHK2", 17, "GD7.PL.01", "ĐC, TG",
                  ["Nhận diện các hình thức bạo lực học đường, tệ nạn xã hội (ma tuý, cờ bạc, thuốc lá điện tử) và nguyên tắc quản lí tiền."],
                  ["Phân tích hậu quả của bạo lực học đường và tệ nạn xã hội đối với bản thân, gia đình, xã hội."],
                  ["Xử lí tình huống bị lôi kéo vào tệ nạn xã hội hoặc chứng kiến bạo lực học đường đúng pháp luật, an toàn."])
              ]
            }
          ]
        },
        8: {
          id: 8, name: "GDCD 8", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "GD8-1", code2018: "Đạo đức & KNS", name: "Truyền thống dân tộc, Tôn trọng sự đa dạng, Lao động cần cù, Bảo vệ lẽ phải & Bảo vệ môi trường",
              lessons: [
                mkLesson("GD8-B1", "Bài 1–5", "Tự hào truyền thống dân tộc, Tôn trọng sự đa dạng của các dân tộc, Lao động cần cù sáng tạo, Bảo vệ lẽ phải & Bảo vệ môi trường", 1, "CHK1", 18, "GD8.DD.01", "ĐC, TG",
                  ["Nêu được biểu hiện của tôn trọng sự đa dạng văn hoá giữa các dân tộc, bảo vệ lẽ phải và trách nhiệm bảo vệ tài nguyên thiên nhiên."],
                  ["Phê phán hành vi kì thị dân tộc, thờ ơ trước cái sai và hành vi huỷ hoại môi trường rừng."],
                  ["Xử lí tình huống ứng xử tôn trọng bản sắc các dân tộc anh em tại Đắk Lắk và đề xuất hành động bảo vệ môi trường."])
              ]
            },
            {
              id: "GD8-2", code2018: "Kinh tế & Pháp luật", name: "Lập kế hoạch chi tiêu, Phòng chống bạo lực gia đình, Tai nạn vũ khí cháy nổ & Quyền lao động",
              lessons: [
                mkLesson("GD8-B2", "Bài 6–10", "Xác định mục tiêu cá nhân, Phòng chống bạo lực gia đình, Lập kế hoạch chi tiêu, Phòng ngừa tai nạn cháy nổ & Quyền nghĩa vụ lao động", 2, "CHK2", 17, "GD8.PL.01", "ĐC, PT, TG",
                  ["Nêu được các quy định pháp luật về phòng chống bạo lực gia đình, phòng cháy chữa cháy và quy định đối với lao động chưa thành niên."],
                  ["Phân biệt khoản chi thiết yếu với không thiết yếu; nhận diện các hành vi bạo lực gia đình."],
                  ["Lập kế hoạch chi tiêu cá nhân hợp lí và xử lí đúng pháp luật tình huống sử dụng lao động trẻ em."])
              ]
            }
          ]
        },
        9: {
          id: 9, name: "GDCD 9", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "GD9-1", code2018: "Đạo đức & KNS", name: "Sống có lí tưởng, Khoan dung, Tích cực hoạt động cộng đồng, Khách quan công bằng & Bảo vệ hoà bình",
              lessons: [
                mkLesson("GD9-B1", "Bài 1–5", "Sống có lí tưởng, Khoan dung, Tích cực tham gia hoạt động cộng đồng, Khách quan công bằng & Bảo vệ hoà bình", 1, "CHK1", 18, "GD9.DD.01", "ĐC, PT",
                  ["Nêu được ý nghĩa của sống có lí tưởng, lòng khoan dung, tính khách quan công bằng và giá trị của hoà bình."],
                  ["Phân biệt khoan dung với bao che dung túng; phân biệt chiến tranh chính nghĩa và phi nghĩa."],
                  ["Xây dựng mục tiêu lí tưởng sống tích cực cho bản thân và giải quyết mâu thuẫn bằng đối thoại hoà bình."])
              ]
            },
            {
              id: "GD9-2", code2018: "Kinh tế & Pháp luật", name: "Quản lí thời gian, Thích ứng thay đổi, Tiêu dùng thông minh, Pháp luật hôn nhân, Kinh doanh & Thuế",
              lessons: [
                mkLesson("GD9-B2", "Bài 6–10", "Quản lí thời gian hiệu quả, Thích ứng với thay đổi, Tiêu dùng thông minh, Vi phạm pháp luật & Quyền tự do kinh doanh, nghĩa vụ đóng thuế", 2, "CHK2", 17, "GD9.PL.01", "ĐC, TG",
                  ["Nêu được 4 loại vi phạm pháp luật (hình sự, hành chính, dân sự, kỉ luật), đặc điểm tiêu dùng thông minh và quyền tự do kinh doanh, nghĩa vụ nộp thuế."],
                  ["Phân biệt các loại trách nhiệm pháp lí tương ứng với từng hành vi vi phạm trong thực tế."],
                  ["Vận dụng kiến thức pháp luật nhận xét hành vi kinh doanh/nộp thuế và xây dựng thói quen tiêu dùng thông minh."])
              ]
            }
          ]
        }
      }
    },

    congnghe: {
      id: "congnghe",
      name: "Công nghệ",
      shortName: "Công nghệ",
      icon: "⚙️",
      color: "#475569",
      textbook: "Công nghệ – Kết nối tri thức với cuộc sống",
      defaultPreset: "cv7991_standard",
      legalNote: "CV 7991/BGDĐT-GDTrH & Sở GD&ĐT Đắk Lắk: Công nghệ gia đình (6), Nông nghiệp (7), Kĩ thuật (8), Hướng nghiệp (9)",
      grades: {
        6: {
          id: 6, name: "Công nghệ 6 (Công nghệ và đời sống)", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "CN6-1", code2018: "Nhà ở & Bảo quản thực phẩm", name: "Nhà ở, Năng lượng trong gia đình, Ngôi nhà thông minh & Thực phẩm dinh dưỡng",
              lessons: [
                mkLesson("CN6-B1", "Chương I-II", "Nhà ở, Xây dựng nhà ở, Ngôi nhà thông minh, Thực phẩm dinh dưỡng & Bảo quản, Chế biến thực phẩm", 1, "CHK1", 18, "CN6.GD.01", "NT, SD, ĐG",
                  ["Nêu được vai trò, kiến trúc nhà ở đặc trưng Việt Nam (nhà sàn Tây Nguyên...), đặc điểm ngôi nhà thông minh và 4 nhóm chất dinh dưỡng."],
                  ["Giải thích các biện pháp sử dụng năng lượng tiết kiệm và phương pháp bảo quản, chế biến thực phẩm giữ dinh dưỡng."],
                  ["Xây dựng thực đơn bữa ăn dinh dưỡng cân đối cho gia đình và đề xuất tiết kiệm điện/chất đốt."])
              ]
            },
            {
              id: "CN6-2", code2018: "Trang phục & Đồ dùng điện", name: "Trang phục, Thời trang & Sử dụng đồ dùng điện gia đình an toàn",
              lessons: [
                mkLesson("CN6-B2", "Chương III-IV", "Các loại vải thường dùng, Lựa chọn trang phục & Đồ dùng điện (đèn LED, nồi cơm điện, bếp hồng ngoại)", 2, "CHK2", 17, "CN6.DD.01", "NT, SD, TK",
                  ["Nhận biết các loại vải (tự nhiên, hoá học, pha), thông số kĩ thuật (V, W) và cấu tạo cơ bản đèn LED, nồi cơm điện, bếp hồng ngoại."],
                  ["Giải thích cách chọn trang phục phù hợp vóc dáng/hoàn cảnh và nguyên lí làm việc của đồ dùng điện."],
                  ["Tính điện năng tiêu thụ và đề xuất cách sử dụng đồ dùng điện an toàn, tiết kiệm."])
              ]
            }
          ]
        },
        7: {
          id: 7, name: "Công nghệ 7 (Nông – Lâm – Ngư nghiệp)", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "CN7-1", code2018: "Trồng trọt & Lâm nghiệp", name: "Quy trình trồng trọt, Nhân giống cây trồng, Phòng trừ sâu bệnh & Bảo vệ rừng",
              lessons: [
                mkLesson("CN7-B1", "Chương I-II", "Vai trò trồng trọt, Quy trình trồng trọt, Nhân giống vô tính, Phòng trừ sâu bệnh & Trồng, Bảo vệ rừng", 1, "CHK1", 18, "CN7.NN.01", "NT, SD, ĐG",
                  ["Nêu được các bước quy trình trồng trọt, phương pháp nhân giống vô tính (giâm, chiết, ghép) và vai trò của rừng phòng hộ/đặc dụng/sản xuất."],
                  ["Giải thích ưu nhược điểm của phòng trừ sâu bệnh sinh học so với hoá học; ý nghĩa trồng rừng bảo vệ đất đầu nguồn Tây Nguyên."],
                  ["Đề xuất quy trình chăm sóc một loại cây trồng phổ biến tại Đắk Lắk an toàn, bền vững."])
              ]
            },
            {
              id: "CN7-2", code2018: "Chăn nuôi & Thuỷ sản", name: "Chăn nuôi, Phòng trị bệnh vật nuôi & Nuôi trồng, Bảo vệ thuỷ sản",
              lessons: [
                mkLesson("CN7-B2", "Chương III-IV", "Chăn nuôi bền vững, Nuôi dưỡng – phòng trị bệnh vật nuôi & Nuôi trồng, Bảo vệ nguồn lợi thuỷ sản", 2, "CHK2", 17, "CN7.CN.01", "NT, SD, ĐG",
                  ["Trình bày phương thức chăn nuôi (nông hộ, trang trại), vai trò tiêm phòng vaccine và yêu cầu môi trường nước nuôi thuỷ sản."],
                  ["Phân tích nguyên tắc 'phòng bệnh hơn chữa bệnh' và biện pháp xử lí chất thải chăn nuôi bảo vệ môi trường."],
                  ["Đề xuất mô hình chăn nuôi/nuôi cá nước ngọt an toàn sinh học phù hợp điều kiện địa phương."])
              ]
            }
          ]
        },
        8: {
          id: 8, name: "Công nghệ 8 (Vẽ kĩ thuật, Cơ khí & Kĩ thuật điện)", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "CN8-1", code2018: "Vẽ kĩ thuật & Cơ khí", name: "Bản vẽ kĩ thuật, Hình chiếu vuông góc, Vật liệu cơ khí & Truyền – Biến đổi chuyển động",
              lessons: [
                mkLesson("CN8-B1", "Chương I-II", "Tiêu chuẩn bản vẽ kĩ thuật, Hình chiếu vuông góc, Bản vẽ chi tiết/lắp/nhà, Vật liệu & Cơ cấu truyền động", 1, "CHK1", 18, "CN8.CK.01", "NT, GT, TK",
                  ["Nhận biết khổ giấy, tỉ lệ, các nét vẽ, 3 hình chiếu (đứng, bằng, cạnh), kim loại đen/màu và bộ truyền động đai, bánh răng, xích."],
                  ["Đọc được bản vẽ chi tiết đơn giản và tính tỉ số truyền i = n₂/n₁ = D₁/D₂ = Z₁/Z₂."],
                  ["Vận dụng công thức tỉ số truyền giải bài toán cơ khí và phân tích cấu tạo bộ truyền xích xe đạp."])
              ]
            },
            {
              id: "CN8-2", code2018: "Kĩ thuật điện & Thiết kế", name: "An toàn điện, Mạch điện điều khiển (Cảm biến) & Thiết kế kĩ thuật",
              lessons: [
                mkLesson("CN8-B2", "Chương III-IV", "An toàn điện, Sơ cứu điện giật, Mạch điện điều khiển dùng cảm biến & Quy trình thiết kế kĩ thuật", 2, "CHK2", 17, "CN8.DI.01", "NT, SD, TK",
                  ["Nêu được nguyên nhân tai nạn điện, dụng cụ bảo vệ an toàn điện, sơ đồ khối mạch điều khiển (nguồn, cảm biến, xử lí, đối tượng) và 5 bước thiết kế kĩ thuật."],
                  ["Giải thích nguyên lí hoạt động của mạch đèn tự bật khi trời tối (cảm biến ánh sáng) hoặc tưới tự động (cảm biến độ ẩm)."],
                  ["Xử lí đúng quy trình sơ cứu người bị điện giật và đề xuất ý tưởng thiết kế mạch điều khiển tự động phục vụ gia đình."])
              ]
            }
          ]
        },
        9: {
          id: 9, name: "Công nghệ 9 (Định hướng nghề nghiệp & Mô đun)", totalPeriods: 35, tracks: null,
          topics: [
            {
              id: "CN9-1", code2018: "Định hướng nghề nghiệp", name: "Nghề nghiệp kĩ thuật – công nghệ, Hệ thống giáo dục Việt Nam & Thị trường lao động",
              lessons: [
                mkLesson("CN9-B1", "Phần Định hướng", "Nghề nghiệp kĩ thuật công nghệ, Phân luồng sau THCS, Thị trường lao động & Lí thuyết cây nghề nghiệp", 1, "CHK1", 17, "CN9.HN.01", "NT, ĐG",
                  ["Trình bày được vai trò của nghề nghiệp kĩ thuật – công nghệ, các hướng đi phân luồng sau tốt nghiệp THCS và mô hình 'Cây nghề nghiệp'."],
                  ["Phân tích các yếu tố ảnh hưởng tới thị trường lao động (chuyển đổi số, nông nghiệp công nghệ cao, năng lượng tái tạo)."],
                  ["Đánh giá năng lực, sở thích cá nhân để xây dựng bản kế hoạch định hướng chọn trường THPT/GDNN phù hợp sau lớp 9."])
              ]
            },
            {
              id: "CN9-2", code2018: "Mô đun thực hành", name: "Lắp đặt mạng điện trong nhà (Thiết bị đóng cắt, Bảo vệ, Sơ đồ nguyên lí & Lắp đặt)",
              lessons: [
                mkLesson("CN9-B2", "Mô đun Điện", "Thiết bị đóng cắt – lấy điện, Dụng cụ đo điện (Công tơ, Đồng hồ vạn năng), Thiết kế & Lắp đặt mạch điện trong nhà", 2, "CHK2", 18, "CN9.MD.01", "NT, SD, TK",
                  ["Nêu được chức năng aptomat (CB), cầu dao, công tắc 2 cực/3 cực, ổ cắm, công tơ điện và đồng hồ vạn năng."],
                  ["Phân biệt sơ đồ nguyên lí với sơ đồ lắp đặt mạch điện bảng điện và mạch đèn cầu thang."],
                  ["Thiết kế sơ đồ lắp đặt, dự trù vật tư và kiểm tra an toàn mạch điện gia đình đúng tiêu chuẩn kĩ thuật."])
              ]
            }
          ]
        }
      }
    }
  };
})();
