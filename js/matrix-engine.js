window.EduExam = window.EduExam || {};

window.EduExam.TN_FORMAT_META = [
  { id: "mcq",   label: "Nhiều lựa chọn", short: "NLC", color: "#2563eb" },
  { id: "tf",    label: "Đúng/Sai",       short: "Đ/S", color: "#7c3aed" },
  { id: "fill",  label: "Điền khuyết",    short: "ĐK",  color: "#059669" },
  { id: "short", label: "Trả lời ngắn",   short: "TLN", color: "#d97706" }
];

window.EduExam.POINT_UNITS = [
  { id: "0.25", value: 0.25, label: "0.25 đ / ý" },
  { id: "0.5",  value: 0.5,  label: "0.5 đ / ý" },
  { id: "0.2",  value: 0.2,  label: "0.2 đ / câu" }
];

window.EduExam.PRESETS = {
  cv7991_standard: {
    id: "cv7991_standard",
    name: "70% TN - 30% TL (Chuẩn)",
    tnPct: 70, tlPct: 30,
    description: "Chuẩn Công văn 7991 & Sở Đắk Lắk: 70% Trắc nghiệm (7,0đ) – 30% Tự luận (3,0đ). Tỉ lệ 40% Nhận biết – 30% Thông hiểu – 30% Vận dụng.",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 1.5 },
    targetRatio: { biet: 40, hieu: 30, vandung: 30 }
  },
  ratio_60_40: {
    id: "ratio_60_40",
    name: "60% TN - 40% TL",
    tnPct: 60, tlPct: 40,
    description: "60% Trắc nghiệm (6,0đ) – 40% Tự luận (4,0đ). Tăng tỉ trọng tự luận đánh giá tư duy giải quyết vấn đề.",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 2.0 },
    targetRatio: { biet: 40, hieu: 30, vandung: 30 }
  },
  balanced_50_50: {
    id: "balanced_50_50",
    name: "50% TN - 50% TL",
    tnPct: 50, tlPct: 50,
    description: "Cân bằng 50% Trắc nghiệm (5,0đ) – 50% Tự luận / Thực hành (5,0đ).",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 1.25 },
    targetRatio: { biet: 40, hieu: 30, vandung: 30 }
  },
  daklak_cv1853_practice: {
    id: "daklak_cv1853_practice",
    name: "70% TN - 30% Thực hành (CV 1853 Đắk Lắk)",
    tnPct: 70, tlPct: 30,
    description: "Áp dụng Công văn 1853/SGDĐT-GDPT cho trường có phòng máy: 7,0đ Trắc nghiệm lí thuyết + 3,0đ Thực hành trực tiếp trên máy tính.",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 1.5 },
    essaySectionLabel: "Thực hành trên máy tính",
    targetRatio: { biet: 40, hieu: 30, vandung: 30 }
  },
  sudia_cv1853: {
    id: "sudia_cv1853",
    name: "70% TN - 30% TL (CV 1853 Sử & Địa)",
    tnPct: 70, tlPct: 30,
    description: "Chuẩn CV 1853 Sở GD&ĐT Đắk Lắk cho môn tích hợp Lịch sử & Địa lí (cân đối 50% Sử – 50% Địa).",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 1.5 },
    targetRatio: { biet: 40, hieu: 30, vandung: 30 }
  },
  nguvan_cv3175: {
    id: "nguvan_cv3175",
    name: "0% TN - 100% TL (Ngữ văn CV 3175)",
    tnPct: 0, tlPct: 100,
    description: "Áp dụng Công văn 3175/BGDĐT-GDTrH: 100% Tự luận – Đọc hiểu ngữ liệu ngoài SGK (4,0đ) & Viết (6,0đ).",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 2.0 },
    essaySectionLabel: "Đọc hiểu (Ngữ liệu ngoài SGK) & Viết",
    targetRatio: { biet: 40, hieu: 20, vandung: 40 }
  },
  tienganh_thcs: {
    id: "tienganh_thcs",
    name: "80% TN - 20% Viết (Tiếng Anh Global Success)",
    tnPct: 80, tlPct: 20,
    description: "Chuẩn Tiếng Anh THCS: 80% Trắc nghiệm (8,0đ) + 20% Writing (2,0đ).",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 1.0 },
    essaySectionLabel: "Writing (Viết câu & Viết đoạn văn)",
    targetRatio: { biet: 40, hieu: 30, vandung: 30 }
  },
  custom: {
    id: "custom",
    name: "Tùy chọn % TN - % TL",
    tnPct: 65, tlPct: 35,
    description: "Tự điều chỉnh tỉ lệ % Trắc nghiệm – % Tự luận linh hoạt theo đặc thù tổ chuyên môn.",
    weights: { mcq: 0.25, tf: 1.0, fill: 0.25, short: 0.5, essay: 1.75 },
    targetRatio: { biet: 40, hieu: 30, vandung: 30 }
  }
};

