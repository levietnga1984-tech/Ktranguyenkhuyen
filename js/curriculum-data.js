window.EduExam = window.EduExam || {};

/**
 * Chương trình GDPT 2018 môn Tin học cấp THCS (Lớp 6, 7, 8, 9 – Bộ sách Kết nối tri thức)
 * Cập nhật phân phối chương trình theo Kế hoạch giáo dục môn Tin học (Năm học 2026 - 2027)
 * TRƯỜNG PTDTBT THCS NGUYỄN KHUYẾN (Xã Cư Prao) – TỔ TOÁN – TIN – KHTN – GDTC – CN
 * Chuẩn YCCĐ 3 mức độ (Nhận biết – Thông hiểu – Vận dụng) theo Thông tư 32/2018,
 * Công văn 7991/BGDĐT-GDTrH & Công văn 1498, 1853/SGDĐT-GDPT (Sở GD&ĐT Đắk Lắk).
 */
window.EduExam.COMPETENCIES = {
  NLa: "NLa – Sử dụng và quản lí các phương tiện CNTT và truyền thông",
  NLb: "NLb – Ứng xử phù hợp trong môi trường số",
  NLc: "NLc – Giải quyết vấn đề với sự hỗ trợ của CNTT và truyền thông",
  NLd: "NLd – Ứng dụng CNTT và truyền thông trong học và tự học",
  NLe: "NLe – Hợp tác trong môi trường số"
};

