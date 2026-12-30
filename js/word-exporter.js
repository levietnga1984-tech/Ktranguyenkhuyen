window.EduExam = window.EduExam || {};

/**
 * Trình tạo bản xem trước A4 và Xuất tệp Microsoft Word (.doc)
 * Hỗ trợ đầy đủ 4 dạng Trắc nghiệm (NLC, Đ/S, ĐK – Điền khuyết, TLN) + Tự luận/Thực hành
 * + Xuất Mục lục SGK & YCCĐ (.doc)
 */
window.EduExam.WordExporter = {
  esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  nl2br(str) { return this.esc(str).replace(/\n/g, "<br/>"); },
  fmt(n) { return window.EduExam.MatrixEngine.fmtNum(n); },

  getEssayLabel(examMeta) {
    const preset = window.EduExam.PRESETS[examMeta.presetId];
    return (preset && preset.essaySectionLabel) ? preset.essaySectionLabel : "Tự luận";
  },

  getActiveTypes(examMeta, summary) {
    const enabled = Array.isArray(examMeta.enabledTnTypes) ? examMeta.enabledTnTypes : ["mcq", "tf", "fill", "short"];
    const tnList = ["mcq", "tf", "fill", "short"].filter((t) => enabled.includes(t) || (summary && summary.byType[t]?.count > 0));
    const types = [...tnList];
    if ((examMeta.tlPct == null || examMeta.tlPct > 0) || (summary && summary.byType.essay?.count > 0)) {
      types.push("essay");
    }
    return types.length ? types : ["mcq", "essay"];
  },

  renderSchoolHeader(school, examMeta, docSubtitle) {
    const subj = window.EduExam.MatrixEngine.getSubject(examMeta.subjectId || "tinhoc");
    const subjName = subj ? subj.name.toUpperCase() : "TIN HỌC";
    const bookName = subj ? subj.textbook : "Kết nối tri thức với cuộc sống";
    const fullExamLabel = (window.EduExam.EXAM_TYPES[examMeta.examTypeId]?.fullLabel) || examMeta.examTypeLabel || "Kiểm tra định kì";
    return `
      <table class="doc-header-table" style="width:100%; border-collapse:collapse; margin-bottom:12px; border:none;">
        <tr>
          <td style="width:45%; text-align:center; vertical-align:top; border:none; padding:2px 6px;">
            <div style="font-size:11pt; text-transform:uppercase;">${this.esc(school.authority)}</div>
            <div style="font-size:11.5pt; font-weight:bold; text-transform:uppercase;">${this.esc(school.schoolName)}</div>
            <div style="width:90px; border-bottom:1px solid #000; margin:3px auto 4px;"></div>
            <div style="font-size:10.5pt; font-style:italic;">${this.esc(school.department)}</div>
          </td>
          <td style="width:55%; text-align:center; vertical-align:top; border:none; padding:2px 6px;">
            <div style="font-size:11.5pt; font-weight:bold; text-transform:uppercase;">${this.esc(docSubtitle)}</div>
            <div style="font-size:11.5pt; font-weight:bold; text-transform:uppercase;">${this.esc(fullExamLabel)} – NĂM HỌC ${this.esc(school.academicYear)}</div>
            <div style="font-size:11pt; font-weight:bold;">Môn: ${this.esc(subjName)} – LỚP ${examMeta.grade} (${this.esc(bookName)})</div>
            <div style="font-size:10.5pt; font-style:italic;">Thời gian làm bài: ${examMeta.duration} phút (không kể thời gian phát đề)</div>
          </td>
        </tr>
      </table>
    `;
  },

  renderMatrixHtml(school, examMeta, selectedLessons, matrixRows, summary, weights) {
    const lv = window.EduExam.MatrixEngine.getLevelLabels(school);
    const essayTitle = this.getEssayLabel(examMeta);
    const activeTypes = this.getActiveTypes(examMeta, summary);
    const typeNames = {
      mcq: `Nhiều lựa chọn<br/>(${this.fmt(weights.mcq)}đ)`,
      tf: `Đúng – Sai<br/>(${this.fmt(weights.tf)}đ)`,
      fill: `Điền khuyết<br/>(${this.fmt(weights.fill)}đ)`,
      short: `Trả lời ngắn<br/>(${this.fmt(weights.short)}đ)`,
      essay: `${this.esc(essayTitle)}<br/>(${this.fmt(weights.essay)}đ)`
    };

    let rowsHtml = "";
    let stt = 0;
    const grouped = [];
    selectedLessons.forEach((l) => {
      let g = grouped.find((x) => x.topicId === l.topicId);
      if (!g) {
        g = { topicId: l.topicId, topicName: l.topicName, code2018: l.code2018, lessons: [] };
        grouped.push(g);
      }
      g.lessons.push(l);
    });

    const cellVal = (v) => (v > 0 ? v : "");

    grouped.forEach((grp) => {
      grp.lessons.forEach((lesson, idx) => {
        stt++;
        const c = matrixRows[lesson.id] || window.EduExam.MatrixEngine.createEmptyCell();
        const rs = summary.rowStats[lesson.id] || { count: 0, points: 0, pct: 0, levels: { biet: 0, hieu: 0, vandung: 0 } };
        const dynamicCols = activeTypes.map((t) => `
          <td style="text-align:center;">${cellVal(c[t]?.biet)}</td>
          <td style="text-align:center;">${cellVal(c[t]?.hieu)}</td>
          <td style="text-align:center;">${cellVal(c[t]?.vandung)}</td>
        `).join("");

        rowsHtml += `
          <tr>
            <td style="text-align:center;">${stt}</td>
            ${idx === 0 ? `<td rowspan="${grp.lessons.length}" style="font-weight:bold;">${this.esc(grp.topicName)}<br/><span style="font-weight:normal; font-size:9.5pt;">(${this.esc(grp.code2018)})</span></td>` : ""}
            <td><b>${this.esc(lesson.code)}:</b> ${lesson.subDiscipline ? `[${this.esc(lesson.subDiscipline)}] ` : ""}${this.esc(lesson.title)} <span style="font-size:9.5pt; color:#444;">(${lesson.periods} tiết)</span></td>
            ${dynamicCols}
            <td style="text-align:center;">${cellVal(rs.levels.biet)}</td>
            <td style="text-align:center;">${cellVal(rs.levels.hieu)}</td>
            <td style="text-align:center;">${cellVal(rs.levels.vandung)}</td>
            <td style="text-align:center; font-weight:bold;">${this.fmt(rs.pct)}%</td>
          </tr>
        `;
      });
    });

    const bt = summary.byType;
    const bl = summary.byLevel;

    return `
      <div class="doc-section">
        ${this.renderSchoolHeader(school, examMeta, "MA TRẬN ĐỀ KIỂM TRA ĐỊNH KÌ")}
        <p style="font-size:10pt; font-style:italic; margin:3px 0 8px;">
          (Căn cứ Công văn 7991/BGDĐT-GDTrH của Bộ GD&amp;ĐT; Công văn 1498 &amp; 1853/SGDĐT-GDPT của Sở GD&amp;ĐT Đắk Lắk)
        </p>
        <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:9.8pt;">
          <thead>
            <tr>
              <th rowspan="3" style="width:4%;">TT</th>
              <th rowspan="3" style="width:15%;">Chủ đề / Chương</th>
              <th rowspan="3" style="width:20%;">Nội dung / Đơn vị kiến thức (KNTT)</th>
              <th colspan="${activeTypes.length * 3}">Mức độ đánh giá (Số câu)</th>
              <th colspan="3">Tổng số câu</th>
              <th rowspan="3" style="width:6%;">Tỉ lệ % điểm</th>
            </tr>
            <tr>
              ${activeTypes.map((t) => `<th colspan="3">${typeNames[t]}</th>`).join("")}
              <th rowspan="2">${lv.shortBiet}</th>
              <th rowspan="2">${lv.shortHieu}</th>
              <th rowspan="2">${lv.shortVd}</th>
            </tr>
            <tr>
              ${activeTypes.map(() => `<th>${lv.shortBiet}</th><th>${lv.shortHieu}</th><th>${lv.shortVd}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr style="font-weight:bold; background:#f3f4f6;">
              <td colspan="3" style="text-align:center;">Tổng số câu</td>
              ${activeTypes.map((t) => `<td style="text-align:center;">${bt[t].biet}</td><td style="text-align:center;">${bt[t].hieu}</td><td style="text-align:center;">${bt[t].vandung}</td>`).join("")}
              <td style="text-align:center;">${bl.biet.count}</td><td style="text-align:center;">${bl.hieu.count}</td><td style="text-align:center;">${bl.vandung.count}</td>
              <td style="text-align:center;">${summary.totalQuestions}</td>
            </tr>
            <tr style="font-weight:bold;">
              <td colspan="3" style="text-align:center;">Tổng số điểm</td>
              ${activeTypes.map((t) => `<td colspan="3" style="text-align:center;">${this.fmt(bt[t].points)}</td>`).join("")}
              <td style="text-align:center;">${this.fmt(bl.biet.points)}</td>
              <td style="text-align:center;">${this.fmt(bl.hieu.points)}</td>
              <td style="text-align:center;">${this.fmt(bl.vandung.points)}</td>
              <td style="text-align:center;">${this.fmt(summary.totalPoints)}</td>
            </tr>
            <tr style="font-weight:bold; background:#f8fafc;">
              <td colspan="3" style="text-align:center;">Tỉ lệ %</td>
              ${activeTypes.map((t) => `<td colspan="3" style="text-align:center;">${this.fmt(summary.totalPoints ? (bt[t].points / summary.totalPoints * 100) : 0)}%</td>`).join("")}
              <td style="text-align:center;">${bl.biet.pct}%</td>
              <td style="text-align:center;">${bl.hieu.pct}%</td>
              <td style="text-align:center;">${bl.vandung.pct}%</td>
              <td style="text-align:center;">100%</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  },

  renderSpecHtml(school, examMeta, selectedLessons, matrixRows, summary) {
    const lv = window.EduExam.MatrixEngine.getLevelLabels(school);
    const essayTitle = this.getEssayLabel(examMeta);
    const activeTypes = this.getActiveTypes(examMeta, summary);
    const shortTypeTitle = { mcq: "Nhiều lựa chọn", tf: "Đúng – Sai", fill: "Điền khuyết", short: "Trả lời ngắn", essay: essayTitle };

    let rowsHtml = "";
    let stt = 0;
    const cellVal = (v) => (v > 0 ? v : "");

    selectedLessons.forEach((lesson) => {
      const c = matrixRows[lesson.id] || window.EduExam.MatrixEngine.createEmptyCell();
      const rs = summary.rowStats[lesson.id];
      if (!rs || rs.count === 0) return;
      stt++;

      const formatYccdBlock = (levelKey, label) => {
        const hasAny = activeTypes.reduce((sum, t) => sum + (c[t]?.[levelKey] || 0), 0) > 0;
        if (!hasAny) return "";
        const items = lesson.yccd[levelKey] || [];
        return `
          <div style="margin-bottom:4px;">
            <b>* ${label}:</b>
            ${items.map((txt) => `<div style="margin-left:8px;">- ${this.esc(txt)}</div>`).join("")}
          </div>
        `;
      };

      rowsHtml += `
        <tr>
          <td style="text-align:center;">${stt}</td>
          <td>
            <b>${this.esc(lesson.topicName)}</b><br/>
            <span style="font-size:10pt;">${lesson.subDiscipline ? `[${this.esc(lesson.subDiscipline)}] ` : ""}${this.esc(lesson.code)}: ${this.esc(lesson.title)}</span><br/>
            <span style="font-size:9pt; color:#444;">[${this.esc(lesson.yccdCode)}${lesson.week ? " · " + this.esc(lesson.week) : ""}]</span>
          </td>
          <td style="text-align:left; font-size:10pt;">
            ${formatYccdBlock("biet", lv.biet)}
            ${formatYccdBlock("hieu", lv.hieu)}
            ${formatYccdBlock("vandung", lv.vandung)}
          </td>
          ${activeTypes.map((t) => `
            <td style="text-align:center;">${cellVal(c[t]?.biet)}</td>
            <td style="text-align:center;">${cellVal(c[t]?.hieu)}</td>
            <td style="text-align:center;">${cellVal(c[t]?.vandung)}</td>
          `).join("")}
        </tr>
      `;
    });

    const bt = summary.byType;

    return `
      <div class="doc-section">
        ${this.renderSchoolHeader(school, examMeta, "BẢN ĐẶC TẢ ĐỀ KIỂM TRA ĐỊNH KÌ")}
        <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:9.8pt;">
          <thead>
            <tr>
              <th rowspan="3" style="width:4%;">TT</th>
              <th rowspan="3" style="width:18%;">Chủ đề / Nội dung kiến thức</th>
              <th rowspan="3" style="width:36%;">Yêu cầu cần đạt (Chuẩn CT GDPT 2018 &amp; mã năng lực)</th>
              <th colspan="${activeTypes.length * 3}">Số câu hỏi ở các mức độ đánh giá</th>
            </tr>
            <tr>
              ${activeTypes.map((t) => `<th colspan="3">${this.esc(shortTypeTitle[t])}</th>`).join("")}
            </tr>
            <tr>
              ${activeTypes.map(() => `<th>${lv.shortBiet}</th><th>${lv.shortHieu}</th><th>${lv.shortVd}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr style="font-weight:bold; background:#f3f4f6;">
              <td colspan="3" style="text-align:center;">Tổng số câu</td>
              ${activeTypes.map((t) => `<td style="text-align:center;">${bt[t].biet}</td><td style="text-align:center;">${bt[t].hieu}</td><td style="text-align:center;">${bt[t].vandung}</td>`).join("")}
            </tr>
            <tr style="font-weight:bold;">
              <td colspan="3" style="text-align:center;">Tổng số điểm</td>
              ${activeTypes.map((t) => `<td colspan="3" style="text-align:center;">${this.fmt(bt[t].points)}</td>`).join("")}
            </tr>
          </tbody>
        </table>
      </div>
    `;
  },

  renderExamPaperHtml(school, examMeta, variant, weights) {
    const s = variant.sections;
    const essayTitle = this.getEssayLabel(examMeta);
    const letters = ["A", "B", "C", "D"];
    const subLetters = ["a", "b", "c", "d"];
    let html = "";
    let partIndex = 1;
    const roman = ["I", "II", "III", "IV", "V"];

    if (s.mcq && s.mcq.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.mcq.length * weights.mcq);
      html += `
        <div style="margin-top:12px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">
            PHẦN ${roman[partIndex - 1]}. Câu trắc nghiệm nhiều phương án lựa chọn (${this.fmt(pts)} điểm)
          </div>
          <div style="font-style:italic; font-size:10.5pt; margin-bottom:8px;">
            Thí sinh trả lời từ câu 1 đến câu ${s.mcq.length}. Mỗi câu hỏi thí sinh chỉ chọn một phương án đúng nhất (${this.fmt(weights.mcq)} điểm/câu).
          </div>
      `;
      s.mcq.forEach((item, idx) => {
        const q = item.question;
        html += `
          <div style="margin-bottom:8px; page-break-inside:avoid;">
            <div><b>Câu ${idx + 1}.</b> ${this.nl2br(q.content)}</div>
            <table style="width:100%; border:none; border-collapse:collapse; margin-top:3px;">
              <tr>
                <td style="border:none; width:50%; padding:2px 6px 2px 14px; vertical-align:top;"><b>${letters[0]}.</b> ${this.esc(q.options[0])}</td>
                <td style="border:none; width:50%; padding:2px 6px; vertical-align:top;"><b>${letters[1]}.</b> ${this.esc(q.options[1])}</td>
              </tr>
              <tr>
                <td style="border:none; width:50%; padding:2px 6px 2px 14px; vertical-align:top;"><b>${letters[2]}.</b> ${this.esc(q.options[2])}</td>
                <td style="border:none; width:50%; padding:2px 6px; vertical-align:top;"><b>${letters[3]}.</b> ${this.esc(q.options[3])}</td>
              </tr>
            </table>
          </div>
        `;
      });
      html += `</div>`;
      partIndex++;
    }

    if (s.tf && s.tf.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.tf.length * weights.tf);
      const scoringNote = school.tfScoringMode === "progressive"
        ? "Đúng 1 ý: 0,1đ; đúng 2 ý: 0,25đ; đúng 3 ý: 0,5đ; đúng cả 4 ý: 1,0đ."
        : "Mỗi ý trả lời đúng được 0,25 điểm.";
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">
            PHẦN ${roman[partIndex - 1]}. Câu trắc nghiệm đúng sai (${this.fmt(pts)} điểm)
          </div>
          <div style="font-style:italic; font-size:10.5pt; margin-bottom:8px;">
            Thí sinh trả lời từ câu 1 đến câu ${s.tf.length}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai. (${scoringNote})
          </div>
      `;
      s.tf.forEach((item, idx) => {
        const q = item.question;
        html += `
          <div style="margin-bottom:10px; page-break-inside:avoid;">
            <div><b>Câu ${idx + 1}.</b> ${this.nl2br(q.content)}</div>
            <div style="margin-left:16px; margin-top:4px;">
              ${q.statements.map((st, si) => `<div style="margin-bottom:2px;"><b>${subLetters[si]})</b> ${this.esc(st.text)}</div>`).join("")}
            </div>
          </div>
        `;
      });
      html += `</div>`;
      partIndex++;
    }

    if (s.fill && s.fill.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.fill.length * weights.fill);
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">
            PHẦN ${roman[partIndex - 1]}. Câu trắc nghiệm điền khuyết (${this.fmt(pts)} điểm)
          </div>
          <div style="font-style:italic; font-size:10.5pt; margin-bottom:8px;">
            Thí sinh điền từ hoặc cụm từ thích hợp vào chỗ trống (${this.fmt(weights.fill)} điểm/câu).
          </div>
      `;
      s.fill.forEach((item, idx) => {
        const q = item.question;
        html += `<div style="margin-bottom:8px; page-break-inside:avoid;"><b>Câu ${idx + 1}.</b> ${this.nl2br(q.content)}</div>`;
      });
      html += `</div>`;
      partIndex++;
    }

    if (s.short && s.short.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.short.length * weights.short);
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">
            PHẦN ${roman[partIndex - 1]}. Câu trắc nghiệm trả lời ngắn (${this.fmt(pts)} điểm)
          </div>
          <div style="font-style:italic; font-size:10.5pt; margin-bottom:8px;">
            Thí sinh ghi ngắn gọn đáp số/kết quả vào giấy làm bài (${this.fmt(weights.short)} điểm/câu).
          </div>
      `;
      s.short.forEach((item, idx) => {
        const q = item.question;
        html += `
          <div style="margin-bottom:8px; page-break-inside:avoid;">
            <b>Câu ${idx + 1}.</b> ${this.nl2br(q.content)}
            <div style="margin-top:4px; color:#555;"><i>Đáp án: ........................................................................</i></div>
          </div>
        `;
      });
      html += `</div>`;
      partIndex++;
    }

    if (s.essay && s.essay.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.essay.length * weights.essay);
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">
            PHẦN ${roman[partIndex - 1]}. ${this.esc(essayTitle)} (${this.fmt(pts)} điểm)
          </div>
      `;
      s.essay.forEach((item, idx) => {
        const q = item.question;
        html += `
          <div style="margin-bottom:10px; page-break-inside:avoid;">
            <b>Câu ${idx + 1} (${this.fmt(item.points)} điểm).</b> ${this.nl2br(q.content)}
          </div>
        `;
      });
      html += `</div>`;
    }

    return `
      <div class="doc-section">
        ${this.renderSchoolHeader(school, examMeta, "ĐỀ KIỂM TRA ĐỊNH KÌ")}
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; border:1px solid #000; padding:6px 10px; margin-bottom:10px; font-size:10.5pt;">
          <div>Họ và tên học sinh: ......................................................... Lớp: ...........</div>
          <div style="font-weight:bold; border:1px solid #000; padding:2px 10px;">MÃ ĐỀ: ${this.esc(variant.code)}</div>
        </div>
        <div style="font-size:11.5pt; line-height:1.45;">${html}</div>
        <div style="text-align:center; font-weight:bold; margin-top:18px; font-size:11pt;">—————— HẾT ——————</div>
        <div style="text-align:center; font-style:italic; font-size:10pt; margin-top:4px;">(Thí sinh không được sử dụng tài liệu. Giám thị không giải thích gì thêm.)</div>
      </div>
    `;
  },

  renderAnswerKeyHtml(school, examMeta, variant, weights) {
    const s = variant.sections;
    const essayTitle = this.getEssayLabel(examMeta);
    const letters = ["A", "B", "C", "D"];
    const subLetters = ["a", "b", "c", "d"];
    let html = "";
    let partIndex = 1;
    const roman = ["I", "II", "III", "IV", "V"];

    if (s.mcq && s.mcq.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.mcq.length * weights.mcq);
      html += `
        <div style="margin-top:10px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">
            PHẦN ${roman[partIndex - 1]}. Trắc nghiệm nhiều lựa chọn (${this.fmt(pts)} điểm – ${this.fmt(weights.mcq)}đ/câu)
          </div>
          <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:10.5pt;">
            <tr><th style="width:12%;">Câu</th>${s.mcq.map((_, i) => `<th style="text-align:center;">${i + 1}</th>`).join("")}</tr>
            <tr><td style="text-align:center; font-weight:bold;">Đáp án</td>${s.mcq.map((item) => `<td style="text-align:center; font-weight:bold;">${letters[item.question.answer] || "A"}</td>`).join("")}</tr>
          </table>
        </div>
      `;
      partIndex++;
    }

    if (s.tf && s.tf.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.tf.length * weights.tf);
      const scoringRule = school.tfScoringMode === "progressive"
        ? "Quy tắc chấm lũy tiến CV 7991: Đúng 1 ý = 0,1đ; 2 ý = 0,25đ; 3 ý = 0,5đ; 4 ý = 1,0đ."
        : "Quy tắc chấm chia đều THCS: Mỗi ý đúng được 0,25 điểm.";
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:4px;">PHẦN ${roman[partIndex - 1]}. Trắc nghiệm Đúng – Sai (${this.fmt(pts)} điểm)</div>
          <div style="font-style:italic; font-size:10pt; margin-bottom:6px;">${scoringRule}</div>
          <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:10.5pt;">
            <tr><th style="width:14%;">Câu</th><th>Ý a)</th><th>Ý b)</th><th>Ý c)</th><th>Ý d)</th><th style="width:20%;">Mã YCCĐ</th></tr>
            ${s.tf.map((item, idx) => `
              <tr>
                <td style="text-align:center; font-weight:bold;">Câu ${idx + 1}</td>
                ${item.question.statements.map((st, si) => `<td style="text-align:center; font-weight:bold;">${subLetters[si]}) ${st.correct ? "Đúng" : "Sai"}</td>`).join("")}
                <td style="text-align:center;">${this.esc(item.yccdCode)}</td>
              </tr>
            `).join("")}
          </table>
        </div>
      `;
      partIndex++;
    }

    if (s.fill && s.fill.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.fill.length * weights.fill);
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">PHẦN ${roman[partIndex - 1]}. Trắc nghiệm điền khuyết (${this.fmt(pts)} điểm – ${this.fmt(weights.fill)}đ/câu)</div>
          <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:10.5pt;">
            <tr><th style="width:12%;">Câu</th><th style="width:30%;">Từ/cụm từ điền đúng</th><th>Giải thích</th><th style="width:12%;">Điểm</th></tr>
            ${s.fill.map((item, idx) => `
              <tr>
                <td style="text-align:center; font-weight:bold;">Câu ${idx + 1}</td>
                <td style="text-align:center; font-weight:bold;">${this.esc(item.question.answerText)}</td>
                <td>${this.esc(item.question.explanation || "")}</td>
                <td style="text-align:center;">${this.fmt(item.points)}</td>
              </tr>
            `).join("")}
          </table>
        </div>
      `;
      partIndex++;
    }

    if (s.short && s.short.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.short.length * weights.short);
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">PHẦN ${roman[partIndex - 1]}. Trắc nghiệm trả lời ngắn (${this.fmt(pts)} điểm – ${this.fmt(weights.short)}đ/câu)</div>
          <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:10.5pt;">
            <tr><th style="width:12%;">Câu</th><th style="width:30%;">Đáp án chuẩn</th><th>Giải thích / Hướng dẫn chấm</th><th style="width:12%;">Điểm</th></tr>
            ${s.short.map((item, idx) => `
              <tr>
                <td style="text-align:center; font-weight:bold;">Câu ${idx + 1}</td>
                <td style="text-align:center; font-weight:bold;">${this.esc(item.question.answerText)}${item.question.unit ? " " + this.esc(item.question.unit) : ""}</td>
                <td>${this.esc(item.question.explanation || "")}</td>
                <td style="text-align:center;">${this.fmt(item.points)}</td>
              </tr>
            `).join("")}
          </table>
        </div>
      `;
      partIndex++;
    }

    if (s.essay && s.essay.length > 0) {
      const pts = window.EduExam.MatrixEngine.round2(s.essay.length * weights.essay);
      html += `
        <div style="margin-top:14px;">
          <div style="font-weight:bold; font-size:11.5pt; margin-bottom:6px;">PHẦN ${roman[partIndex - 1]}. ${this.esc(essayTitle)} (${this.fmt(pts)} điểm)</div>
          <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:10.5pt;">
            <tr><th style="width:12%;">Câu</th><th>Nội dung đáp án &amp; Biểu điểm chi tiết</th><th style="width:14%;">Tổng điểm</th></tr>
            ${s.essay.map((item, idx) => `
              <tr>
                <td style="text-align:center; font-weight:bold;">Câu ${idx + 1}<br/><span style="font-weight:normal; font-size:9pt;">(${this.esc(item.yccdCode)})</span></td>
                <td>${this.nl2br(item.question.rubric || "Giáo viên chấm theo ý đúng của học sinh.")}</td>
                <td style="text-align:center; font-weight:bold;">${this.fmt(item.points)}</td>
              </tr>
            `).join("")}
          </table>
        </div>
      `;
    }

    const signatures = `
      <table style="width:100%; border-collapse:collapse; border:none; margin-top:24px; font-size:11pt;">
        <tr>
          <td style="width:33%; text-align:center; border:none; vertical-align:top;"><b>NGƯỜI RA ĐỀ</b><br/><i>(Kí, ghi rõ họ tên)</i><br/><br/><br/><br/><b>${this.esc(school.teacherName)}</b></td>
          <td style="width:33%; text-align:center; border:none; vertical-align:top;"><b>TỔ TRƯỞNG CHUYÊN MÔN</b><br/><i>(Kí duyệt)</i><br/><br/><br/><br/><b>${this.esc(school.deptHeadName)}</b></td>
          <td style="width:34%; text-align:center; border:none; vertical-align:top;"><b>BAN GIÁM HIỆU</b><br/><i>(Phê duyệt &amp; đóng dấu)</i><br/><br/><br/><br/><b>${this.esc(school.principalName)}</b></td>
        </tr>
      </table>
    `;

    return `
      <div class="doc-section">
        ${this.renderSchoolHeader(school, examMeta, `HƯỚNG DẪN CHẤM VÀ BIỂU ĐIỂM – MÃ ĐỀ ${variant.code}`)}
        ${html}
        ${signatures}
      </div>
    `;
  },

  renderTocHtml(school, subject, grade, lessons) {
    const lv = window.EduExam.MatrixEngine.getLevelLabels(school);
    return `
      <div style="text-align:center; margin-bottom:14px;">
        <div style="font-size:12pt; font-weight:bold; text-transform:uppercase;">MỤC LỤC SGK &amp; YÊU CẦU CẦN ĐẠT – ${this.esc(subject.name.toUpperCase())} LỚP ${grade}</div>
        <div style="font-size:11pt; font-style:italic;">${this.esc(subject.textbook)} · ${this.esc(school.authority)}</div>
      </div>
      <table class="doc-table" style="width:100%; border-collapse:collapse; font-size:10.5pt;">
        <thead>
          <tr><th style="width:5%;">TT</th><th style="width:22%;">Chủ đề / Bài học</th><th style="width:23%;">Các mục trong bài học</th><th>Yêu cầu cần đạt (3 mức độ)</th></tr>
        </thead>
        <tbody>
          ${lessons.map((l, i) => `
            <tr>
              <td style="text-align:center;">${i + 1}</td>
              <td><b>${this.esc(l.topicName)}</b><br/>${this.esc(l.code)}: ${this.esc(l.title)} (${l.periods} tiết)${l.week ? `<br/><span style="font-size:9.5pt; color:#555;">${this.esc(l.week)}</span>` : ""}</td>
              <td>${(l.sections || []).map((sec) => `<div>• ${this.esc(sec)}</div>`).join("")}</td>
              <td>
                <div><b>${lv.biet}:</b> ${this.esc((l.yccd.biet || []).join("; "))}</div>
                <div><b>${lv.hieu}:</b> ${this.esc((l.yccd.hieu || []).join("; "))}</div>
                <div><b>${lv.vandung}:</b> ${this.esc((l.yccd.vandung || []).join("; "))}</div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  },

  downloadWordDoc(filename, bodyHtml, landscape = false) {
    const pageSpec = landscape
      ? "size: 29.7cm 21.0cm; mso-page-orientation: landscape; margin: 1.5cm 1.5cm 1.5cm 1.5cm;"
      : "size: 21.0cm 29.7cm; margin: 2.0cm 1.5cm 2.0cm 2.0cm;";

    const fullHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <title>${this.esc(filename)}</title>
        <style>
          @page Section1 { ${pageSpec} }
          div.Section1 { page: Section1; }
          body { font-family: "Times New Roman", Times, serif; font-size: 12pt; color: #000000; line-height: 1.35; }
          table.doc-table { border-collapse: collapse; width: 100%; }
          table.doc-table th, table.doc-table td { border: 1px solid #000000; padding: 4px 5px; vertical-align: middle; }
          table.doc-table th { background-color: #efefef; font-weight: bold; text-align: center; }
          .page-break { page-break-before: always; mso-special-character: line-break; }
        </style>
      </head>
      <body><div class="Section1">${bodyHtml}</div></body>
      </html>
    `;

    const blob = new Blob(["\ufeff", fullHtml], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename.endsWith(".doc") ? filename : `${filename}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
};