window.EduExam.EXAM_TYPES = {
  GHK1: { id: "GHK1", label: "Giữa kì I", fullLabel: "Kiểm tra giữa học kì I", hk: 1, duration: 45 },
  CHK1: { id: "CHK1", label: "Cuối kì I", fullLabel: "Kiểm tra cuối học kì I", hk: 1, duration: 45 },
  GHK2: { id: "GHK2", label: "Giữa kì II", fullLabel: "Kiểm tra giữa học kì II", hk: 2, duration: 45 },
  CHK2: { id: "CHK2", label: "Cuối kì II", fullLabel: "Kiểm tra cuối học kì II", hk: 2, duration: 45 }
};

window.EduExam.TYPE_LABELS = {
  mcq:   "Nhiều lựa chọn (NLC)",
  tf:    "Đúng/Sai (Đ/S)",
  fill:  "Điền khuyết (ĐK)",
  short: "Trả lời ngắn (TLN)",
  essay: "Tự luận / Thực hành"
};

window.EduExam.LEVEL_LABEL_SETS = {
  daklak: { biet: "Nhận biết", hieu: "Thông hiểu", vandung: "Vận dụng", shortBiet: "NB", shortHieu: "TH", shortVd: "VD" },
  cv7991: { biet: "Biết", hieu: "Hiểu", vandung: "Vận dụng", shortBiet: "Biết", shortHieu: "Hiểu", shortVd: "VD" }
};

window.EduExam.LEVEL_LABELS = window.EduExam.LEVEL_LABEL_SETS.daklak;