window.EduExam.CURRICULUM = {
  subject: "Tin học",
  textbook: "Kết nối tri thức với cuộc sống",
  province: "Đắk Lắk",
  legalRefs: [
    "Thông tư 32/2018/TT-BGDĐT (Chương trình GDPT 2018 môn Tin học)",
    "Thông tư 22/2021/TT-BGDĐT & Công văn 7991/BGDĐT-GDTrH (17/12/2024)",
    "Công văn 1498 & 1853/SGDĐT-GDPT Sở GD&ĐT Đắk Lắk",
    "Phụ lục III – Kế hoạch giáo dục môn Tin học 6, 7, 8, 9 (NH 2026–2027) Trường PTDTBT THCS Nguyễn Khuyến"
  ],
  grades: {
    // =========================================================================
    // TIN HỌC 6 (35 tuần: 17 bài + 4 tiết KTĐG: T10, T18, T26, T35)
    // =========================================================================
    6: {
      id: 6,
      name: "Tin học 6",
      totalPeriods: 35,
      tracks: null,
      topics: [
        {
          id: "G6-CD1",
          code2018: "Chủ đề A",
          name: "Chủ đề 1: Máy tính và cộng đồng",
          lessons: [
            {
              id: "TIN6-B1", code: "Bài 1", title: "Thông tin và dữ liệu",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 1, 2 (T1,2)", track: "all",
              yccdCode: "TIN6.A.01", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nhận biết được sự khác nhau giữa thông tin và dữ liệu.",
                  "Nhận biết được khái niệm vật mang tin."
                ],
                hieu: [
                  "Phân biệt được thông tin, dữ liệu và vật mang tin trong các tình huống quen thuộc.",
                  "Nêu được ví dụ minh hoạ mối quan hệ giữa thông tin và dữ liệu, tầm quan trọng của thông tin."
                ],
                vandung: [
                  "Xác định được thông tin, dữ liệu và vật mang tin trong một tình huống học tập hoặc đời sống cụ thể để ra quyết định hợp lí."
                ]
              }
            },
            {
              id: "TIN6-B2", code: "Bài 2", title: "Xử lí thông tin",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 3, 4 (T3,4)", track: "all",
              yccdCode: "TIN6.A.02", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được 4 hoạt động cơ bản của quá trình xử lí thông tin: thu nhận, lưu trữ, xử lí và truyền thông tin."
                ],
                hieu: [
                  "Giải thích được máy tính là công cụ hiệu quả giúp con người thực hiện nhanh các bước trong quá trình xử lí thông tin.",
                  "Phân biệt được các bước thu nhận, lưu trữ, xử lí, truyền thông tin trong ví dụ thực tế."
                ],
                vandung: [
                  "Phân tích được 4 bước của quá trình xử lí thông tin trong một tình huống học tập hoặc đời sống cụ thể."
                ]
              }
            },
            {
              id: "TIN6-B3", code: "Bài 3", title: "Thông tin trong máy tính",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 5, 6 (T5,6)", track: "all",
              yccdCode: "TIN6.A.03", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được bit là đơn vị nhỏ nhất trong lưu trữ thông tin và mọi dữ liệu trong máy tính được biểu diễn bằng dãy bit (0 và 1).",
                  "Nêu được tên các đơn vị cơ bản đo dung lượng thông tin: Byte, KB, MB, GB, TB."
                ],
                hieu: [
                  "Giải thích được cách biểu diễn văn bản, hình ảnh, âm thanh thành dãy bit trong máy tính.",
                  "Quy đổi được giữa các đơn vị đo dung lượng thông tin cơ bản (Byte, KB, MB, GB)."
                ],
                vandung: [
                  "Tính toán, ước lượng được dung lượng lưu trữ của các tệp tin so với dung lượng khả dụng của USB, thẻ nhớ, ổ đĩa."
                ]
              }
            }
          ]
        },
        {
          id: "G6-CD2",
          code2018: "Chủ đề B",
          name: "Chủ đề 2: Mạng máy tính và Internet",
          lessons: [
            {
              id: "TIN6-B4", code: "Bài 4", title: "Mạng máy tính",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 7, 8 (T7,8)", track: "all",
              yccdCode: "TIN6.B.01", competency: "NLa, NLe",
              yccd: {
                biet: [
                  "Nêu được khái niệm mạng máy tính, lợi ích chính và 3 thành phần chủ yếu của mạng máy tính."
                ],
                hieu: [
                  "Phân biệt được thiết bị đầu cuối và thiết bị kết nối mạng; phân biệt mạng có dây và mạng không dây (Wi-Fi)."
                ],
                vandung: [
                  "Đề xuất được phương án kết nối mạng hợp lí và nhận diện cách khắc phục lỗi kết nối đơn giản trong gia đình hoặc phòng máy."
                ]
              }
            },
            {
              id: "TIN6-B5", code: "Bài 5", title: "Internet",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 9 & Tuần 11 (T9, T11)", track: "all",
              yccdCode: "TIN6.B.02", competency: "NLa, NLd, NLe",
              yccd: {
                biet: [
                  "Biết được Internet là mạng toàn cầu, không thuộc sở hữu của riêng cá nhân hay tổ chức nào.",
                  "Kể được một số dịch vụ và tiện ích phổ biến trên Internet."
                ],
                hieu: [
                  "Giải thích được các đặc điểm cơ bản của Internet (tính toàn cầu, tính tương tác, tính dễ tiếp cận) và vai trò của nhà cung cấp dịch vụ Internet (ISP)."
                ],
                vandung: [
                  "Đề xuất được cách khai thác các dịch vụ Internet phục vụ hiệu quả nhu cầu học tập và trao đổi tài liệu."
                ]
              }
            }
          ]
        },
        {
          id: "G6-CD3",
          code2018: "Chủ đề C",
          name: "Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
          lessons: [
            {
              id: "TIN6-B6", code: "Bài 6", title: "Mạng thông tin toàn cầu",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 12, 13 (T12,13)", track: "all",
              yccdCode: "TIN6.C.01", competency: "NLa, NLd",
              yccd: {
                biet: [
                  "Trình bày được sơ lược các khái niệm: World Wide Web (WWW), siêu văn bản, trang web, website, địa chỉ trang web (URL) và trình duyệt web."
                ],
                hieu: [
                  "Giải thích được vai trò của trình duyệt web và cách điều hướng giữa các trang web thông qua siêu liên kết (hyperlink)."
                ],
                vandung: [
                  "Sử dụng được trình duyệt web để truy cập, khai thác thông tin học tập từ các website uy tín."
                ]
              }
            },
            {
              id: "TIN6-B7", code: "Bài 7", title: "Tìm kiếm thông tin trên Internet",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 14, 15 (T14,15)", track: "all",
              yccdCode: "TIN6.C.02", competency: "NLc, NLd",
              yccd: {
                biet: [
                  "Nêu được công dụng của máy tìm kiếm và vai trò của từ khoá trong tìm kiếm thông tin trên Internet."
                ],
                hieu: [
                  "Xác định được từ khoá phù hợp (bao gồm sử dụng dấu ngoặc kép tìm cụm từ chính xác) để thu hẹp phạm vi tìm kiếm."
                ],
                vandung: [
                  "Thực hiện tìm kiếm, chọn lọc kết quả đáng tin cậy theo nguồn trang web (.gov, .edu, .org) phục vụ nhiệm vụ học tập."
                ]
              }
            },
            {
              id: "TIN6-B8", code: "Bài 8", title: "Thư điện tử",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 16, 17 (T16,17)", track: "all",
              yccdCode: "TIN6.C.03", competency: "NLa, NLe",
              yccd: {
                biet: [
                  "Nêu được ưu điểm cơ bản của thư điện tử và cấu trúc chuẩn của địa chỉ email (<tên_đăng_nhập>@<tên_miền>)."
                ],
                hieu: [
                  "Phân biệt được chức năng các trường To, Cc, Bcc và các thao tác gửi, trả lời, chuyển tiếp, đính kèm tệp."
                ],
                vandung: [
                  "Soạn thảo được thư điện tử có tiêu đề rõ ràng, ngôn ngữ lịch sự, đính kèm tệp bài học gửi giáo viên và bạn bè."
                ]
              }
            }
          ]
        },
        {
          id: "G6-CD4",
          code2018: "Chủ đề D",
          name: "Chủ đề 4: Đạo đức, pháp luật và văn hoá trong môi trường số",
          lessons: [
            {
              id: "TIN6-B9", code: "Bài 9", title: "An toàn thông tin trên Internet",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 19, 20 (T19,20)", track: "all",
              yccdCode: "TIN6.D.01", competency: "NLb",
              yccd: {
                biet: [
                  "Nêu được một số tác hại và nguy cơ phổ biến khi sử dụng Internet (lộ thông tin cá nhân, lừa đảo, phần mềm độc hại, bắt nạt qua mạng)."
                ],
                hieu: [
                  "Giải thích được nguyên tắc tạo mật khẩu mạnh, bảo vệ tài khoản cá nhân và tôn trọng bản quyền khi dùng thông tin trên mạng."
                ],
                vandung: [
                  "Đề xuất được cách xử lí an toàn khi gặp tin nhắn lạ, đường link giả mạo hoặc tình huống mất an toàn thông tin trên Internet."
                ]
              }
            }
          ]
        },
        {
          id: "G6-CD5",
          code2018: "Chủ đề E",
          name: "Chủ đề 5: Ứng dụng tin học",
          lessons: [
            {
              id: "TIN6-B10", code: "Bài 10", title: "Sơ đồ tư duy",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 21, 22 (T21,22)", track: "all",
              yccdCode: "TIN6.E.01", competency: "NLc, NLd",
              yccd: {
                biet: [
                  "Nêu được khái niệm sơ đồ tư duy và các thành phần chính (chủ đề trung tâm, nhánh chính, nhánh phụ, từ khoá, hình ảnh)."
                ],
                hieu: [
                  "Giải thích được ưu điểm của việc tạo sơ đồ tư duy bằng phần mềm so với vẽ thủ công trên giấy."
                ],
                vandung: [
                  "Thiết kế và chỉnh sửa được sơ đồ tư duy có bố cục, màu sắc trực quan để tóm tắt bài học hoặc lập kế hoạch ôn tập."
                ]
              }
            },
            {
              id: "TIN6-B11", code: "Bài 11", title: "Định dạng văn bản",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 23, 24 (T23,24)", track: "all",
              yccdCode: "TIN6.E.02", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nhận biết được các lệnh định dạng kí tự (phông chữ, cỡ chữ, kiểu chữ, màu chữ), định dạng đoạn văn bản và thiết lập trang in."
                ],
                hieu: [
                  "Phân biệt được thao tác định dạng kí tự, định dạng đoạn văn bản (căn lề, giãn dòng) và định dạng trang (khổ giấy, hướng giấy, lề trang)."
                ],
                vandung: [
                  "Thực hiện định dạng hoàn chỉnh một văn bản học tập đúng bố cục, thẩm mĩ và xem trước khi in trên phần mềm soạn thảo."
                ]
              }
            },
            {
              id: "TIN6-B12", code: "Bài 12", title: "Trình bày thông tin ở dạng bảng",
              hk: 2, examWindow: "GHK2", periods: 1, week: "Tuần 25 (T25)", track: "all",
              yccdCode: "TIN6.E.03", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được ưu điểm của việc trình bày thông tin ở dạng bảng và các lệnh tạo bảng, thêm/xoá hàng cột, gộp/tách ô."
                ],
                hieu: [
                  "Phân biệt được chức năng gộp ô (Merge Cells) và tách ô (Split Cells), cách căn chỉnh nội dung trong ô bảng."
                ],
                vandung: [
                  "Tạo, chỉnh sửa độ rộng cột/dòng và trình bày bảng biểu khoa học (thời khoá biểu, danh sách lớp) trong Word."
                ]
              }
            },
            {
              id: "TIN6-B13", code: "Bài 13", title: "Thực hành: Tìm kiếm và thay thế",
              hk: 2, examWindow: "CHK2", periods: 1, week: "Tuần 27 (T27)", track: "all",
              yccdCode: "TIN6.E.04", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được công dụng của chức năng Tìm kiếm (Ctrl+F) và Tìm kiếm – Thay thế (Ctrl+H) trong phần mềm soạn thảo văn bản."
                ],
                hieu: [
                  "Giải thích được lợi ích của lệnh Replace và Replace All khi cần chỉnh sửa đồng loạt cụm từ trong văn bản dài."
                ],
                vandung: [
                  "Sử dụng thành thạo công cụ Tìm kiếm và thay thế để rà soát, sửa lỗi nhanh một văn bản thực tế."
                ]
              }
            },
            {
              id: "TIN6-B14", code: "Bài 14", title: "Thực hành tổng hợp: Hoàn thành sổ lưu niệm",
              hk: 2, examWindow: "CHK2", periods: 1, week: "Tuần 28 (T28)", track: "all",
              yccdCode: "TIN6.E.05", competency: "NLa, NLc, NLd",
              yccd: {
                biet: [
                  "Nhận biết được các định dạng lưu và xuất bản văn bản thông dụng (.docx, .pdf) cùng các thông số thiết lập trang in."
                ],
                hieu: [
                  "Giải thích được ưu điểm của việc xuất bản tài liệu sang tệp .pdf khi chia sẻ để giữ nguyên bố cục và phông chữ."
                ],
                vandung: [
                  "Biên soạn tổng hợp hoàn chỉnh sổ lưu niệm lớp (văn bản, bảng biểu, hình ảnh), căn lề chuẩn và lưu/xuất bản tệp."
                ]
              }
            }
          ]
        },
        {
          id: "G6-CD6",
          code2018: "Chủ đề F",
          name: "Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính",
          lessons: [
            {
              id: "TIN6-B15", code: "Bài 15", title: "Thuật toán",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 29, 30 (T29,30)", track: "all",
              yccdCode: "TIN6.F.01", competency: "NLc",
              yccd: {
                biet: [
                  "Nêu được khái niệm thuật toán, đầu vào (Input), đầu ra (Output) và ý nghĩa các hình khối cơ bản trong sơ đồ khối."
                ],
                hieu: [
                  "Xác định được đầu vào, đầu ra và đọc hiểu được thuật toán mô tả bằng cách liệt kê các bước hoặc sơ đồ khối."
                ],
                vandung: [
                  "Mô tả được thuật toán bằng liệt kê các bước hoặc sơ đồ khối để giải quyết một bài toán đơn giản quen thuộc."
                ]
              }
            },
            {
              id: "TIN6-B16", code: "Bài 16", title: "Các cấu trúc điều khiển",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 31, 32 (T31,32)", track: "all",
              yccdCode: "TIN6.F.02", competency: "NLc",
              yccd: {
                biet: [
                  "Nhận biết được 3 cấu trúc điều khiển cơ bản trong thuật toán: tuần tự, rẽ nhánh (dạng thiếu, dạng đủ) và lặp."
                ],
                hieu: [
                  "Biểu diễn được thuật toán có cấu trúc tuần tự, rẽ nhánh và lặp bằng sơ đồ khối đúng quy chuẩn."
                ],
                vandung: [
                  "Phát hiện, sửa lỗi sai trong sơ đồ khối và thiết kế thuật toán tính toán/phân loại có sử dụng cấu trúc điều khiển."
                ]
              }
            },
            {
              id: "TIN6-B17", code: "Bài 17", title: "Chương trình máy tính",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 33, 34 (T33,34)", track: "all",
              yccdCode: "TIN6.F.03", competency: "NLc, NLa",
              yccd: {
                biet: [
                  "Biết được chương trình là mô tả thuật toán bằng ngôn ngữ máy tính hiểu được để điều khiển máy tính thực hiện."
                ],
                hieu: [
                  "Đọc hiểu và dự đoán được kết quả thực hiện của một đoạn khối lệnh đơn giản trong môi trường lập trình trực quan Scratch."
                ],
                vandung: [
                  "Lắp ghép, chạy thử và sửa lỗi chương trình đơn giản trên Scratch để giải quyết bài toán cụ thể."
                ]
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TIN HỌC 7 (35 tuần: 16 bài + 4 tiết KTĐG: T9, T17, T27, T35)
    // =========================================================================
    7: {
      id: 7,
      name: "Tin học 7",
      totalPeriods: 35,
      tracks: null,
      topics: [
        {
          id: "G7-CD1",
          code2018: "Chủ đề A",
          name: "Chủ đề 1: Máy tính và cộng đồng",
          lessons: [
            {
              id: "TIN7-B1", code: "Bài 1", title: "Thiết bị vào – ra",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 1, 2 (T1,2)", track: "all",
              yccdCode: "TIN7.A.01", competency: "NLa",
              yccd: {
                biet: [
                  "Nhận biết và nêu được tên các thiết bị vào (bàn phím, chuột, micro...), thiết bị ra (màn hình, loa, máy in...) và thiết bị vừa vào vừa ra (màn hình cảm ứng)."
                ],
                hieu: [
                  "Phân biệt được chức năng, cách kết nối các thiết bị ngoại vi với thân máy tính và giải thích tác hại của việc thao tác/tắt máy không đúng cách."
                ],
                vandung: [
                  "Lựa chọn và phối hợp đúng bộ thiết bị vào – ra cho tình huống thực tế (học trực tuyến, trình chiếu) và xử lí lỗi kết nối cơ bản."
                ]
              }
            },
            {
              id: "TIN7-B2", code: "Bài 2", title: "Phần mềm máy tính",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 3, 4 (T3,4)", track: "all",
              yccdCode: "TIN7.A.02", competency: "NLa",
              yccd: {
                biet: [
                  "Kể tên được một số hệ điều hành phổ biến (Windows, macOS, Linux, Android, iOS) và nhận biết loại tệp qua phần mở rộng (.docx, .xlsx, .pptx, .jpg...)."
                ],
                hieu: [
                  "Phân biệt được chức năng của hệ điều hành với phần mềm ứng dụng trong hoạt động của máy tính."
                ],
                vandung: [
                  "Lựa chọn được phần mềm ứng dụng phù hợp cho từng nhiệm vụ học tập cụ thể dựa trên yêu cầu công việc và định dạng tệp."
                ]
              }
            },
            {
              id: "TIN7-B3", code: "Bài 3", title: "Quản lí dữ liệu trong máy tính",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 5, 6 (T5,6)", track: "all",
              yccdCode: "TIN7.A.03", competency: "NLa, NLb",
              yccd: {
                biet: [
                  "Nêu được cấu trúc cây thư mục, các thao tác quản lí tệp/thư mục và biện pháp sao lưu dữ liệu, phòng chống phần mềm độc hại."
                ],
                hieu: [
                  "Giải thích được lợi ích của việc tổ chức cây thư mục khoa học, đặt tên tệp hợp lí và sao lưu dữ liệu định kì."
                ],
                vandung: [
                  "Thiết lập được cấu trúc cây thư mục lưu trữ bài học khoa học và đề xuất giải pháp bảo vệ dữ liệu cá nhân trước rủi ro hỏng ổ cứng/virus."
                ]
              }
            }
          ]
        },
        {
          id: "G7-CD2",
          code2018: "Chủ đề C",
          name: "Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
          lessons: [
            {
              id: "TIN7-B4", code: "Bài 4", title: "Mạng xã hội và một số kênh trao đổi thông tin trên Internet",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 7, 8 (T7,8)", track: "all",
              yccdCode: "TIN7.C.01", competency: "NLe, NLb",
              yccd: {
                biet: [
                  "Kể tên được một số mạng xã hội và kênh trao đổi thông tin thông dụng trên Internet cùng các chức năng cơ bản của mạng xã hội."
                ],
                hieu: [
                  "Phân biệt được đặc điểm của diễn đàn học tập, nhóm trực tuyến, thư điện tử và chọn định dạng tệp phù hợp khi chia sẻ."
                ],
                vandung: [
                  "Lựa chọn được kênh trao đổi thông tin học tập an toàn, hợp lí và trích dẫn nguồn khi chia sẻ thông tin trên Internet."
                ]
              }
            }
          ]
        },
        {
          id: "G7-CD3",
          code2018: "Chủ đề D",
          name: "Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số",
          lessons: [
            {
              id: "TIN7-B5", code: "Bài 5", title: "Ứng xử trên mạng",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 10, 11 (T10,11)", track: "all",
              yccdCode: "TIN7.D.01", competency: "NLb",
              yccd: {
                biet: [
                  "Nêu được các quy tắc giao tiếp lịch sự, có văn hoá trên mạng và dấu hiệu nhận biết hành vi bắt nạt qua mạng, nghiện Internet."
                ],
                hieu: [
                  "Giải thích được tác hại của thông tin độc hại, tin đồn thất thiệt, nghiện Internet và bắt nạt qua mạng."
                ],
                vandung: [
                  "Đề xuất được cách ứng xử văn minh, tự bảo vệ tài khoản và tìm sự hỗ trợ từ phụ huynh, thầy cô khi gặp quấy rối trên mạng."
                ]
              }
            }
          ]
        },
        {
          id: "G7-CD4",
          code2018: "Chủ đề E",
          name: "Chủ đề 4: Ứng dụng tin học (Bảng tính & Trình chiếu)",
          lessons: [
            {
              id: "TIN7-B6", code: "Bài 6", title: "Làm quen với phần mềm bảng tính",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 12, 13 (T12,13)", track: "all",
              yccdCode: "TIN7.E.01", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nhận biết được thành phần giao diện bảng tính (trang tính, hàng, cột, ô tính, vùng dữ liệu) và cách ghi địa chỉ ô, địa chỉ khối ô."
                ],
                hieu: [
                  "Phân biệt được các kiểu dữ liệu cơ bản (số, văn bản, ngày tháng) và cách hiển thị mặc định trên trang tính."
                ],
                vandung: [
                  "Tổ chức, nhập, chỉnh sửa dữ liệu và điều chỉnh độ rộng cột/hàng tạo bảng dữ liệu học tập rõ ràng trên trang tính."
                ]
              }
            },
            {
              id: "TIN7-B7", code: "Bài 7", title: "Tính toán tự động trên bảng tính",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 14, 15 (T14,15)", track: "all",
              yccdCode: "TIN7.E.02", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được quy tắc nhập công thức bắt đầu bằng dấu = và kí hiệu các phép toán số học (+, -, *, /, ^) trong bảng tính."
                ],
                hieu: [
                  "Giải thích được lợi ích tự động cập nhật kết quả khi sử dụng địa chỉ ô trong công thức và quy luật tự điều chỉnh khi sao chép công thức."
                ],
                vandung: [
                  "Viết được công thức sử dụng địa chỉ ô và sao chép công thức để tính toán tự động cho bảng số liệu thực tế."
                ]
              }
            },
            {
              id: "TIN7-B8", code: "Bài 8", title: "Công cụ hỗ trợ tính toán",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 16 & Tuần 18 (T16, T18)", track: "all",
              yccdCode: "TIN7.E.03", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được cú pháp và chức năng của 5 hàm cơ bản: SUM, AVERAGE, MAX, MIN, COUNT."
                ],
                hieu: [
                  "Xác định đúng kết quả của các hàm SUM, AVERAGE, MAX, MIN, COUNT trên vùng dữ liệu (kể cả khi có ô trống hoặc ô chứa chữ)."
                ],
                vandung: [
                  "Vận dụng thành thạo các hàm cơ bản kết hợp định dạng số để lập bảng thống kê điểm số hoặc dự án học tập."
                ]
              }
            },
            {
              id: "TIN7-B9", code: "Bài 9", title: "Trình bày bảng tính",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 19, 20 (T19,20)", track: "all",
              yccdCode: "TIN7.E.04", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được các thao tác định dạng bảng tính: căn lề, gộp ô và căn giữa (Merge & Center), kẻ đường viền, tô màu nền."
                ],
                hieu: [
                  "Lựa chọn được định dạng hiển thị dữ liệu phù hợp (số thập phân, phần trăm, tiền tệ, ngày tháng) cho từng cột bảng tính."
                ],
                vandung: [
                  "Trình bày bảng tính có bố cục rõ ràng, chuyên nghiệp và trực quan cho một bảng dữ liệu thực tế."
                ]
              }
            },
            {
              id: "TIN7-B10", code: "Bài 10", title: "Hoàn thiện bảng tính",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 21, 22 (T21,22)", track: "all",
              yccdCode: "TIN7.E.05", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được các thao tác chèn, xoá hàng/cột, xem trước khi in (Print Preview) và thiết lập hướng giấy, lề trang in."
                ],
                hieu: [
                  "Giải thích được sự tự động cập nhật địa chỉ trong công thức khi chèn hoặc xoá hàng/cột trên trang tính."
                ],
                vandung: [
                  "Hoàn thiện, tinh chỉnh bố cục và thiết lập thông số in ấn vừa vặn trang giấy cho một bảng báo cáo thực tế."
                ]
              }
            },
            {
              id: "TIN7-B11", code: "Bài 11", title: "Tạo bài trình chiếu",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 23, 24 (T23,24)", track: "all",
              yccdCode: "TIN7.E.06", competency: "NLa, NLd",
              yccd: {
                biet: [
                  "Nêu được chức năng của phần mềm trình chiếu, cấu trúc phân cấp văn bản, định dạng tệp .pptx và chế độ trình chiếu (Slide Show)."
                ],
                hieu: [
                  "Giải thích được nguyên tắc trình bày cô đọng ý chính, chọn mẫu chủ đề (Theme) phù hợp chủ đề thuyết trình."
                ],
                vandung: [
                  "Tạo được bài trình chiếu có cấu trúc phân cấp rõ ràng, chèn hình ảnh minh hoạ và sao chép dữ liệu hợp lí từ Word."
                ]
              }
            },
            {
              id: "TIN7-B12", code: "Bài 12", title: "Định dạng đối tượng trên trang chiếu",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 25, 26 (T25,26)", track: "all",
              yccdCode: "TIN7.E.07", competency: "NLa, NLd",
              yccd: {
                biet: [
                  "Phân biệt được hiệu ứng chuyển trang chiếu (Transitions) và hiệu ứng động cho từng đối tượng (Animations)."
                ],
                hieu: [
                  "Giải thích được nguyên tắc độ tương phản màu chữ – màu nền và sử dụng hiệu ứng vừa phải, hợp lí để không gây rối mắt."
                ],
                vandung: [
                  "Định dạng đối tượng, phối màu hài hoà và thiết lập hiệu ứng động phù hợp cho trang chiếu theo chủ đề cụ thể."
                ]
              }
            },
            {
              id: "TIN7-B13", code: "Bài 13", title: "Thực hành tổng hợp: Hoàn thiện bài trình chiếu",
              hk: 2, examWindow: "CHK2", periods: 1, week: "Tuần 28 (T28)", track: "all",
              yccdCode: "TIN7.E.08", competency: "NLa, NLd, NLe",
              yccd: {
                biet: [
                  "Biết được cách chèn bảng số liệu, biểu đồ, hình ảnh và tệp đa phương tiện (âm thanh, video) vào bài trình chiếu."
                ],
                hieu: [
                  "Hiểu được tầm quan trọng của bước trình chiếu thử nghiệm để rà soát lỗi hiển thị, chính tả và thời lượng thuyết trình."
                ],
                vandung: [
                  "Hoàn thiện được bài trình chiếu báo cáo dự án học tập sinh động, kết hợp bảng biểu và hình ảnh trực quan."
                ]
              }
            }
          ]
        },
        {
          id: "G7-CD5",
          code2018: "Chủ đề F",
          name: "Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính",
          lessons: [
            {
              id: "TIN7-B14", code: "Bài 14", title: "Thuật toán tìm kiếm tuần tự",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 29, 30 (T29,30)", track: "all",
              yccdCode: "TIN7.F.01", competency: "NLc",
              yccd: {
                biet: [
                  "Nêu được ý tưởng và các bước cơ bản của thuật toán tìm kiếm tuần tự trên danh sách."
                ],
                hieu: [
                  "Mô phỏng được từng bước tìm kiếm tuần tự và xác định số phép so sánh cần thực hiện trên danh sách nhỏ."
                ],
                vandung: [
                  "Áp dụng được thuật toán tìm kiếm tuần tự cho bài toán tra cứu trên danh sách chưa được sắp xếp."
                ]
              }
            },
            {
              id: "TIN7-B15", code: "Bài 15", title: "Thuật toán tìm kiếm nhị phân",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 31, 32 (T31,32)", track: "all",
              yccdCode: "TIN7.F.02", competency: "NLc",
              yccd: {
                biet: [
                  "Nêu được điều kiện bắt buộc áp dụng (danh sách đã được sắp xếp) và nguyên lí chia đôi của thuật toán tìm kiếm nhị phân."
                ],
                hieu: [
                  "Mô phỏng được các bước so sánh phần tử ở giữa trên dãy đã sắp xếp và giải thích vì sao tìm kiếm nhị phân nhanh hơn tìm kiếm tuần tự."
                ],
                vandung: [
                  "Vận dụng được tư duy chia đôi của tìm kiếm nhị phân để giải quyết bài toán tra cứu danh sách lớn hoặc trò chơi đoán số."
                ]
              }
            },
            {
              id: "TIN7-B16", code: "Bài 16", title: "Thuật toán sắp xếp",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 33, 34 (T33,34)", track: "all",
              yccdCode: "TIN7.F.03", competency: "NLc",
              yccd: {
                biet: [
                  "Nêu được phát biểu bài toán sắp xếp và ý tưởng cơ bản của thuật toán sắp xếp nổi bọt (Bubble Sort), sắp xếp chọn (Selection Sort)."
                ],
                hieu: [
                  "Mô phỏng được từng bước so sánh, hoán đổi phần tử để sắp xếp một dãy số nhỏ tăng dần hoặc giảm dần."
                ],
                vandung: [
                  "So sánh và vận dụng được tư duy sắp xếp kết hợp với tìm kiếm nhị phân trong tổ chức, tra cứu dữ liệu thực tiễn."
                ]
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TIN HỌC 8 (35 tuần: 16 bài Định hướng a + 4 tiết KTĐG: T8, T17, T26, T35)
    // =========================================================================
    8: {
      id: 8,
      name: "Tin học 8",
      totalPeriods: 35,
      tracks: [
        { id: "a", label: "Định hướng a (PPCT Trường Nguyễn Khuyến): Soạn thảo & Trình chiếu (Bài 8a–11a)" },
        { id: "b", label: "Định hướng b (Tuỳ chọn): Phần mềm chỉnh sửa ảnh GIMP (Bài 8b–11b)" }
      ],
      topics: [
        {
          id: "G8-CD1",
          code2018: "Chủ đề A",
          name: "Chủ đề 1: Máy tính và cộng đồng",
          lessons: [
            {
              id: "TIN8-B1", code: "Bài 1", title: "Lược sử công cụ tính toán",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 1, 2 (T1,2)", track: "all",
              yccdCode: "TIN8.A.01", competency: "NLa",
              yccd: {
                biet: [
                  "Trình bày được sơ lược lịch sử phát triển máy tính (máy tính cơ khí Pascaline, Babbage và 5 thế hệ máy tính điện tử)."
                ],
                hieu: [
                  "So sánh được linh kiện công nghệ đặc trưng qua 5 thế hệ máy tính điện tử và nêu sơ lược kiến trúc Von Neumann."
                ],
                vandung: [
                  "Phân tích được tác động to lớn của máy tính điện tử đối với sự thay đổi của khoa học, sản xuất và đời sống xã hội."
                ]
              }
            }
          ]
        },
        {
          id: "G8-CD2",
          code2018: "Chủ đề C",
          name: "Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
          lessons: [
            {
              id: "TIN8-B2", code: "Bài 2", title: "Thông tin trong môi trường số",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 3, 4 (T3,4)", track: "all",
              yccdCode: "TIN8.C.01", competency: "NLc, NLd",
              yccd: {
                biet: [
                  "Nêu được các đặc điểm nổi bật của thông tin trong môi trường số (dễ nhân bản, lan truyền nhanh, khó thu hồi triệt để, đa dạng độ tin cậy)."
                ],
                hieu: [
                  "Giải thích được tầm quan trọng của việc xác định độ tin cậy của thông tin số dựa trên nguồn gốc, tác giả, thời điểm và đối chiếu nhiều nguồn."
                ],
                vandung: [
                  "Đánh giá được độ tin cậy của một bài viết/nguồn tin cụ thể trên Internet trước khi khai thác và chia sẻ."
                ]
              }
            },
            {
              id: "TIN8-B3", code: "Bài 3", title: "Thực hành: Khai thác thông tin số",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 5, 6 (T5,6)", track: "all",
              yccdCode: "TIN8.C.02", competency: "NLc, NLd",
              yccd: {
                biet: [
                  "Biết được các tính năng tìm kiếm nâng cao trên máy tìm kiếm (tìm cụm từ chính xác bằng ngoặc kép, lọc theo định dạng tệp filetype)."
                ],
                hieu: [
                  "So sánh, đối chiếu được thông tin thu được từ nhiều nguồn khác nhau để chọn lọc tư liệu khách quan và tổ chức lưu trữ khoa học."
                ],
                vandung: [
                  "Sử dụng thành thạo tìm kiếm nâng cao để thu thập, chọn lọc và tổng hợp tư liệu cho một chủ đề học tập cụ thể."
                ]
              }
            }
          ]
        },
        {
          id: "G8-CD3",
          code2018: "Chủ đề D",
          name: "Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số",
          lessons: [
            {
              id: "TIN8-B4", code: "Bài 4", title: "Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số",
              hk: 1, examWindow: "GHK1", periods: 1, week: "Tuần 7 (T7)", track: "all",
              yccdCode: "TIN8.D.01", competency: "NLb",
              yccd: {
                biet: [
                  "Nhận biết được các biểu hiện vi phạm đạo đức, pháp luật và bản quyền khi sử dụng công nghệ kĩ thuật số."
                ],
                hieu: [
                  "Phân biệt được việc sử dụng thông tin, sản phẩm số hợp lệ và không hợp lệ; giải thích được ý nghĩa của tôn trọng quyền sở hữu trí tuệ."
                ],
                vandung: [
                  "Đề xuất được cách ứng xử trung thực, có văn hoá và tôn trọng bản quyền trước một tình huống làm dự án học tập cụ thể."
                ]
              }
            }
          ]
        },
        {
          id: "G8-CD4",
          code2018: "Chủ đề E",
          name: "Chủ đề 4: Ứng dụng tin học",
          lessons: [
            {
              id: "TIN8-B5", code: "Bài 5", title: "Sử dụng bảng tính giải quyết bài toán thực tế",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 9, 10 (T9,10)", track: "all",
              yccdCode: "TIN8.E.01", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nhận biết được địa chỉ tương đối (B2), địa chỉ tuyệt đối ($B$2) và địa chỉ hỗn hợp ($B2, B$2) trong phần mềm bảng tính."
                ],
                hieu: [
                  "Giải thích được sự khác nhau giữa địa chỉ tương đối và địa chỉ tuyệt đối khi sao chép công thức sang các ô khác."
                ],
                vandung: [
                  "Viết đúng công thức kết hợp địa chỉ tương đối và địa chỉ tuyệt đối để giải quyết bài toán tính chiết khấu, doanh thu hoặc quản lí dự án."
                ]
              }
            },
            {
              id: "TIN8-B6", code: "Bài 6", title: "Sắp xếp và lọc dữ liệu",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 11, 12 (T11,12)", track: "all",
              yccdCode: "TIN8.E.02", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được mục đích và vị trí các lệnh Sắp xếp (Sort) và Lọc dữ liệu (Filter) trong thẻ Data của phần mềm bảng tính."
                ],
                hieu: [
                  "Phân biệt được sắp xếp dữ liệu (một hay nhiều tiêu chí) với lọc dữ liệu (ẩn tạm thời hàng không thoả mãn, không xoá dữ liệu)."
                ],
                vandung: [
                  "Thực hiện sắp xếp nhiều tiêu chí và lọc trích xuất chính xác danh sách thoả mãn điều kiện cho trước trong bảng quản lí thực tế."
                ]
              }
            },
            {
              id: "TIN8-B7", code: "Bài 7", title: "Trình bày dữ liệu bằng biểu đồ",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 13, 14 (T13,14)", track: "all",
              yccdCode: "TIN8.E.03", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nhận biết được 3 dạng biểu đồ phổ biến (biểu đồ cột, biểu đồ đường gấp khúc, biểu đồ hình tròn) và nhóm lệnh Charts trong thẻ Insert."
                ],
                hieu: [
                  "Lựa chọn đúng loại biểu đồ phù hợp mục đích trực quan hoá dữ liệu (cột để so sánh, đường để thấy xu hướng, tròn để biểu diễn tỉ lệ %)."
                ],
                vandung: [
                  "Tạo, chỉnh sửa tiêu đề/nhãn dữ liệu biểu đồ và rút ra nhận xét số liệu từ biểu đồ phục vụ báo cáo học tập."
                ]
              }
            },
            {
              id: "TIN8-B8a", code: "Bài 8a", title: "Làm việc với danh sách dạng liệt kê và hình ảnh",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 15, 16 (T15,16)", track: "a",
              yccdCode: "TIN8.Ea.01", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được các công cụ tạo danh sách liệt kê (Bullets), đánh số thứ tự tự động (Numbering), chèn ảnh và bố trí ảnh (Wrap Text) trong Word."
                ],
                hieu: [
                  "Giải thích được lợi ích của việc dùng danh sách liệt kê phân cấp và căn chỉnh vị trí hình ảnh hợp lí trong tài liệu nhiều nội dung."
                ],
                vandung: [
                  "Tạo danh sách liệt kê phân cấp, chèn/cân chỉnh hình ảnh và thiết kế trang bìa báo cáo học tập đúng quy chuẩn."
                ]
              }
            },
            {
              id: "TIN8-B9a", code: "Bài 9a", title: "Tạo đầu trang, chân trang cho văn bản",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 18, 19 (T18,19)", track: "a",
              yccdCode: "TIN8.Ea.02", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được chức năng của các lệnh Header (đầu trang), Footer (chân trang), Page Number (đánh số trang) và thiết lập lề, hướng giấy."
                ],
                hieu: [
                  "Giải thích được tác dụng của việc chèn tiêu đề đầu trang, chân trang và đánh số trang tự động trong văn bản nhiều trang."
                ],
                vandung: [
                  "Thiết lập được Header/Footer, đánh số trang tự động và căn chỉnh lề trang chuẩn cho một văn bản báo cáo hoàn chỉnh."
                ]
              }
            },
            {
              id: "TIN8-B10a", code: "Bài 10a", title: "Định dạng nâng cao cho trang chiếu",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 20, 21 (T20,21)", track: "a",
              yccdCode: "TIN8.Ea.03", competency: "NLa, NLd",
              yccd: {
                biet: [
                  "Biết được cách chọn mẫu bố cục (Layout), đánh số trang chiếu và chèn tiêu đề chân trang (Footer) tự động trong PowerPoint."
                ],
                hieu: [
                  "Giải thích được nguyên tắc thống nhất mẫu bố cục, cỡ chữ, khoảng cách dòng và phối màu nền giúp người nghe dễ theo dõi."
                ],
                vandung: [
                  "Thiết kế và định dạng đồng bộ bố cục, chân trang, số trang cho một bộ trang chiếu thuyết trình hoàn chỉnh."
                ]
              }
            },
            {
              id: "TIN8-B11a", code: "Bài 11a", title: "Sử dụng bản mẫu tạo bài trình chiếu",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 22, 23 (T22,23)", track: "a",
              yccdCode: "TIN8.Ea.04", competency: "NLa, NLd",
              yccd: {
                biet: [
                  "Nêu được khái niệm bản mẫu thiết kế (Template), trang chiếu chủ (Slide Master) và siêu liên kết (Hyperlink) trong bài trình chiếu."
                ],
                hieu: [
                  "Giải thích được lợi ích của Slide Master để đồng bộ logo/định dạng toàn bài và của Hyperlink để liên kết tới tệp tài liệu, video ngoài."
                ],
                vandung: [
                  "Áp dụng bản mẫu chuyên nghiệp, chỉnh sửa Slide Master và chèn liên kết (Hyperlink) hoàn thiện bài trình chiếu báo cáo."
                ]
              }
            },
            {
              id: "TIN8-B8b-11b", code: "Bài 8b-11b", title: "Chỉnh sửa ảnh cơ bản và ghép ảnh với phần mềm đồ hoạ (GIMP)",
              hk: 2, examWindow: "GHK2", periods: 8, week: "Tuần 15–23 (Nhánh b)", track: "b",
              yccdCode: "TIN8.Eb.01", competency: "NLa, NLc",
              yccd: {
                biet: ["Nhận biết được các công cụ chỉnh sửa ảnh cơ bản trong GIMP (Crop, Rotate, Layer, công cụ chọn vùng)."],
                hieu: ["Giải thích được cơ chế lớp ảnh (Layer) và độ trong suốt khi tách nền, ghép ảnh."],
                vandung: ["Đề xuất quy trình chỉnh sửa, tách nền và ghép lớp ảnh thiết kế áp phích tuyên truyền."]
              }
            }
          ]
        },
        {
          id: "G8-CD5",
          code2018: "Chủ đề F",
          name: "Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính (Scratch)",
          lessons: [
            {
              id: "TIN8-B12", code: "Bài 12", title: "Từ thuật toán đến chương trình",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 24, 25 (T24,25)", track: "all",
              yccdCode: "TIN8.F.01", competency: "NLc",
              yccd: {
                biet: [
                  "Nêu được mối quan hệ giữa thuật toán và chương trình máy tính; các bước chuyển từ mô tả thuật toán sang chương trình."
                ],
                hieu: [
                  "Chuyển dịch được kịch bản hoặc thuật toán đơn giản thành dãy khối lệnh tương ứng trong Scratch."
                ],
                vandung: [
                  "Chạy thử nghiệm và đối chiếu kiểm tra tính nhất quán giữa sơ đồ thuật toán với hoạt động của nhân vật trên Scratch."
                ]
              }
            },
            {
              id: "TIN8-B13", code: "Bài 13", title: "Biểu diễn dữ liệu",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 27, 28 (T27,28)", track: "all",
              yccdCode: "TIN8.F.02", competency: "NLc",
              yccd: {
                biet: [
                  "Nêu được khái niệm biến, hằng, 3 kiểu dữ liệu cơ bản (số, xâu kí tự, lôgic) và các phép toán số học, so sánh, lôgic."
                ],
                hieu: [
                  "Phân biệt được biến và hằng; tính đúng giá trị của biểu thức số học (gồm phép chia lấy dư mod), biểu thức so sánh và lôgic."
                ],
                vandung: [
                  "Khai báo đúng biến, chọn kiểu dữ liệu phù hợp và viết biểu thức tính toán trong chương trình Scratch."
                ]
              }
            },
            {
              id: "TIN8-B14", code: "Bài 14", title: "Cấu trúc điều khiển",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 29, 30 (T29,30)", track: "all",
              yccdCode: "TIN8.F.03", competency: "NLc",
              yccd: {
                biet: [
                  "Nhận biết được các khối lệnh rẽ nhánh dạng thiếu, dạng đủ, rẽ nhánh lồng nhau và các loại vòng lặp trong Scratch."
                ],
                hieu: [
                  "Lần vết xác định được giá trị của biến sau khi thực hiện một đoạn chương trình chứa rẽ nhánh và vòng lặp có điều kiện."
                ],
                vandung: [
                  "Vận dụng linh hoạt cấu trúc rẽ nhánh và vòng lặp điều kiện để xây dựng thuật toán/chương trình giải bài toán thực tế trên Scratch."
                ]
              }
            },
            {
              id: "TIN8-B15", code: "Bài 15", title: "Gỡ lỗi",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 31, 32 (T31,32)", track: "all",
              yccdCode: "TIN8.F.04", competency: "NLc",
              yccd: {
                biet: [
                  "Phân biệt được các loại lỗi thường gặp trong lập trình (lỗi cú pháp, lỗi thực thi, lỗi lôgic) và vai trò của kiểm thử chương trình."
                ],
                hieu: [
                  "Phát hiện được lỗi lôgic trong một đoạn chương trình đơn giản bằng cách chạy thử với các bộ dữ liệu kiểm thử."
                ],
                vandung: [
                  "Sử dụng cách theo dõi giá trị biến khi chạy từng bước để tìm nguyên nhân và sửa lỗi hoàn chỉnh cho chương trình Scratch."
                ]
              }
            }
          ]
        },
        {
          id: "G8-CD6",
          code2018: "Chủ đề G",
          name: "Chủ đề 6: Hướng nghiệp với Tin học",
          lessons: [
            {
              id: "TIN8-B16", code: "Bài 16", title: "Tin học với nghề nghiệp",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 33, 34 (T33,34)", track: "all",
              yccdCode: "TIN8.G.01", competency: "NLd, NLb",
              yccd: {
                biet: [
                  "Kể tên được một số nghề nghiệp phổ biến trong lĩnh vực Tin học và khẳng định bình đẳng giới trong học tập, làm việc ngành CNTT."
                ],
                hieu: [
                  "Giải thích được vai trò của Tin học trong việc nâng cao năng suất và hiện đại hoá nhiều ngành nghề trong xã hội."
                ],
                vandung: [
                  "Tìm hiểu và lập bảng phân tích yêu cầu kĩ năng Tin học của một số nhóm nghề mà bản thân quan tâm."
                ]
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TIN HỌC 9 (35 tuần: 17 bài Định hướng a + 4 tiết KTĐG: T8, T17, T26, T35)
    // =========================================================================
    9: {
      id: 9,
      name: "Tin học 9",
      totalPeriods: 35,
      tracks: [
        { id: "a", label: "Định hướng a (PPCT Trường Nguyễn Khuyến): Bảng tính nâng cao (Bài 9a–13a)" },
        { id: "b", label: "Định hướng b (Tuỳ chọn): Phần mềm làm video (Bài 9b–13b)" }
      ],
      topics: [
        {
          id: "G9-CD1",
          code2018: "Chủ đề A",
          name: "Chủ đề 1: Máy tính và cộng đồng",
          lessons: [
            {
              id: "TIN9-B1", code: "Bài 1", title: "Thế giới kĩ thuật số",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 1, 2 (T1,2)", track: "all",
              yccdCode: "TIN9.A.01", competency: "NLa, NLb",
              yccd: {
                biet: [
                  "Nhận biết được sự có mặt của các thiết bị có gắn bộ xử lí thông tin ở xung quanh (thiết bị gia dụng thông minh, cảm biến tự động...)."
                ],
                hieu: [
                  "Nêu được khả năng vượt trội của máy tính (tốc độ nhanh, chính xác, lưu trữ lớn) và tác động tích cực của công nghệ kĩ thuật số tới đời sống."
                ],
                vandung: [
                  "Phân tích được một ví dụ ứng dụng thiết bị kĩ thuật số thông minh trong học tập, sản xuất hoặc đời sống hằng ngày tại địa phương."
                ]
              }
            }
          ]
        },
        {
          id: "G9-CD2",
          code2018: "Chủ đề C",
          name: "Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
          lessons: [
            {
              id: "TIN9-B2", code: "Bài 2", title: "Thông tin trong giải quyết vấn đề",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 3, 4 (T3,4)", track: "all",
              yccdCode: "TIN9.C.01", competency: "NLc, NLd",
              yccd: {
                biet: [
                  "Nêu được vai trò của thông tin trong giải quyết vấn đề và 4 tiêu chí đánh giá chất lượng thông tin: tính mới, tính chính xác, tính đầy đủ, tính sử dụng được."
                ],
                hieu: [
                  "Giải thích được ý nghĩa của từng tiêu chí chất lượng thông tin thông qua ví dụ thực tế (như tra cứu thông tin tuyển sinh lớp 10)."
                ],
                vandung: [
                  "Vận dụng 4 tiêu chí đánh giá chất lượng thông tin để lựa chọn nguồn tin tin cậy khi giải quyết một vấn đề cụ thể."
                ]
              }
            },
            {
              id: "TIN9-B3", code: "Bài 3", title: "Thực hành: Đánh giá chất lượng thông tin",
              hk: 1, examWindow: "GHK1", periods: 1, week: "Tuần 5 (T5)", track: "all",
              yccdCode: "TIN9.C.02", competency: "NLc, NLd",
              yccd: {
                biet: [
                  "Nhận biết được các dấu hiệu nhận diện bài viết đáng tin cậy và bài viết có nguy cơ sai lệch, thiếu khách quan trên mạng."
                ],
                hieu: [
                  "Phân tích được mức độ đáp ứng 4 tiêu chí chất lượng thông tin của một bài báo trực tuyến cụ thể."
                ],
                vandung: [
                  "Thực hành kiểm chứng nguồn tin từ nhiều trang chính thống và trích dẫn đầy đủ nguồn, tác giả khi tổng hợp báo cáo."
                ]
              }
            }
          ]
        },
        {
          id: "G9-CD3",
          code2018: "Chủ đề D",
          name: "Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số",
          lessons: [
            {
              id: "TIN9-B4", code: "Bài 4", title: "Một số vấn đề pháp lí về sử dụng dịch vụ Internet",
              hk: 1, examWindow: "GHK1", periods: 2, week: "Tuần 6, 7 (T6,7)", track: "all",
              yccdCode: "TIN9.D.01", competency: "NLb",
              yccd: {
                biet: [
                  "Nhận diện được một số tác động tiêu cực của công nghệ số và các hành vi bị nghiêm cấm theo Luật An ninh mạng, Luật Sở hữu trí tuệ."
                ],
                hieu: [
                  "Giải thích được trách nhiệm pháp lí của cá nhân khi đăng tải, chia sẻ thông tin sai sự thật hoặc sử dụng phần mềm không bản quyền (crack)."
                ],
                vandung: [
                  "Phân tích và đưa ra cách ứng xử hợp pháp, có văn hoá trước tình huống tin giả hoặc xâm phạm bản quyền trên Internet."
                ]
              }
            }
          ]
        },
        {
          id: "G9-CD4",
          code2018: "Chủ đề E",
          name: "Chủ đề 4: Ứng dụng tin học",
          lessons: [
            {
              id: "TIN9-B5", code: "Bài 5", title: "Tìm hiểu phần mềm mô phỏng",
              hk: 1, examWindow: "CHK1", periods: 1, week: "Tuần 9 (T9)", track: "all",
              yccdCode: "TIN9.E.01", competency: "NLa, NLd",
              yccd: {
                biet: [
                  "Nêu được ví dụ một số phần mềm mô phỏng trong học tập (PhET, GeoGebra, phần mềm pha màu...) và công dụng chính của chúng."
                ],
                hieu: [
                  "Phân tích được các lợi ích (an toàn, tiết kiệm, trực quan) và hạn chế cần lưu ý của phần mềm mô phỏng so với thí nghiệm thực tế."
                ],
                vandung: [
                  "Lựa chọn được phần mềm mô phỏng phù hợp để hỗ trợ khám phá kiến thức môn Toán hoặc Khoa học tự nhiên."
                ]
              }
            },
            {
              id: "TIN9-B6", code: "Bài 6", title: "Thực hành: Khai thác phần mềm mô phỏng",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 10, 11 (T10,11)", track: "all",
              yccdCode: "TIN9.E.02", competency: "NLa, NLd",
              yccd: {
                biet: [
                  "Nhận biết được giao diện, công cụ và các tham số điều khiển chính trên phần mềm mô phỏng học tập (như PhET, GeoGebra)."
                ],
                hieu: [
                  "Giải thích được sự thay đổi của kết quả mô phỏng khi điều chỉnh tham số đầu vào và đối chiếu với lí thuyết sách giáo khoa."
                ],
                vandung: [
                  "Thiết kế các bước thực hành khai thác phần mềm mô phỏng để kiểm chứng một quy luật Toán học hoặc Khoa học tự nhiên."
                ]
              }
            },
            {
              id: "TIN9-B7", code: "Bài 7", title: "Trình bày thông tin trong trao đổi và hợp tác",
              hk: 1, examWindow: "CHK1", periods: 1, week: "Tuần 12 (T12)", track: "all",
              yccdCode: "TIN9.E.03", competency: "NLe, NLd",
              yccd: {
                biet: [
                  "Biết được khả năng đính kèm tệp văn bản, bảng tính, hình ảnh, video hoặc siêu liên kết vào sơ đồ tư duy và bài trình chiếu."
                ],
                hieu: [
                  "Lựa chọn được hình thức trình bày phù hợp (sơ đồ tư duy hay bài trình chiếu) tuỳ theo mục đích trao đổi và hợp tác nhóm."
                ],
                vandung: [
                  "Thiết kế được sơ đồ tư duy hoặc bài trình chiếu có đính kèm tư liệu đa phương tiện để chia sẻ hiệu quả trong dự án nhóm."
                ]
              }
            },
            {
              id: "TIN9-B8", code: "Bài 8", title: "Thực hành: Sử dụng công cụ trực quan trình bày thông tin",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 13, 14 (T13,14)", track: "all",
              yccdCode: "TIN9.E.04", competency: "NLe, NLd",
              yccd: {
                biet: [
                  "Biết được các công cụ trình bày trực quan và cộng tác trực tuyến giúp các thành viên cùng chỉnh sửa, đóng góp ý kiến."
                ],
                hieu: [
                  "Giải thích được cách kết hợp hài hoà giữa trang chiếu, sơ đồ tư duy, biểu đồ và video ngắn để bài thuyết trình thuyết phục."
                ],
                vandung: [
                  "Hoàn thiện được sản phẩm trình bày trực quan và tổ chức cộng tác, thu nhận phản hồi của nhóm trong một dự án học tập."
                ]
              }
            },
            {
              id: "TIN9-B9a", code: "Bài 9a", title: "Sử dụng công cụ xác thực dữ liệu",
              hk: 1, examWindow: "CHK1", periods: 2, week: "Tuần 15, 16 (T15,16)", track: "a",
              yccdCode: "TIN9.Ea.01", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được chức năng của công cụ xác thực dữ liệu (Data Validation) trong phần mềm bảng tính Excel."
                ],
                hieu: [
                  "Giải thích được cách thiết lập điều kiện ràng buộc (List, Whole Number...), thông báo hướng dẫn và cảnh báo lỗi khi nhập sai."
                ],
                vandung: [
                  "Áp dụng công cụ Data Validation để thiết kế bảng nhập dữ liệu (khoản mục chi tiêu, danh sách lớp) hạn chế sai sót nhập liệu."
                ]
              }
            },
            {
              id: "TIN9-B10a", code: "Bài 10a", title: "Sử dụng hàm COUNTIF",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 18, 19 (T18,19)", track: "a",
              yccdCode: "TIN9.Ea.02", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được cú pháp và ý nghĩa hai tham số của hàm đếm có điều kiện COUNTIF(range, criteria)."
                ],
                hieu: [
                  "Xác định đúng kết quả của hàm COUNTIF với điều kiện chuỗi văn bản hoặc phép so sánh số học trên bảng dữ liệu mẫu."
                ],
                vandung: [
                  "Vận dụng hàm COUNTIF để giải quyết bài toán thống kê số lần phát sinh khoản thu/chi hoặc đếm số học sinh đạt mức điểm quy định."
                ]
              }
            },
            {
              id: "TIN9-B11a", code: "Bài 11a", title: "Sử dụng hàm SUMIF",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 20, 21 (T20,21)", track: "a",
              yccdCode: "TIN9.Ea.03", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được cú pháp và ý nghĩa 3 tham số của hàm tính tổng có điều kiện SUMIF(range, criteria, [sum_range])."
                ],
                hieu: [
                  "Tính đúng kết quả của công thức hàm SUMIF trên bảng dữ liệu chi tiêu hoặc bán hàng cụ thể."
                ],
                vandung: [
                  "Vận dụng hàm SUMIF kết hợp địa chỉ tuyệt đối để tổng hợp tổng chi phí theo từng khoản mục hoặc tổng doanh thu từng mặt hàng."
                ]
              }
            },
            {
              id: "TIN9-B12a", code: "Bài 12a", title: "Sử dụng hàm IF",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 22, 23 (T22,23)", track: "a",
              yccdCode: "TIN9.Ea.04", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Nêu được cú pháp và nguyên tắc hoạt động của hàm điều kiện IF(logical_test, value_if_true, value_if_false)."
                ],
                hieu: [
                  "Xác định đúng giá trị trả về của hàm IF đơn giản và hàm IF lồng nhau trên số liệu cho trước."
                ],
                vandung: [
                  "Vận dụng phối hợp hàm IF (kể cả IF lồng nhau) với COUNTIF, SUMIF để tự động xếp loại học lực hoặc đánh giá cân đối tài chính."
                ]
              }
            },
            {
              id: "TIN9-B13a", code: "Bài 13a", title: "Hoàn thiện bảng tính quản lí tài chính",
              hk: 2, examWindow: "GHK2", periods: 2, week: "Tuần 24, 25 (T24,25)", track: "a",
              yccdCode: "TIN9.Ea.05", competency: "NLa, NLc",
              yccd: {
                biet: [
                  "Biết được cách tổ chức nhiều trang tính (Sheet) trong một bảng tính và cú pháp tham chiếu ô giữa các trang tính (TenSheet!DiaChiO)."
                ],
                hieu: [
                  "Giải thích được cách liên kết dữ liệu giữa các trang tính chi tiết và tổng hợp, biểu diễn tỉ trọng thu – chi bằng biểu đồ tròn."
                ],
                vandung: [
                  "Phân tích số liệu từ bảng tính quản lí tài chính gia đình để đưa ra nhận xét và đề xuất cân đối chi tiêu hợp lí."
                ]
              }
            },
            {
              id: "TIN9-B9b-13b", code: "Bài 9b-13b", title: "Làm quen với phần mềm làm video và Dựng phim theo kịch bản",
              hk: 2, examWindow: "GHK2", periods: 10, week: "Tuần 15–25 (Nhánh b)", track: "b",
              yccdCode: "TIN9.Eb.01", competency: "NLa, NLc, NLe",
              yccd: {
                biet: ["Nêu được chức năng chính của phần mềm làm video (nhập tư liệu, dòng thời gian Timeline, hiệu ứng, xuất tệp .mp4)."],
                hieu: ["Giải thích được vai trò các rãnh (Track) hình ảnh – âm thanh khi biên tập phân cảnh theo kịch bản."],
                vandung: ["Xây dựng kịch bản và quy trình dựng video giới thiệu hoạt động trường học."]
              }
            }
          ]
        },
        {
          id: "G9-CD5",
          code2018: "Chủ đề F",
          name: "Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính",
          lessons: [
            {
              id: "TIN9-B14", code: "Bài 14", title: "Giải quyết vấn đề",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 27, 28 (T27,28)", track: "all",
              yccdCode: "TIN9.F.01", competency: "NLc",
              yccd: {
                biet: [
                  "Trình bày được các bước của quy trình giải quyết vấn đề và ý nghĩa của kĩ thuật chia nhỏ (phân rã) bài toán."
                ],
                hieu: [
                  "Giải thích được lợi ích của việc chia bài toán lớn thành các bài toán con đơn giản hơn khi thiết kế giải pháp."
                ],
                vandung: [
                  "Phân rã được một bài toán thực tế thành các bài toán con và lập sơ đồ các bước giải quyết rõ ràng."
                ]
              }
            },
            {
              id: "TIN9-B15", code: "Bài 15", title: "Bài toán tin học",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 29, 30 (T29,30)", track: "all",
              yccdCode: "TIN9.F.02", competency: "NLc",
              yccd: {
                biet: [
                  "Nêu được khái niệm bài toán tin học và hai thành phần cơ bản: đầu vào (Input), đầu ra (Output)."
                ],
                hieu: [
                  "Giải thích được quy trình con người mô tả thuật toán và chuyển giao nhiệm vụ giải bài toán cho máy tính thực hiện."
                ],
                vandung: [
                  "Xác định đúng Input, Output và mô tả thuật toán cho một bài toán tin học thực tế (như tính tiền điện/nước bậc thang)."
                ]
              }
            },
            {
              id: "TIN9-B16", code: "Bài 16", title: "Thực hành: Lập chương trình máy tính",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 31, 32 (T31,32)", track: "all",
              yccdCode: "TIN9.F.03", competency: "NLc",
              yccd: {
                biet: [
                  "Biết được quy trình viết chương trình, chạy thử, kiểm tra và gỡ lỗi trong môi trường lập trình trực quan Scratch."
                ],
                hieu: [
                  "Đọc hiểu được luồng xử lí dữ liệu của chương trình Scratch kết hợp nhiều biến, cấu trúc rẽ nhánh và vòng lặp."
                ],
                vandung: [
                  "Lập trình hoàn chỉnh bài toán thực tế trên Scratch, chạy kiểm thử nhiều bộ dữ liệu và sửa lỗi để chương trình chạy chính xác."
                ]
              }
            }
          ]
        },
        {
          id: "G9-CD6",
          code2018: "Chủ đề G",
          name: "Chủ đề 6: Hướng nghiệp với Tin học",
          lessons: [
            {
              id: "TIN9-B17", code: "Bài 17", title: "Tin học và thế giới nghề nghiệp",
              hk: 2, examWindow: "CHK2", periods: 2, week: "Tuần 33, 34 (T33,34)", track: "all",
              yccdCode: "TIN9.G.01", competency: "NLd, NLb",
              yccd: {
                biet: [
                  "Kể tên được hai định hướng môn Tin học ở bậc THPT (Tin học ứng dụng – ICT và Khoa học máy tính – CS) và khẳng định bình đẳng giới trong ngành CNTT."
                ],
                hieu: [
                  "Phân biệt được đặc trưng công việc của nhóm nghề Tin học ứng dụng và nhóm nghề Khoa học máy tính."
                ],
                vandung: [
                  "Khai thác thông tin hướng nghiệp để tự đánh giá sở thích, năng lực bản thân và định hướng chọn tổ hợp môn phù hợp ở bậc THPT."
                ]
              }
            }
          ]
        }
      ]
    }
  }
};
