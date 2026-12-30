window.EduExam = window.EduExam || {};

/**
 * Module tích hợp AI API (Google Gemini API / OpenAI-compatible API)
 * Sinh câu hỏi kiểm tra Tin học THCS chuẩn Công văn 7991/BGDĐT-GDTrH
 * & Công văn 1498, 1853/SGDĐT-GDPT (Sở GD&ĐT Đắk Lắk) bám sát 100% YCCĐ.
 */
window.EduExam.AIGenerator = {
  DEFAULT_CONFIG: {
    provider: "gemini", // 'gemini' | 'openai'
    apiKey: "",
    model: "gemini-2.5-flash",
    endpoint: "https://api.openai.com/v1/chat/completions",
    localContext: "Gắn ví dụ thực tiễn gần gũi với học sinh THCS tỉnh Đắk Lắk (học tập, đời sống, văn hoá, nông nghiệp công nghệ cao địa phương khi phù hợp)."
  },

  buildPrompt({ lesson, grade, type, level, count, extraContext, levelLabels, school }) {
    const subj = window.EduExam.MatrixEngine.getSubject(lesson.subjectId || "tinhoc");
    const subjName = subj ? subj.name : "Tin học";
    const textbook = subj ? subj.textbook : "Kết nối tri thức với cuộc sống";
    const yccdLines = (lesson.yccd[level] && lesson.yccd[level].length)
      ? lesson.yccd[level]
      : [...(lesson.yccd.biet || []), ...(lesson.yccd.hieu || []), ...(lesson.yccd.vandung || [])];

    const typeSpec = {
      mcq: `Dạng 1 (mcq): Trắc nghiệm nhiều lựa chọn gồm ĐÚNG 4 phương án trong mảng "options" (4 chuỗi ngắn gọn, không tự thêm tiền tố A./B./C./D.), trường "answer" là chỉ số nguyên 0..3 của đáp án đúng duy nhất.`,
      tf: `Dạng 2 (tf): Trắc nghiệm Đúng - Sai gồm ngữ cảnh/tình huống thực tiễn ở "content" và ĐÚNG 4 mệnh đề trong mảng "statements" (mỗi phần tử dạng {"text": "...", "correct": true/false}, tăng dần độ phân hoá từ Nhận biết đến Vận dụng, có cả ý Đúng và ý Sai).`,
      fill: `Dạng Điền khuyết (fill): Câu dẫn có chỗ trống ".........." để học sinh điền 1 từ hoặc cụm từ khoá chính xác; đáp án điền vào chỗ trống đặt ở trường "answerText".`,
      short: `Dạng 3 (short): Trắc nghiệm trả lời ngắn. Kết quả ở trường "answerText" phải thật ngắn gọn, duy nhất (1 con số, 1 cụm từ khoá hoặc đáp án ngắn), kèm trường "unit" (đơn vị nếu có, hoặc chuỗi rỗng "").`,
      essay: `Dạng 4 (essay): Câu hỏi Tự luận${lesson.subjectId === "nguvan" ? " (dùng ngữ liệu NGOÀI SGK theo CV 3175)" : " / Thực hành"}. Trường "rubric" trình bày Hướng dẫn chấm & Biểu điểm chi tiết từng ý (ngăn cách bằng dấu xuống dòng \\n).`
    }[type];

    const levelName = levelLabels[level] || level;
    const langHint = lesson.subjectId === "tienganh"
      ? "\nLƯU Ý ĐẶC THÙ MÔN TIẾNG ANH: Nội dung câu hỏi (content), phương án (options/statements) và đáp án PHẢI viết bằng tiếng Anh chuẩn học thuật lớp " + grade + " Global Success; phần giải thích (explanation) có thể viết bằng tiếng Việt ngắn gọn."
      : "";

    return `Bạn là chuyên gia khảo thí môn ${subjName} cấp THCS đang công tác tại ${school.authority} (${school.schoolName}).
Hãy soạn ĐÚNG ${count} câu hỏi kiểm tra định kì môn ${subjName} lớp ${grade} (Bộ sách ${textbook} – CT GDPT 2018), tuân thủ nghiêm ngặt:
- Công văn 7991/BGDĐT-GDTrH của Bộ GD&ĐT${lesson.subjectId === "nguvan" ? " và Công văn 3175/BGDĐT-GDTrH (ngữ liệu ngoài SGK)" : ""}
- Công văn 1498/SGDĐT-GDPT và 1853/SGDĐT-GDPT của Sở GD&ĐT Đắk Lắk.${langHint}

THÔNG TIN BÀI HỌC & YÊU CẦU CẦN ĐẠT (BẮT BUỘC BÁM SÁT):
- Môn học: ${subjName}${lesson.subDiscipline ? ` (Phân môn: ${lesson.subDiscipline})` : ""}
- Chủ đề / Mạch kiến thức: ${lesson.topicName} (${lesson.code2018})
- Bài học SGK KNTT: ${lesson.code}: ${lesson.title}
- Mã YCCĐ: ${lesson.yccdCode} | Năng lực đặc thù: ${lesson.competency || "CT 2018"}
- Mức độ nhận thức yêu cầu: ${levelName}
- Nguyên văn Yêu cầu cần đạt (YCCĐ):
${yccdLines.map((x) => `  + ${x}`).join("\n")}

YÊU CẦU ĐỊNH DẠNG CÂU HỎI:
${typeSpec}

${extraContext ? `YÊU CẦU NGỮ CẢNH BỔ SUNG TỪ GIÁO VIÊN:\n${extraContext}\n` : ""}
QUY TẮC ĐẦU RA (CHỈ TRẢ VỀ JSON HỢP LỆ, KHÔNG THÊM MARKDOWN HAY LỜI GIẢI THÍCH NGOÀI JSON):
Trả về một đối tượng JSON có cấu trúc chính xác:
{
  "questions": [
    {
      "content": "Nội dung câu hỏi rõ ràng, chuẩn xác",
      "options": ["...", "...", "...", "..."],
      "answer": 0,
      "statements": [
        {"text": "...", "correct": true},
        {"text": "...", "correct": false},
        {"text": "...", "correct": true},
        {"text": "...", "correct": true}
      ],
      "answerText": "...",
      "unit": "",
      "rubric": "...",
      "explanation": "Giải thích ngắn gọn bám sát YCCĐ ${lesson.yccdCode}"
    }
  ]
}
Lưu ý: Chỉ điền các trường tương ứng với dạng "${type}". Câu hỏi phải mới mẻ, khoa học, chính xác tuyệt đối với kiến thức môn ${subjName} lớp ${grade} KNTT.`;
  },

  extractJson(rawText) {
    const trimmed = String(rawText || "").trim();
    try {
      return JSON.parse(trimmed);
    } catch {
      const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
      if (fenced) {
        return JSON.parse(fenced[1].trim());
      }
      const firstBrace = trimmed.indexOf("{");
      const lastBrace = trimmed.lastIndexOf("}");
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
      }
      throw new Error("Phản hồi từ AI không phải JSON hợp lệ.");
    }
  },

  normalizeQuestions(rawList, { grade, lesson, type, level }) {
    if (!Array.isArray(rawList) || !rawList.length) {
      throw new Error("AI không trả về câu hỏi nào.");
    }
    return rawList.map((item, idx) => {
      const base = {
        id: `Q${grade}-AI-${Date.now().toString().slice(-4)}${idx}`,
        subjectId: lesson.subjectId || "tinhoc",
        grade: Number(grade),
        lessonId: lesson.id,
        yccdCode: lesson.yccdCode,
        competency: lesson.competency || "",
        type,
        level,
        status: "pending",
        aiGenerated: true,
        content: String(item.content || "").trim() || `Câu hỏi bám sát ${lesson.yccdCode}`,
        explanation: String(item.explanation || `Bám sát YCCĐ ${lesson.yccdCode}`).trim()
      };

      if (type === "mcq") {
        const opts = Array.isArray(item.options) && item.options.length >= 4
          ? item.options.slice(0, 4).map((o) => String(o).replace(/^[A-D][\.\)]\s*/i, "").trim())
          : ["Phương án đúng", "Phương án nhiễu 1", "Phương án nhiễu 2", "Phương án nhiễu 3"];
        const ans = Number.isInteger(item.answer) && item.answer >= 0 && item.answer <= 3 ? item.answer : 0;
        return { ...base, options: opts, answer: ans };
      }
      if (type === "tf") {
        const sts = Array.isArray(item.statements) && item.statements.length >= 4
          ? item.statements.slice(0, 4).map((st) => ({
              text: String(st.text || "").replace(/^[a-d][\.\)]\s*/i, "").trim(),
              correct: Boolean(st.correct)
            }))
          : [
              { text: "Nhận định a đúng theo SGK KNTT.", correct: true },
              { text: "Nhận định b sai bản chất khái niệm.", correct: false },
              { text: "Nhận định c phù hợp yêu cầu cần đạt.", correct: true },
              { text: "Nhận định d vận dụng hợp lí vào thực tiễn.", correct: true }
            ];
        return { ...base, statements: sts };
      }
      if (type === "short" || type === "fill") {
        return {
          ...base,
          answerText: String(item.answerText || "").trim() || "Đáp án",
          unit: String(item.unit || "").trim()
        };
      }
      return {
        ...base,
        rubric: String(item.rubric || "- Đáp ứng đúng yêu cầu trọng tâm (1.5đ).").trim(),
        suggestedScore: 1.5
      };
    });
  },

  /**
   * Gọi AI API thực tế (Google Gemini hoặc OpenAI-compatible)
   */
  async generateWithAPI(aiConfig, params) {
    const apiKey = (aiConfig.apiKey || "").trim();
    if (!apiKey) {
      throw new Error("Chưa cấu hình API Key. Vui lòng nhập Gemini API Key hoặc OpenAI API Key trong mục Phê duyệt & Cài đặt → Cấu hình AI API.");
    }

    const prompt = this.buildPrompt(params);

    if (aiConfig.provider === "gemini") {
      const model = (aiConfig.model || "gemini-2.5-flash").trim();
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            responseMimeType: "application/json"
          }
        })
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        throw new Error(`Lỗi Gemini API (HTTP ${res.status}): ${errBody.slice(0, 220)}`);
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Gemini API không trả về nội dung.");
      const parsed = this.extractJson(text);
      return this.normalizeQuestions(parsed.questions || parsed, params);
    }

    // OpenAI-compatible API
    const endpoint = (aiConfig.endpoint || "https://api.openai.com/v1/chat/completions").trim();
    const model = (aiConfig.model || "gpt-4o-mini").trim();
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "Bạn là chuyên gia khảo thí môn Tin học THCS Việt Nam. Luôn trả về đúng định dạng JSON được yêu cầu." },
          { role: "user", content: prompt }
        ]
      })
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`Lỗi AI API (HTTP ${res.status}): ${errBody.slice(0, 220)}`);
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error("AI API không trả về nội dung.");
    const parsed = this.extractJson(text);
    return this.normalizeQuestions(parsed.questions || parsed, params);
  },

  /**
   * Kiểm tra kết nối API Key
   */
  async testConnection(aiConfig) {
    const apiKey = (aiConfig.apiKey || "").trim();
    if (!apiKey) throw new Error("Vui lòng nhập API Key trước khi kiểm tra.");

    if (aiConfig.provider === "gemini") {
      const model = (aiConfig.model || "gemini-2.5-flash").trim();
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Trả lời đúng 2 từ: Kết nối OK" }] }]
        })
      });
      if (!res.ok) {
        const err = await res.text().catch(() => "");
        throw new Error(`HTTP ${res.status}: ${err.slice(0, 180)}`);
      }
      return `Kết nối thành công tới Google Gemini (${model})!`;
    }

    const endpoint = (aiConfig.endpoint || "https://api.openai.com/v1/chat/completions").trim();
    const model = (aiConfig.model || "gpt-4o-mini").trim();
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        max_tokens: 15,
        messages: [{ role: "user", content: "Trả lời: OK" }]
      })
    });
    if (!res.ok) {
      const err = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status}: ${err.slice(0, 180)}`);
    }
    return `Kết nối thành công tới ${model}!`;
  },

  /**
   * Chế độ Mô phỏng AI cục bộ (giúp GV trải nghiệm ngay quy trình sinh câu hỏi chuẩn YCCĐ khi chưa có API Key)
   */
  generateOfflineDemo({ lesson, grade, type, level, count, extraContext }) {
    const yccdArr = (lesson.yccd[level] && lesson.yccd[level].length)
      ? lesson.yccd[level]
      : (lesson.yccd.hieu || lesson.yccd.biet || ["Vận dụng kiến thức bài học."]);
    const ctxTag = extraContext ? ` (Ngữ cảnh: ${extraContext})` : "";
    const out = [];

    for (let i = 0; i < count; i++) {
      const yccd = yccdArr[i % yccdArr.length];
      const base = {
        id: `Q${grade}-SIM-${Date.now().toString().slice(-4)}${i}`,
        subjectId: lesson.subjectId || "tinhoc",
        grade: Number(grade),
        lessonId: lesson.id,
        yccdCode: lesson.yccdCode,
        competency: lesson.competency || "",
        type,
        level,
        status: "pending",
        aiGenerated: true,
        explanation: `Sinh mẫu theo YCCĐ ${lesson.yccdCode} (${lesson.competency || "CT 2018"}): ${yccd}`
      };

      if (type === "mcq") {
        out.push({
          ...base,
          content: `[AI Mô phỏng · ${lesson.yccdCode}] Khi học ${lesson.code} (${lesson.title})${ctxTag}, phát biểu nào sau đây phản ánh ĐÚNG yêu cầu: "${yccd}"?`,
          options: [
            `Thực hiện đúng nguyên tắc cốt lõi của "${lesson.title}" theo SGK Tin học ${grade} KNTT.`,
            `Chỉ ghi nhớ máy móc mà bỏ qua bước kiểm chứng dữ liệu/kết quả trong ${lesson.title}.`,
            `Nhầm lẫn chức năng của ${lesson.title} với nội dung chủ đề khác ngoài phạm vi bài học.`,
            `Bỏ qua hoàn toàn điều kiện an toàn và quy tắc thực hiện của ${lesson.title}.`
          ],
          answer: 0
        });
      } else if (type === "tf") {
        out.push({
          ...base,
          content: `[AI Mô phỏng · ${lesson.yccdCode}] Trong tiết thực hành ${lesson.code} – ${lesson.title} tại trường THCS ở Đắk Lắk${ctxTag}, một nhóm học sinh lớp ${grade} thảo luận các nhận định bám sát YCCĐ "${yccd}". Xét các phát biểu sau:`,
          statements: [
            { text: `Kiến thức trọng tâm của ${lesson.title} là cơ sở trực tiếp để thực hiện yêu cầu trên.`, correct: true },
            { text: `Không cần tuân thủ quy trình/cú pháp chuẩn của ${lesson.title} vẫn luôn cho kết quả chính xác.`, correct: false },
            { text: `Có thể vận dụng nội dung ${lesson.title} để giải quyết các nhiệm vụ học tập thực tiễn hằng ngày.`, correct: true },
            { text: `Việc kiểm tra lại kết quả sau khi thực hiện giúp hạn chế sai sót và nâng cao hiệu quả.`, correct: true }
          ]
        });
      } else if (type === "fill") {
        out.push({
          ...base,
          content: `[AI Mô phỏng · Điền khuyết · ${lesson.yccdCode}] Điền cụm từ thích hợp vào chỗ trống theo yêu cầu "${yccd}": Trong ${lesson.title}${ctxTag}, yếu tố cốt lõi là ..........`,
          answerText: "Từ khoá chuẩn",
          unit: ""
        });
      } else if (type === "short") {
        out.push({
          ...base,
          content: `[AI Mô phỏng · ${lesson.yccdCode}] Dựa vào kiến thức ${lesson.code} (${lesson.title})${ctxTag} và yêu cầu "${yccd}", hãy ghi ngắn gọn từ khoá/kết quả chính xác nhất của bài toán mẫu (GV nhập số liệu cụ thể trước khi duyệt).`,
          answerText: "Từ khoá chuẩn",
          unit: ""
        });
      } else {
        out.push({
          ...base,
          content: `[AI Mô phỏng · ${lesson.yccdCode}] Em hãy vận dụng kiến thức ${lesson.code}: ${lesson.title}${ctxTag} để trình bày giải pháp thực hiện nhiệm vụ thực tiễn sau (đáp ứng YCCĐ: "${yccd}").`,
          rubric: `- Trình bày đúng cơ sở lí thuyết/công cụ của ${lesson.title} (0.5đ).\n- Nêu đầy đủ các bước thực hiện logic, rõ ràng (0.5đ).\n- Liên hệ giải quyết hợp lí tình huống thực tế học tập/đời sống (0.5đ).`,
          suggestedScore: 1.5
        });
      }
    }
    return out;
  }
};