window.EduExam.MatrixEngine = {
  getSubject(subjectId = "tinhoc") {
    return (window.EduExam.SUBJECTS && window.EduExam.SUBJECTS[subjectId])
      || (window.EduExam.SUBJECTS && window.EduExam.SUBJECTS.tinhoc);
  },

  getLevelLabels(school) {
    const mode = school && school.levelLabelMode ? school.levelLabelMode : "daklak";
    return window.EduExam.LEVEL_LABEL_SETS[mode] || window.EduExam.LEVEL_LABEL_SETS.daklak;
  },

  getLessonSections(lesson) {
    const map = window.EduExam.LESSON_SECTIONS || {};
    if (map[lesson.id]) return map[lesson.id];
    const parts = String(lesson.title || "").split(/[,;&–-]/).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) return parts.slice(0, 3).map((p, i) => `${i + 1}. ${p}`);
    return [`1. Nội dung trọng tâm: ${lesson.title}`, `2. Luyện tập và Vận dụng thực tiễn`];
  },

  getLessonsForGrade(subjectId, grade, track = "a", customPeriods = {}, customYccd = {}) {
    if (typeof subjectId === "number") {
      customYccd = customPeriods || {};
      customPeriods = track || {};
      track = grade || "a";
      grade = subjectId;
      subjectId = "tinhoc";
    }
    const subj = this.getSubject(subjectId);
    const g = subj && subj.grades && subj.grades[grade];
    if (!g) return [];
    const list = [];
    g.topics.forEach((topic) => {
      topic.lessons.forEach((lesson) => {
        if (lesson.track === "all" || lesson.track === track) {
          const override = customYccd[lesson.id];
          list.push({
            ...lesson,
            subjectId: subj.id,
            subjectName: subj.name,
            topicId: topic.id,
            topicName: topic.name,
            code2018: topic.code2018,
            sections: this.getLessonSections(lesson),
            periods: customPeriods[lesson.id] != null ? Number(customPeriods[lesson.id]) : lesson.periods,
            yccd: override ? {
              biet: override.biet || lesson.yccd.biet,
              hieu: override.hieu || lesson.yccd.hieu,
              vandung: override.vandung || lesson.yccd.vandung
            } : lesson.yccd,
            isCustomYccd: Boolean(override)
          });
        }
      });
    });
    return list;
  },

  getRecommendedLessonIds(subjectId, grade, examTypeId, track = "a") {
    const lessons = this.getLessonsForGrade(subjectId, grade, track);
    let picked = [];
    if (examTypeId === "GHK1") picked = lessons.filter((l) => l.hk === 1 && l.examWindow === "GHK1");
    else if (examTypeId === "CHK1") picked = lessons.filter((l) => l.hk === 1);
    else if (examTypeId === "GHK2") picked = lessons.filter((l) => l.hk === 2 && l.examWindow === "GHK2");
    else if (examTypeId === "CHK2") picked = lessons.filter((l) => l.hk === 2);

    if (!picked.length) {
      const targetHk = (examTypeId === "GHK1" || examTypeId === "CHK1") ? 1 : 2;
      picked = lessons.filter((l) => l.hk === targetHk);
    }
    if (!picked.length) picked = lessons;
    return picked.map((l) => l.id);
  },

  createEmptyCell() {
    return {
      mcq:   { biet: 0, hieu: 0, vandung: 0 },
      tf:    { biet: 0, hieu: 0, vandung: 0 },
      fill:  { biet: 0, hieu: 0, vandung: 0 },
      short: { biet: 0, hieu: 0, vandung: 0 },
      essay: { biet: 0, hieu: 0, vandung: 0 }
    };
  },

  /**
   * Tính mục tiêu số câu & trọng số chính xác từ (% TN, % TL, các dạng TNKQ đang chọn, hệ số điểm)
   */
  computePlan(tnPct, enabledTnTypes = ["mcq", "tf", "fill", "short"], pointUnit = 0.25) {
    const unit = Number(pointUnit) || 0.25;
    const tnPts = this.round2(Math.max(0, Math.min(100, Number(tnPct) || 0)) / 10);
    const tlPts = this.round2(10 - tnPts);

    const activeTn = enabledTnTypes.filter((t) => ["mcq", "tf", "fill", "short"].includes(t));
    if (tnPts > 0 && !activeTn.length) activeTn.push("mcq");

    const weights = {
      mcq: unit,
      tf: this.round2(unit * 4), // 0.25 * 4 = 1.0đ; 0.5 * 4 = 2.0đ (nếu 0.2 → 0.8đ)
      fill: unit,
      short: this.round2(unit * 2), // 0.25 * 2 = 0.5đ
      essay: 1.5
    };
    if (weights.tf > 1.0) weights.tf = 1.0;

    const targets = {
      mcq:   { biet: 0, hieu: 0, vandung: 0 },
      tf:    { biet: 0, hieu: 0, vandung: 0 },
      fill:  { biet: 0, hieu: 0, vandung: 0 },
      short: { biet: 0, hieu: 0, vandung: 0 },
      essay: { biet: 0, hieu: 0, vandung: 0 }
    };

    // 1. Phân bổ phần Tự luận (TL)
    if (tlPts > 0) {
      let essayCount = 2;
      if (tlPts >= 9) essayCount = 5;
      else if (tlPts >= 5) essayCount = 4;
      else if (tlPts >= 2) essayCount = 2;
      else essayCount = 1;
      weights.essay = this.round2(tlPts / essayCount);

      if (tlPts >= 9) {
        targets.essay = { biet: 2, hieu: 1, vandung: 2 };
      } else if (tlPts >= 5) {
        targets.essay = { biet: 1, hieu: 1, vandung: essayCount - 2 };
      } else {
        targets.essay = { biet: 0, hieu: 0, vandung: essayCount };
      }
    }

    // 2. Phân bổ phần Trắc nghiệm (TN) theo đúng các dạng đang tích chọn
    if (tnPts > 0) {
      let rem = tnPts;
      const counts = { mcq: 0, tf: 0, fill: 0, short: 0 };

      // Ưu tiên phân bổ các dạng phụ trước để dạng chính (mcq) cân tròn đến từng 0.25đ
      const hasMcq = activeTn.includes("mcq");
      const hasTf = activeTn.includes("tf");
      const hasFill = activeTn.includes("fill");
      const hasShort = activeTn.includes("short");

      if (hasTf && activeTn.length > 1 && rem >= weights.tf * 2) {
        counts.tf = tnPts >= 6 ? 2 : 1;
        rem = this.round2(rem - counts.tf * weights.tf);
      } else if (hasTf && activeTn.length === 1) {
        counts.tf = Math.max(1, Math.round(rem / weights.tf));
        weights.tf = this.round2(rem / counts.tf);
        rem = 0;
      }

      if (hasShort && rem >= weights.short) {
        if (!hasMcq && !hasFill) {
          counts.short = Math.max(1, Math.round(rem / weights.short));
          weights.short = this.round2(rem / counts.short);
          rem = 0;
        } else {
          const desiredShortPts = hasFill ? Math.min(1.0, rem * 0.25) : Math.min(2.0, rem * 0.4);
          counts.short = Math.max(1, Math.floor(desiredShortPts / weights.short));
          if (counts.short * weights.short > rem) counts.short = Math.floor(rem / weights.short);
          rem = this.round2(rem - counts.short * weights.short);
        }
      }

      if (hasFill && rem >= weights.fill) {
        if (!hasMcq) {
          counts.fill = Math.max(1, Math.round(rem / weights.fill));
          weights.fill = this.round2(rem / counts.fill);
          rem = 0;
        } else {
          const desiredFillPts = Math.min(1.0, rem * 0.28);
          counts.fill = Math.max(2, Math.round(desiredFillPts / weights.fill));
          if (counts.fill * weights.fill > rem - weights.mcq * 2) {
            counts.fill = Math.max(1, Math.floor((rem * 0.25) / weights.fill));
          }
          rem = this.round2(rem - counts.fill * weights.fill);
        }
      }

      if (hasMcq && rem > 0) {
        counts.mcq = Math.max(1, Math.round(rem / weights.mcq));
        const actualMcqPts = this.round2(counts.mcq * weights.mcq);
        if (Math.abs(actualMcqPts - rem) > 0.01) {
          weights.mcq = this.round2(rem / counts.mcq);
        }
        rem = 0;
      }

      // Chia tỉ lệ Nhận biết (~57% TN) & Thông hiểu (~43% TN) sao cho toàn bài tiệm cận 40% NB – 30% TH – 30% VD
      const splitLevel = (n, bietShare = 0.6) => {
        if (n <= 0) return { biet: 0, hieu: 0, vandung: 0 };
        if (n === 1) return { biet: 1, hieu: 0, vandung: 0 };
        const b = Math.max(1, Math.round(n * bietShare));
        const h = Math.max(0, n - b);
        return { biet: b, hieu: h, vandung: 0 };
      };

      targets.mcq = splitLevel(counts.mcq, 0.66);
      targets.tf = splitLevel(counts.tf, 0.5);
      targets.fill = splitLevel(counts.fill, 0.5);
      targets.short = splitLevel(counts.short, 0.5);

      // Nếu TL < 2.5đ (vd: Tiếng Anh 80/20), chuyển 1 phần câu TN sang Vận dụng để đủ ~30% VD
      if (tlPts < 2.5 && counts.mcq >= 4) {
        const vdNeed = Math.min(4, Math.floor((3.0 - tlPts) / weights.mcq));
        if (vdNeed > 0 && targets.mcq.biet + targets.mcq.hieu > vdNeed) {
          const takeH = Math.min(vdNeed, Math.floor(targets.mcq.hieu / 2));
          const takeB = Math.min(vdNeed - takeH, Math.max(0, targets.mcq.biet - 2));
          targets.mcq.hieu -= takeH;
          targets.mcq.biet -= takeB;
          targets.mcq.vandung += (takeH + takeB);
        }
      }
    }

    return { weights, targets };
  },

  autoDistributeMatrix(selectedLessons, options, questionBank) {
    // Tương thích ngược nếu options là string presetId
    let tnPct = 70;
    let enabledTnTypes = ["mcq", "tf", "fill", "short"];
    let pointUnit = 0.25;
    if (typeof options === "string") {
      const p = window.EduExam.PRESETS[options] || window.EduExam.PRESETS.cv7991_standard;
      tnPct = p.tnPct != null ? p.tnPct : 70;
    } else if (options && typeof options === "object") {
      tnPct = options.tnPct != null ? options.tnPct : 70;
      enabledTnTypes = Array.isArray(options.enabledTnTypes) ? options.enabledTnTypes : ["mcq", "tf", "fill", "short"];
      pointUnit = options.pointUnit || 0.25;
    }

    const { weights, targets } = this.computePlan(tnPct, enabledTnTypes, pointUnit);
    const rows = {};
    if (!selectedLessons.length) return { rows, weights };

    selectedLessons.forEach((l) => { rows[l.id] = this.createEmptyCell(); });

    const totalPeriods = selectedLessons.reduce((acc, l) => acc + Math.max(1, l.periods), 0);
    const types = ["mcq", "tf", "fill", "short", "essay"];
    const levels = ["biet", "hieu", "vandung"];

    types.forEach((type) => {
      levels.forEach((level) => {
        let remaining = targets[type][level] || 0;
        if (remaining <= 0) return;

        const scored = selectedLessons.map((lesson, idx) => {
          const exactAvail = questionBank.filter((q) => q.lessonId === lesson.id && q.type === type && q.level === level).length;
          const typeAvail = questionBank.filter((q) => q.lessonId === lesson.id && q.type === type).length;
          const quota = (lesson.periods / totalPeriods) * remaining;
          return { lesson, idx, exactAvail, typeAvail, quota, assigned: 0 };
        });

        scored.forEach((item) => {
          const floorVal = Math.floor(item.quota);
          item.assigned = floorVal;
          remaining -= floorVal;
        });

        while (remaining > 0) {
          scored.sort((a, b) => {
            const aHasMore = a.exactAvail > a.assigned ? 1 : 0;
            const bHasMore = b.exactAvail > b.assigned ? 1 : 0;
            if (bHasMore !== aHasMore) return bHasMore - aHasMore;

            const aTypeBonus = a.typeAvail > a.assigned ? 1 : 0;
            const bTypeBonus = b.typeAvail > b.assigned ? 1 : 0;
            if (bTypeBonus !== aTypeBonus) return bTypeBonus - aTypeBonus;

            const aFrac = a.quota - a.assigned;
            const bFrac = b.quota - b.assigned;
            if (Math.abs(bFrac - aFrac) > 0.001) return bFrac - aFrac;

            return b.lesson.periods - a.lesson.periods || a.idx - b.idx;
          });
          scored[0].assigned += 1;
          remaining -= 1;
        }

        scored.forEach((item) => { rows[item.lesson.id][type][level] = item.assigned; });
      });
    });

    return { rows, weights };
  },

  summarizeMatrix(selectedLessons, matrixRows, weights, targetRatio = { biet: 40, hieu: 30, vandung: 30 }, levelLabels = window.EduExam.LEVEL_LABEL_SETS.daklak) {
    const types = ["mcq", "tf", "fill", "short", "essay"];
    const levels = ["biet", "hieu", "vandung"];

    const byType = {
      mcq:   { count: 0, points: 0, biet: 0, hieu: 0, vandung: 0 },
      tf:    { count: 0, points: 0, biet: 0, hieu: 0, vandung: 0 },
      fill:  { count: 0, points: 0, biet: 0, hieu: 0, vandung: 0 },
      short: { count: 0, points: 0, biet: 0, hieu: 0, vandung: 0 },
      essay: { count: 0, points: 0, biet: 0, hieu: 0, vandung: 0 }
    };
    const byLevel = {
      biet:    { count: 0, points: 0, pct: 0 },
      hieu:    { count: 0, points: 0, pct: 0 },
      vandung: { count: 0, points: 0, pct: 0 }
    };
    const rowStats = {};

    selectedLessons.forEach((lesson) => {
      const cell = matrixRows[lesson.id] || this.createEmptyCell();
      let rowCount = 0;
      let rowPoints = 0;
      const rowLevel = { biet: 0, hieu: 0, vandung: 0 };

      types.forEach((t) => {
        const w = Number(weights[t]) || 0;
        levels.forEach((lv) => {
          const c = Math.max(0, Number(cell[t]?.[lv]) || 0);
          const pts = c * w;
          byType[t].count += c;
          byType[t].points += pts;
          byType[t][lv] += c;

          byLevel[lv].count += c;
          byLevel[lv].points += pts;

          rowCount += c;
          rowPoints += pts;
          rowLevel[lv] += c;
        });
      });

      rowStats[lesson.id] = { count: rowCount, points: this.round2(rowPoints), pct: 0, levels: rowLevel };
    });

    const totalPoints = this.round2(byLevel.biet.points + byLevel.hieu.points + byLevel.vandung.points);
    const totalQuestions = byLevel.biet.count + byLevel.hieu.count + byLevel.vandung.count;
    const tnkqPoints = this.round2(byType.mcq.points + byType.tf.points + byType.fill.points + byType.short.points);
    const essayPoints = this.round2(byType.essay.points);

    levels.forEach((lv) => {
      byLevel[lv].points = this.round2(byLevel[lv].points);
      byLevel[lv].pct = totalPoints > 0 ? this.round1((byLevel[lv].points / totalPoints) * 100) : 0;
    });
    types.forEach((t) => { byType[t].points = this.round2(byType[t].points); });
    Object.keys(rowStats).forEach((id) => {
      rowStats[id].pct = totalPoints > 0 ? this.round1((rowStats[id].points / totalPoints) * 100) : 0;
    });

    const warnings = [];
    if (Math.abs(totalPoints - 10) > 0.02) {
      warnings.push({ severity: "error", message: `Tổng điểm toàn bài hiện là ${this.fmtNum(totalPoints)}đ (chuẩn bắt buộc: 10,0 điểm).` });
    }
    if (totalQuestions === 0) {
      warnings.push({ severity: "error", message: "Chưa có câu hỏi nào trong Ma trận." });
    }

    return {
      byType, byLevel, rowStats, totalPoints, totalQuestions, tnkqPoints, essayPoints,
      tnkqPct: totalPoints > 0 ? this.round1((tnkqPoints / totalPoints) * 100) : 0,
      essayPct: totalPoints > 0 ? this.round1((essayPoints / totalPoints) * 100) : 0,
      isValid: Math.abs(totalPoints - 10) <= 0.02 && totalQuestions > 0,
      warnings
    };
  },

  generateDraftQuestionFromYCCD(lesson, type, level, idx, weight) {
    const yccdList = lesson.yccd[level] && lesson.yccd[level].length
      ? lesson.yccd[level]
      : (lesson.yccd.hieu || lesson.yccd.biet || ["Vận dụng kiến thức bài học."]);
    const yccdText = yccdList[idx % yccdList.length];
    const subjTag = lesson.subDiscipline ? `[${lesson.subDiscipline}] ` : "";
    const baseId = `DRAFT-${lesson.id}-${type.toUpperCase()}-${level.toUpperCase()}-${idx + 1}`;
    const gradeNum = Number((lesson.id.match(/(\d+)/) || [])[1] || 6);

    if (type === "mcq") {
      return {
        id: baseId, subjectId: lesson.subjectId || "tinhoc", grade: gradeNum, lessonId: lesson.id,
        yccdCode: lesson.yccdCode, type: "mcq", level, status: "draft_generated", isGenerated: true,
        content: `${subjTag}[Gợi ý từ YCCĐ ${lesson.yccdCode} – ${lesson.code}: ${lesson.title}] Dựa trên yêu cầu "${yccdText}", nhận định nào sau đây là ĐÚNG?`,
        options: [
          `Phương án đúng bám sát nội dung ${lesson.title} (bấm '✨ AI sinh câu' hoặc tự biên tập).`,
          "Phương án nhiễu 1 (khái niệm chưa chính xác hoặc đảo ngược).",
          "Phương án nhiễu 2 (nhầm lẫn với kiến thức chủ đề khác).",
          "Phương án nhiễu 3 (thiếu điều kiện theo SGK Kết nối tri thức)."
        ],
        answer: 0,
        explanation: `Bám sát YCCĐ ${lesson.yccdCode}: ${yccdText}`
      };
    }

    if (type === "tf") {
      return {
        id: baseId, subjectId: lesson.subjectId || "tinhoc", grade: gradeNum, lessonId: lesson.id,
        yccdCode: lesson.yccdCode, type: "tf", level, status: "draft_generated", isGenerated: true,
        content: `${subjTag}[Gợi ý từ YCCĐ ${lesson.yccdCode} – ${lesson.code}: ${lesson.title}] Xét tình huống thực tiễn liên quan đến "${lesson.title}" theo yêu cầu "${yccdText}":`,
        statements: [
          { text: `Ý a (Nhận biết): Khái niệm cốt lõi của ${lesson.title} được áp dụng đúng chuẩn SGK KNTT.`, correct: true },
          { text: `Ý b (Thông hiểu): Nhận định gây nhiễu sai bản chất kiến thức trong ${lesson.title}.`, correct: false },
          { text: `Ý c (Thông hiểu): Phân tích đúng ý nghĩa hoặc điều kiện áp dụng trong ${lesson.title}.`, correct: true },
          { text: `Ý d (Vận dụng): Kết luận hợp lí khi giải quyết vấn đề thực tiễn liên quan.`, correct: true }
        ],
        explanation: `Câu Đúng–Sai 4 ý bám sát YCCĐ ${lesson.yccdCode}.`
      };
    }

    if (type === "fill") {
      return {
        id: baseId, subjectId: lesson.subjectId || "tinhoc", grade: gradeNum, lessonId: lesson.id,
        yccdCode: lesson.yccdCode, type: "fill", level, status: "draft_generated", isGenerated: true,
        content: `${subjTag}[Điền khuyết · ${lesson.yccdCode}] Điền cụm từ thích hợp vào chỗ trống theo yêu cầu "${yccdText}": Trong ${lesson.title}, khái niệm cốt lõi là ..........`,
        answerText: "Từ cần điền (GV/AI cập nhật)",
        unit: "",
        explanation: `Bám sát YCCĐ ${lesson.yccdCode}.`
      };
    }

    if (type === "short") {
      return {
        id: baseId, subjectId: lesson.subjectId || "tinhoc", grade: gradeNum, lessonId: lesson.id,
        yccdCode: lesson.yccdCode, type: "short", level, status: "draft_generated", isGenerated: true,
        content: `${subjTag}[Trả lời ngắn · ${lesson.yccdCode}] Xác định giá trị/thuật ngữ ngắn gọn cho yêu cầu: "${yccdText}"`,
        answerText: "Đáp án ngắn (GV/AI cập nhật)",
        unit: "",
        explanation: `Bám sát YCCĐ ${lesson.yccdCode}.`
      };
    }

    return {
      id: baseId, subjectId: lesson.subjectId || "tinhoc", grade: gradeNum, lessonId: lesson.id,
      yccdCode: lesson.yccdCode, type: "essay", level, status: "draft_generated", isGenerated: true,
      content: `${subjTag}[Tự luận · ${lesson.yccdCode} – ${lesson.code}: ${lesson.title}] Em hãy trình bày giải pháp giải quyết nhiệm vụ thực tiễn sau (bám sát YCCĐ: "${yccdText}").`,
      rubric: `- Trình bày đúng kiến thức/lí lẽ nền tảng (${this.fmtNum(weight * 0.4)}đ).\n- Vận dụng giải quyết đầy đủ yêu cầu thực tiễn (${this.fmtNum(weight * 0.6)}đ).`,
      suggestedScore: weight
    };
  },

  assembleExam(selectedLessons, matrixRows, weights, questionBank, existingSelections = {}) {
    const types = ["mcq", "tf", "fill", "short", "essay"];
    const levels = ["biet", "hieu", "vandung"];
    const usedIds = new Set();
    const sections = { mcq: [], tf: [], fill: [], short: [], essay: [] };

    types.forEach((type) => {
      selectedLessons.forEach((lesson) => {
        const cell = matrixRows[lesson.id] || this.createEmptyCell();
        levels.forEach((level) => {
          const needed = Math.max(0, Number(cell[type]?.[level]) || 0);
          for (let i = 0; i < needed; i++) {
            const slotKey = `${lesson.id}__${type}__${level}__${i}`;
            let chosen = null;

            if (existingSelections[slotKey]) {
              const manual = existingSelections[slotKey];
              if (!usedIds.has(manual.id)) chosen = manual;
            }
            if (!chosen) {
              chosen = questionBank.find((q) => q.lessonId === lesson.id && q.type === type && q.level === level && !usedIds.has(q.id));
            }
            if (!chosen) {
              const relaxed = questionBank.find((q) => q.lessonId === lesson.id && q.type === type && !usedIds.has(q.id));
              if (relaxed) chosen = { ...relaxed, levelMismatch: true, matrixLevel: level };
            }
            if (!chosen) {
              chosen = this.generateDraftQuestionFromYCCD(lesson, type, level, i, Number(weights[type]) || 0);
            }

            usedIds.add(chosen.id);
            sections[type].push({
              slotKey,
              lessonId: lesson.id,
              lessonCode: lesson.code,
              lessonTitle: lesson.title,
              yccdCode: lesson.yccdCode,
              competency: lesson.competency || "",
              subDiscipline: lesson.subDiscipline || "",
              matrixLevel: level,
              points: Number(weights[type]) || 0,
              question: chosen
            });
          }
        });
      });
    });

    return sections;
  },

  generateVariants(baseSections, count = 2, startCode = 101) {
    const variants = [];
    for (let v = 0; v < count; v++) {
      const code = String(startCode + v);
      const seed = (v + 1) * 9301 + 49297;
      const rng = this.createRng(seed);

      const shuffleArr = (arr) => {
        const copy = (arr || []).slice();
        if (v === 0) return copy;
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      };

      const mcq = shuffleArr(baseSections.mcq).map((item) => {
        const q = item.question;
        const indexed = q.options.map((opt, idx) => ({ opt, isCorrect: idx === q.answer }));
        const mixed = v === 0 ? indexed : shuffleArr(indexed);
        const newAns = mixed.findIndex((x) => x.isCorrect);
        return { ...item, question: { ...q, options: mixed.map((x) => x.opt), answer: newAns } };
      });

      const tf = shuffleArr(baseSections.tf).map((item) => {
        const q = item.question;
        const mixedSt = v === 0 ? q.statements.slice() : shuffleArr(q.statements);
        return { ...item, question: { ...q, statements: mixedSt } };
      });

      const fill = shuffleArr(baseSections.fill);
      const short = shuffleArr(baseSections.short);
      const essay = (baseSections.essay || []).slice();

      variants.push({ code, isOriginal: v === 0, sections: { mcq, tf, fill, short, essay } });
    }
    return variants;
  },

  createRng(seed) {
    let s = seed % 233280;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  },

  round1(n) { return Math.round(n * 10) / 10; },
  round2(n) { return Math.round(n * 100) / 100; },
  fmtNum(n) { return Number(n).toLocaleString("vi-VN", { minimumFractionDigits: 0, maximumFractionDigits: 2 }); }
};
