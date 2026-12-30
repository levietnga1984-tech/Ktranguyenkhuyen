window.EduExam = window.EduExam || {};

/**
 * Công cụ xử lí nhập câu hỏi có sẵn (AI map), đưa đề mẫu lên ứng dụng,
 * đọc tệp (.txt/.json/.html/.doc/.docx) và tự động gắn mã bài học / YCCĐ CT GDPT 2018.
 */
window.EduExam.AIImportTools = {
  /**
   * Trích xuất văn bản từ tệp tải lên (.txt, .json, .html, .doc HTML, .docx ZIP XML)
   */
  async readUploadedFile(file) {
    if (!file) throw new Error("Chưa chọn tệp nào.");
    const name = (file.name || "").toLowerCase();

    if (name.endsWith(".docx")) {
      try {
        const buf = await file.arrayBuffer();
        const text = await this.extractDocxText(buf);
        if (text && text.trim().length > 10) return text;
      } catch (err) {
        console.warn("DOCX extract fallback:", err);
      }
    }

    const raw = await file.text();
    if (name.endsWith(".html") || name.endsWith(".htm") || (name.endsWith(".doc") && /<html|<body|<table/i.test(raw))) {
      const div = document.createElement("div");
      div.innerHTML = raw;
      return (div.innerText || div.textContent || "").trim();
    }
    return raw.trim();
  },

  /**
   * Trích xuất word/document.xml trực tiếp từ tệp .docx trên trình duyệt (không cần thư viện ngoài)
   */
  async extractDocxText(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    // Tìm End of Central Directory (0x06054b50)
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("Không phải tệp DOCX chuẩn.");
    const cdSize = view.getUint32(eocd + 12, true);
    const cdOffset = view.getUint32(eocd + 16, true);
    const dec = new TextDecoder("utf-8");

    let pos = cdOffset;
    while (pos < cdOffset + cdSize) {
      if (view.getUint32(pos, true) !== 0x02014b50) break;
      const compMethod = view.getUint16(pos + 10, true);
      const compSize = view.getUint32(pos + 20, true);
      const nameLen = view.getUint16(pos + 28, true);
      const extraLen = view.getUint16(pos + 30, true);
      const commentLen = view.getUint16(pos + 32, true);
      const localHeaderOffset = view.getUint32(pos + 42, true);
      const fileName = dec.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));

      if (fileName === "word/document.xml") {
        const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
        const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
        const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
        const compressed = bytes.subarray(dataStart, dataStart + compSize);
        let xmlText = "";
        if (compMethod === 0) {
          xmlText = dec.decode(compressed);
        } else if (compMethod === 8 && typeof DecompressionStream !== "undefined") {
          const ds = new DecompressionStream("deflate-raw");
          const writer = ds.writable.getWriter();
          writer.write(compressed);
          writer.close();
          const outBuf = await new Response(ds.readable).arrayBuffer();
          xmlText = dec.decode(outBuf);
        }
        if (xmlText) {
          const withBreaks = xmlText
            .replace(/<\/w:p>/g, "\n")
            .replace(/<w:br[^>]*\/>/g, "\n")
            .replace(/<w:tab[^>]*\/>/g, "\t")
            .replace(/<[^>]+>/g, "");
          return withBreaks
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
        }
      }
      pos += 46 + nameLen + extraLen + commentLen;
    }
    throw new Error("Không tìm thấy word/document.xml");
  },

  normalizeVi(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  },

  /**
   * Khớp tự động 1 câu hỏi với bài học phù hợp nhất theo từ khoá YCCĐ, mục SGK, NLS & AI
   */
  matchBestLesson(text, lessons) {
    if (!lessons || !lessons.length) return null;
    const qNorm = this.normalizeVi(text);
    const qTokens = new Set(qNorm.split(" ").filter((w) => w.length >= 2));

    let best = lessons[0];
    let bestScore = -1;

    lessons.forEach((l) => {
      const refText = [
        l.title,
        l.topicName,
        ...(l.sections || []),
        ...(l.yccd?.biet || []),
        ...(l.yccd?.hieu || []),
        ...(l.yccd?.vandung || [])
      ].join(" ");
      const refNorm = this.normalizeVi(refText);
      const titleNorm = this.normalizeVi(l.title);
      const refTokens = new Set(refNorm.split(" ").filter((w) => w.length >= 2));

      let score = 0;
      if (titleNorm && qNorm.includes(titleNorm)) score += 12;
      qTokens.forEach((tok) => {
        if (refTokens.has(tok)) score += tok.length >= 4 ? 2.5 : 1;
      });
      // Ưu tiên khớp chính xác các thuật ngữ đặc trưng (Excel, SUMIF, COUNTIF, Scratch, AI, Wi-Fi, HTML, PhET...)
      const specialTerms = ["sumif", "countif", "average", "validation", "scratch", "bit", "byte", "wifi", "email", "spam", "header", "footer", "slide master", "filter", "sort", "phet", "geogebra", "gimp", "layer", "timeline", "nhi phan", "tuan tu", "sap xep", "so do tu duy", "ctrl h", "ctrl f", "bias", "gen ai", "chatbot", "lua dao", "ban quyen", "an ninh mang"];
      specialTerms.forEach((term) => {
        if (qNorm.includes(term) && refNorm.includes(term)) score += 8;
      });

      if (score > bestScore) {
        bestScore = score;
        best = l;
      }
    });

    return best;
  },

  /**
   * Ước lượng mức độ nhận thức theo động từ hành động CT GDPT 2018
   */
  guessLevel(text, type) {
    const n = this.normalizeVi(text);
    if (type === "essay") return "vandung";
    if (/(van dung|de xuat|thiet ke|viet cong thuc|lap trinh|mo phong|xu li tinh huong|phan tich|tu van|xay dung|giai quyet)/.test(n)) {
      return "vandung";
    }
    if (/(phan biet|giai thich|so sanh|vi sao|ket qua|bao nhieu|chuyen doi|quy doi|kiem chung|danh gia|nham muc dich)/.test(n)) {
      return "hieu";
    }
    return "biet";
  },

  /**
   * Phân tích văn bản câu hỏi thô (VN) & tự động gắn mã bài học / YCCĐ
   */
  parseRawQuestions(rawText, { subjectId = "tinhoc", grade = 6, lessons = [] }) {
    const trimmed = String(rawText || "").trim();
    if (!trimmed) return [];

    // Hỗ trợ nhập trực tiếp JSON mảng câu hỏi
    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try {
        const parsed = JSON.parse(trimmed);
        const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.questions) ? parsed.questions : []);
        if (arr.length) {
          return arr.map((q, idx) => {
            const matched = lessons.find((l) => l.id === q.lessonId) || this.matchBestLesson(q.content || "", lessons);
            return {
              id: q.id || `Q${grade}-MAP-${Date.now().toString().slice(-4)}${idx}`,
              subjectId,
              grade: Number(grade),
              lessonId: matched ? matched.id : (q.lessonId || ""),
              lessonLabel: matched ? `${matched.code}: ${matched.title}` : "",
              yccdCode: matched ? matched.yccdCode : (q.yccdCode || ""),
              type: q.type || "mcq",
              level: q.level || this.guessLevel(q.content || "", q.type || "mcq"),
              status: "pending",
              aiGenerated: true,
              content: String(q.content || "").trim(),
              options: q.options,
              answer: q.answer,
              statements: q.statements,
              answerText: q.answerText,
              unit: q.unit || "",
              rubric: q.rubric,
              explanation: q.explanation || `Tự động map vào ${matched ? matched.yccdCode : "CT 2018"}`
            };
          });
        }
      } catch {
        // tiếp tục phân tích văn bản thường
      }
    }

    // Tách theo "Câu 1.", "Câu 2:", "Bài 1."...
    const cleaned = trimmed.replace(/\r\n/g, "\n");
    const blocks = cleaned
      .split(/(?=(?:^|\n)\s*(?:Câu|Bai|Bài)\s+\d+\s*[\.:\)\-])/i)
      .map((b) => b.trim())
      .filter((b) => /^(?:Câu|Bai|Bài)\s+\d+/i.test(b) || b.length > 18);

    const results = [];
    blocks.forEach((block, idx) => {
      const noHeader = block.replace(/^(?:Câu|Bai|Bài)\s+\d+\s*(?:\([^)]+\))?\s*[\.:\)\-]?\s*/i, "").trim();
      if (!noHeader || noHeader.length < 8) return;

      // Bắt dòng đáp án / hướng dẫn chấm nếu có
      let explicitAns = "";
      let explicitRubric = "";
      const ansMatch = noHeader.match(/(?:Đáp án|Dap an|ĐA|Answer)\s*[:\-]\s*([^\n]+)/i);
      if (ansMatch) explicitAns = ansMatch[1].trim();
      const rubricMatch = noHeader.match(/(?:Hướng dẫn chấm|Biểu điểm|Gợi ý|Rubric)\s*[:\-]\s*([\s\S]+)$/i);
      if (rubricMatch) explicitRubric = rubricMatch[1].trim();

      const bodyWithoutMeta = noHeader
        .replace(/\n?\s*(?:Đáp án|Dap an|ĐA|Answer)\s*[:\-]\s*[^\n]+/ig, "")
        .replace(/\n?\s*(?:Hướng dẫn chấm|Biểu điểm|Gợi ý|Rubric)\s*[:\-]\s*[\s\S]+$/i, "")
        .trim();

      // 1) Kiểm tra dạng Trắc nghiệm nhiều lựa chọn (A. B. C. D.)
      const optMatches = [...bodyWithoutMeta.matchAll(/(?:^|\n|\s)(\*?[A-D])\s*[\.\)]\s*([^\n]+?)(?=(?:\s+\*?[A-D]\s*[\.\)]|\n\*?[A-D]\s*[\.\)]|$))/g)];
      // 2) Kiểm tra dạng Đúng - Sai (a) b) c) d))
      const tfMatches = [...bodyWithoutMeta.matchAll(/(?:^|\n)\s*([a-d])\s*[\)\.]\s*([^\n]+)/g)];

      let qObj = null;
      const matchedLesson = this.matchBestLesson(bodyWithoutMeta, lessons);
      const base = {
        id: `Q${grade}-MAP-${Date.now().toString().slice(-4)}${idx}`,
        subjectId,
        grade: Number(grade),
        lessonId: matchedLesson ? matchedLesson.id : "",
        lessonLabel: matchedLesson ? `${matchedLesson.code}: ${matchedLesson.title}` : "",
        yccdCode: matchedLesson ? matchedLesson.yccdCode : "",
        status: "pending",
        aiGenerated: true
      };

      if (optMatches.length >= 4) {
        const firstIdx = optMatches[0].index;
        const stem = bodyWithoutMeta.slice(0, firstIdx).trim();
        let ansIdx = 0;
        const opts = optMatches.slice(0, 4).map((m, oi) => {
          if (m[1].startsWith("*")) ansIdx = oi;
          return m[2].trim();
        });
        if (explicitAns) {
          const ltr = explicitAns.toUpperCase().match(/[A-D]/);
          if (ltr) ansIdx = ["A", "B", "C", "D"].indexOf(ltr[0]);
        }
        qObj = {
          ...base,
          type: "mcq",
          level: this.guessLevel(stem, "mcq"),
          content: stem || bodyWithoutMeta.split("\n")[0],
          options: opts,
          answer: ansIdx >= 0 ? ansIdx : 0,
          explanation: `AI map tự động vào ${base.yccdCode} (${base.lessonLabel}).`
        };
      } else if (tfMatches.length >= 4) {
        const firstIdx = tfMatches[0].index;
        const stem = bodyWithoutMeta.slice(0, firstIdx).trim();
        const ansList = explicitAns ? explicitAns.toLowerCase() : "";
        const statements = tfMatches.slice(0, 4).map((m, si) => {
          const rawSt = m[2].trim();
          let isTrue = si !== 1; // mặc định hợp lí nếu chưa ghi Đ/S
          if (/\((?:đúng|đ|true)\)/i.test(rawSt) || /[-–]\s*(?:đúng|đ)\s*$/i.test(rawSt)) isTrue = true;
          else if (/\((?:sai|s|false)\)/i.test(rawSt) || /[-–]\s*(?:sai|s)\s*$/i.test(rawSt)) isTrue = false;
          else if (ansList) {
            const subLtr = ["a", "b", "c", "d"][si];
            const mSub = ansList.match(new RegExp(`${subLtr}\\s*[:\\-\\)]?\\s*(đúng|đ|sai|s)`, "i"));
            if (mSub) isTrue = /^đ/i.test(mSub[1]);
          }
          const cleanText = rawSt.replace(/\s*[\(\-–]\s*(?:đúng|sai|đ|s|true|false)\)?\s*$/i, "").trim();
          return { text: cleanText, correct: isTrue };
        });
        qObj = {
          ...base,
          type: "tf",
          level: this.guessLevel(stem, "tf"),
          content: stem || "Xét các nhận định sau:",
          statements,
          explanation: `AI map tự động vào ${base.yccdCode} (${base.lessonLabel}).`
        };
      } else if (/\.{3,}|_{3,}|điền\s+(?:từ|cụm từ|số|kí hiệu)/i.test(bodyWithoutMeta)) {
        qObj = {
          ...base,
          type: "fill",
          level: this.guessLevel(bodyWithoutMeta, "fill"),
          content: bodyWithoutMeta,
          answerText: explicitAns || "Từ khoá chuẩn",
          unit: "",
          explanation: `AI map tự động vào ${base.yccdCode} (${base.lessonLabel}).`
        };
      } else if (explicitAns && explicitAns.length <= 28 && !explicitRubric && bodyWithoutMeta.length < 260) {
        qObj = {
          ...base,
          type: "short",
          level: this.guessLevel(bodyWithoutMeta, "short"),
          content: bodyWithoutMeta,
          answerText: explicitAns,
          unit: "",
          explanation: `AI map tự động vào ${base.yccdCode} (${base.lessonLabel}).`
        };
      } else {
        qObj = {
          ...base,
          type: "essay",
          level: "vandung",
          content: bodyWithoutMeta,
          rubric: explicitRubric || `- Trình bày đúng nội dung trọng tâm bám sát ${base.yccdCode} (1.0đ).\n- Liên hệ/vận dụng hợp lí vào tình huống thực tế (0.5đ).`,
          suggestedScore: 1.5,
          explanation: `AI map tự động vào ${base.yccdCode} (${base.lessonLabel}).`
        };
      }

      results.push(qObj);
    });

    return results;
  },

  /**
   * Dùng AI API thật (nếu có API Key) để phân tích & map chính xác từng câu vào bài học/YCCĐ;
   * nếu chưa có API Key thì dùng bộ AI map cục bộ tức thì.
   */
  async mapQuestionsWithAI(aiConfig, rawText, { subjectId, grade, lessons, school }) {
    const hasKey = Boolean(aiConfig && (aiConfig.apiKey || "").trim());
    if (!hasKey) {
      return {
        mode: "offline",
        questions: this.parseRawQuestions(rawText, { subjectId, grade, lessons })
      };
    }

    const lessonCatalog = lessons.map((l) =>
      `- lessonId="${l.id}" | ${l.code}: ${l.title} | yccdCode="${l.yccdCode}"`
    ).join("\n");

    const prompt = `Bạn là chuyên gia khảo thí THCS (${school.schoolName} – ${school.authority}).
Hãy phân tích danh sách câu hỏi có sẵn bên dưới của môn lớp ${grade} và MAP từng câu hỏi vào ĐÚNG lessonId, yccdCode, dạng thức (type: "mcq" | "tf" | "fill" | "short" | "essay") và mức độ (level: "biet" | "hieu" | "vandung").

DANH SÁCH BÀI HỌC & YCCĐ HIỆN CÓ:
${lessonCatalog}

VĂN BẢN CÂU HỎI GIÁO VIÊN ĐƯA VÀO:
"""
${rawText.slice(0, 12000)}
"""

TRẢ VỀ DUY NHẤT JSON HỢP LỆ THEO MẪU:
{
  "questions": [
    {
      "lessonId": "TIN6-B1",
      "type": "mcq",
      "level": "biet",
      "content": "...",
      "options": ["...", "...", "...", "..."],
      "answer": 0,
      "statements": [{"text":"...", "correct": true}],
      "answerText": "...",
      "unit": "",
      "rubric": "...",
      "explanation": "Lý do map vào YCCĐ..."
    }
  ]
}`;

    try {
      let text = "";
      if (aiConfig.provider === "gemini") {
        const model = (aiConfig.model || "gemini-2.5-flash").trim();
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiConfig.apiKey.trim())}`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      } else {
        const endpoint = (aiConfig.endpoint || "https://api.openai.com/v1/chat/completions").trim();
        const model = (aiConfig.model || "gpt-4o-mini").trim();
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${aiConfig.apiKey.trim()}` },
          body: JSON.stringify({
            model,
            temperature: 0.2,
            response_format: { type: "json_object" },
            messages: [{ role: "user", content: prompt }]
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        text = data?.choices?.[0]?.message?.content || "";
      }

      const parsed = window.EduExam.AIGenerator.extractJson(text);
      const rawArr = parsed.questions || parsed;
      if (!Array.isArray(rawArr) || !rawArr.length) throw new Error("AI trả về rỗng");

      const mapped = rawArr.map((item, idx) => {
        const l = lessons.find((x) => x.id === item.lessonId) || this.matchBestLesson(item.content || "", lessons);
        const type = ["mcq", "tf", "fill", "short", "essay"].includes(item.type) ? item.type : "mcq";
        const level = ["biet", "hieu", "vandung"].includes(item.level) ? item.level : "biet";
        const norm = window.EduExam.AIGenerator.normalizeQuestions([item], { grade, lesson: l || { id: "", yccdCode: "", subjectId }, type, level })[0];
        norm.id = `Q${grade}-AIMAP-${Date.now().toString().slice(-4)}${idx}`;
        norm.lessonLabel = l ? `${l.code}: ${l.title}` : "";
        return norm;
      });
      return { mode: "api", questions: mapped };
    } catch (err) {
      console.warn("Fallback sang bộ AI map cục bộ:", err);
      return {
        mode: "fallback",
        errorNote: err.message,
        questions: this.parseRawQuestions(rawText, { subjectId, grade, lessons })
      };
    }
  },

  getSampleImportText(subjectId, grade) {
    if (subjectId === "tinhoc" && Number(grade) === 6) {
      return `Câu 1. Những gì đem lại sự hiểu biết cho con người về thế giới xung quanh và về chính bản thân mình được gọi là gì?
A. Thông tin
B. Vật mang tin
C. Bàn phím và Chuột
D. Dây cáp mạng
Đáp án: A

Câu 2. Điền từ thích hợp vào chỗ trống: Mọi dữ liệu văn bản, hình ảnh, âm thanh trong máy tính đều được mã hoá thành dãy .......... chỉ gồm 0 và 1.
Đáp án: bit

Câu 3. Bạn Lan dùng hộp thư Gmail để gửi bài tập môn Tin học cho cô giáo. Xét các nhận định sau:
a) Địa chỉ thư điện tử chuẩn có dạng <tên_đăng_nhập>@<tên_miền>. (Đúng)
b) Địa chỉ thư điện tử không cần kí hiệu @ ở giữa. (Sai)
c) Khi gửi bài tập cho cô giáo nên ghi tiêu đề rõ ràng và dùng ngôn ngữ lịch sự. (Đúng)
d) Không nên nhấp vào đường link lạ trong thư nghi ngờ lừa đảo. (Đúng)

Câu 4. Hãy phân tích 4 bước của quá trình xử lí thông tin khi em tra cứu tài liệu về Lễ hội Cà phê Đắk Lắk trên Internet để làm bài trình chiếu nộp cho cô giáo.
Hướng dẫn chấm: - Thu nhận (0.4đ): tìm kiếm, tải tư liệu. - Xử lí (0.4đ): chọn lọc, tổng hợp thành slide. - Lưu trữ (0.35đ): lưu tệp trên máy tính. - Truyền (0.35đ): gửi email nộp bài.`;
    }
    if (subjectId === "tinhoc" && Number(grade) === 9) {
      return `Câu 1. Bốn tiêu chí cơ bản dùng để đánh giá chất lượng thông tin trong SGK Tin học 9 Kết nối tri thức là gì?
A. Tính mới, tính chính xác, tính đầy đủ, tính sử dụng được
B. Tính đắt tiền, tính dài dòng, tính giải trí, tính lan truyền
C. Tính miễn phí, tính màu sắc, tính ngắn gọn, tính bí mật
D. Tính phổ biến, tính cũ kĩ, tính hài hước, tính nhanh chóng
Đáp án: A

Câu 2. Điền tên hàm thích hợp: Trong bảng tính Excel, hàm .......... dùng để đếm số ô thoả mãn một điều kiện cho trước.
Đáp án: COUNTIF

Câu 3. Trong bảng quản lí tài chính gia đình, hãy nêu tác dụng của công cụ xác thực dữ liệu (Data Validation) khi nhập cột 'Khoản mục chi' ở trang tính chi tiết.
Hướng dẫn chấm: - Data Validation ràng buộc kiểu/danh sách nhập (List), tránh gõ sai chính tả (0.75đ). - Đảm bảo các hàm SUMIF/COUNTIF thống kê đầy đủ, chính xác (0.75đ).`;
    }
    return `Câu 1. Mục đích chính của việc sử dụng địa chỉ tuyệt đối ($B$2) khi sao chép công thức trong bảng tính là gì?
A. Cố định địa chỉ ô tính không bị thay đổi khi sao chép công thức
B. Tự động xoá dữ liệu của ô B2
C. Chuyển số thành chữ in hoa
D. Đổi màu nền của toàn bộ trang tính
Đáp án: A

Câu 2. Điền từ thích hợp: Quy tắc ứng xử có văn hoá trên mạng yêu cầu tôn trọng người khác và không lan truyền tin ..........
Đáp án: giả mạo

Câu 3. Em hãy trình bày 3 nguyên tắc quan trọng để bảo vệ thông tin cá nhân và ứng xử văn minh khi tham gia môi trường mạng.
Hướng dẫn chấm: Nêu rõ 3 nguyên tắc thiết thực, mỗi nguyên tắc đúng được 0.5 điểm.`;
  }
};
