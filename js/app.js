(function () {
  const {
    SUBJECTS, DEFAULT_QUESTIONS, EXTRA_SUBJECT_QUESTIONS, FILL_QUESTIONS,
    TN_FORMAT_META, POINT_UNITS, PRESETS, EXAM_TYPES, TYPE_LABELS,
    MatrixEngine, WordExporter, AIGenerator, AIImportTools
  } = window.EduExam;

  const STORAGE_KEY = "eduexam_thcs_gdpt2018_daklak_v7";

  const DEFAULT_SCHOOL = {
    authority: "SỞ GIÁO DỤC VÀ ĐÀO TẠO ĐẮK LẮK",
    schoolName: "TRƯỜNG PTDT BÁN TRÚ THCS NGUYỄN KHUYẾN, XÃ CƯ PRAO",
    department: "Tổ Toán – Tin – KHTN – GDTC – CN",
    academicYear: "2026 – 2027",
    teacherName: "Nguyễn Minh Anh",
    deptHeadName: "Trần Quốc Hùng",
    principalName: "Lê Thị Thu Hà",
    tfScoringMode: "progressive",
    levelLabelMode: "daklak"
  };

  const STATUS_META = {
    draft: { label: "Bản nháp", badge: "badge-slate" },
    pending_ttcm: { label: "Chờ TTCM duyệt", badge: "badge-amber" },
    pending_bgh: { label: "Chờ BGH phê duyệt", badge: "badge-violet" },
    approved: { label: "Đã ban hành", badge: "badge-green" },
    revision: { label: "Yêu cầu chỉnh sửa", badge: "badge-red" }
  };

  const ROLE_HINTS = {
    teacher: "Soạn ma trận, biên tập đề, dùng AI sinh câu hỏi & gửi Tổ trưởng duyệt.",
    ttcm: "Thẩm định Ma trận – Đặc tả – YCCĐ Sở Đắk Lắk, duyệt câu hỏi & chuyển BGH.",
    bgh: "Phê duyệt cuối, niêm phong & ban hành chính thức bộ hồ sơ đề kiểm tra."
  };

  const SUBJECT_LIST = Object.values(SUBJECTS);

  function buildInitialBank() {
    const tin = DEFAULT_QUESTIONS.map((q) => ({ subjectId: "tinhoc", ...q }));
    const extra = (EXTRA_SUBJECT_QUESTIONS || []).map((q) => ({ ...q }));
    const fill = (FILL_QUESTIONS || []).map((q) => ({ ...q }));
    return [...tin, ...extra, ...fill];
  }

  let state = loadState();

  function lvLabels() { return MatrixEngine.getLevelLabels(state.school); }
  function activeSubject() { return SUBJECTS[state.activeSubjectId] || SUBJECTS.tinhoc; }

  function createDraftExam(subjectId = "tinhoc", grade = 6, examTypeId = "GHK1", presetId = null, track = "a", customPeriods = {}, customYccd = {}, bank = buildInitialBank()) {
    const subj = SUBJECTS[subjectId] || SUBJECTS.tinhoc;
    const chosenPresetId = presetId || subj.defaultPreset || "cv7991_standard";
    const examType = EXAM_TYPES[examTypeId] || EXAM_TYPES.GHK1;
    const preset = PRESETS[chosenPresetId] || PRESETS.cv7991_standard;
    const tnPct = preset.tnPct != null ? preset.tnPct : 70;
    const tlPct = 100 - tnPct;
    const enabledTnTypes = tnPct === 0 ? [] : ["mcq", "tf", "fill", "short"];
    const pointUnit = 0.25;

    const allLessons = MatrixEngine.getLessonsForGrade(subj.id, grade, track, customPeriods, customYccd);
    const recIds = MatrixEngine.getRecommendedLessonIds(subj.id, grade, examTypeId, track);
    const selectedLessonIds = recIds.length ? recIds : allLessons.map((l) => l.id);
    const selectedLessons = allLessons.filter((l) => selectedLessonIds.includes(l.id));
    const subjectBank = bank.filter((q) => (q.subjectId || "tinhoc") === subj.id);

    const { rows, weights } = MatrixEngine.autoDistributeMatrix(
      selectedLessons,
      { tnPct, enabledTnTypes, pointUnit },
      subjectBank
    );
    const assembled = MatrixEngine.assembleExam(selectedLessons, rows, weights, subjectBank);

    return {
      id: "EX-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      subjectId: subj.id,
      title: `${examType.fullLabel} – ${subj.name} ${grade} (KNTT)`,
      grade,
      track,
      examTypeId,
      examTypeLabel: examType.fullLabel,
      duration: subj.id === "nguvan" || subj.id === "toan" ? 90 : (examType.duration || 45),
      presetId: chosenPresetId,
      tnPct,
      tlPct,
      enabledTnTypes,
      pointUnit,
      weights,
      selectedLessonIds,
      matrixRows: rows,
      manualSelections: {},
      assembled,
      variantCount: subj.id === "nguvan" ? 1 : 2,
      startCode: grade * 100 + 1,
      activeVariantIndex: 0,
      status: "draft",
      createdBy: DEFAULT_SCHOOL.teacherName,
      updatedAt: new Date().toLocaleString("vi-VN"),
      history: [
        { time: new Date().toLocaleString("vi-VN"), actor: "Hệ thống", action: `Khởi tạo hồ sơ đề môn ${subj.name} chuẩn CT 2018 & Sở GD&ĐT Đắk Lắk` }
      ]
    };
  }

  function createInitialState() {
    const bank = buildInitialBank();

    const exTin6 = createDraftExam("tinhoc", 6, "GHK1", "cv7991_standard", "a", {}, {}, bank);
    exTin6.id = "EX-SAMPLE-TIN6";
    exTin6.status = "pending_ttcm";
    exTin6.history.push({ time: "27/12/2026 09:15", actor: "GV Nguyễn Minh Anh", action: "Gửi duyệt Tổ trưởng chuyên môn" });

    const exToan8 = createDraftExam("toan", 8, "CHK1", "cv7991_standard", "a", {}, {}, bank);
    exToan8.id = "EX-SAMPLE-TOAN8";
    exToan8.status = "approved";
    exToan8.history.push({ time: "26/12/2026 15:10", actor: "BGH Lê Thị Thu Hà", action: "Phê duyệt & ban hành chính thức" });

    const exVan9 = createDraftExam("nguvan", 9, "CHK1", "nguvan_cv3175", "a", {}, {}, bank);
    exVan9.id = "EX-SAMPLE-NV9";
    exVan9.status = "pending_bgh";
    exVan9.history.push({ time: "27/12/2026 14:30", actor: "TTCM Trần Quốc Hùng", action: "Đã thẩm định ngữ liệu ngoài SGK chuẩn CV 3175 → Chuyển BGH" });

    const exSD9 = createDraftExam("sudia", 9, "CHK2", "sudia_cv1853", "a", {}, {}, bank);
    exSD9.id = "EX-SAMPLE-SD9";
    exSD9.status = "approved";
    exSD9.history.push({ time: "25/12/2026 16:40", actor: "BGH Lê Thị Thu Hà", action: "Phê duyệt chuẩn CV 1853/SGDĐT Đắk Lắk (50% Sử – 50% Địa)" });

    const activeExam = createDraftExam("tinhoc", 6, "GHK1", "cv7991_standard", "a", {}, {}, bank);

    return {
      view: "studio", // Mở trực tiếp Xưởng ra đề mới để trải nghiệm ngay giao diện 4 hình mẫu!
      role: "teacher",
      activeSubjectId: "tinhoc",
      school: { ...DEFAULT_SCHOOL },
      aiConfig: { ...AIGenerator.DEFAULT_CONFIG },
      customPeriods: {},
      customYccd: {},
      questionBank: bank,
      savedExams: [exTin6, exVan9, exToan8, exSD9],
      activeExam,
      studioTab: "matrix",      // 'matrix' | 'spec' | 'questions' | 'preview'
      previewDoc: "matrix",     // 'matrix' | 'spec' | 'paper' | 'answer'
      panelCollapsed: false,
      openPopover: null,        // null | 'dist' | 'tntypes'
      customPctOpen: false,
      customTnDraft: 65,
      expandedTopics: { "G6-CD1": true },
      expandedLessons: { "TIN6-B1": true },
      currGrade: 6,
      currTrack: "a",
      currSearch: "",
      bankFilter: { subject: "all", grade: "all", type: "all", level: "all", search: "" },
      dashExamFilter: "all",
      workflowTab: "queue"
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const base = createInitialState();
      if (!raw) {
        // Di chuyển thông tin trường từ bản cũ sang v7 và XÓA SẠCH mọi API key cũ để người dùng tự nhập key riêng
        const oldRaw = localStorage.getItem("eduexam_thcs_gdpt2018_daklak_v6")
          || localStorage.getItem("eduexam_thcs_gdpt2018_daklak_v5")
          || localStorage.getItem("eduexam_thcs_gdpt2018_daklak_v4");
        if (oldRaw) {
          const oldParsed = JSON.parse(oldRaw);
          if (oldParsed.school) {
            const migratedSchool = { ...base.school, ...oldParsed.school };
            if (!migratedSchool.schoolName || /PHAN CHU TRINH|CHU VĂN AN/i.test(migratedSchool.schoolName)) {
              migratedSchool.schoolName = DEFAULT_SCHOOL.schoolName;
            }
            if (!migratedSchool.department || /Hội đồng Chuyên môn THCS/i.test(migratedSchool.department)) {
              migratedSchool.department = DEFAULT_SCHOOL.department;
            }
            base.school = migratedSchool;
          }
          if (oldParsed.customPeriods) base.customPeriods = oldParsed.customPeriods;
          if (oldParsed.customYccd) base.customYccd = oldParsed.customYccd;
        }
        // Đảm bảo apiKey luôn rỗng và xoá hẳn các bản lưu trữ cũ trên trình duyệt
        base.aiConfig.apiKey = "";
        ["eduexam_thcs_gdpt2018_daklak_v4", "eduexam_thcs_gdpt2018_daklak_v5", "eduexam_thcs_gdpt2018_daklak_v6", "gemini_api_key"].forEach((k) => {
          try { localStorage.removeItem(k); } catch {}
        });
        return base;
      }
      const parsed = JSON.parse(raw);
      const mergedSchool = { ...base.school, ...(parsed.school || {}) };
      if (!mergedSchool.schoolName || /PHAN CHU TRINH|CHU VĂN AN/i.test(mergedSchool.schoolName)) {
        mergedSchool.schoolName = DEFAULT_SCHOOL.schoolName;
      }
      return {
        ...base,
        ...parsed,
        openPopover: null,
        school: mergedSchool,
        aiConfig: { ...base.aiConfig, ...(parsed.aiConfig || {}) },
        customYccd: parsed.customYccd || {},
        bankFilter: { ...base.bankFilter, ...(parsed.bankFilter || {}) }
      };
    } catch {
      return createInitialState();
    }
  }

  function saveState() {
    try {
      const copy = { ...state, openPopover: null };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    } catch (err) {
      console.warn("Không thể lưu localStorage:", err);
    }
    updateSidebarBadges();
  }

  function esc(s) { return WordExporter.esc(s); }

  function showToast(msg, type = "info") {
    const c = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function openModal(title, bodyHtml, footerHtml) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = bodyHtml;
    document.getElementById("modalFooter").innerHTML = footerHtml;
    document.getElementById("modalBackdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
    const dlg = document.getElementById("modalDialog");
    if (dlg) {
      dlg.style.maxWidth = "";
      dlg.classList.remove("api-key-modal");
    }
  }

  function getActiveSelectedLessons(exam = state.activeExam) {
    const all = MatrixEngine.getLessonsForGrade(exam.subjectId || "tinhoc", exam.grade, exam.track, state.customPeriods, state.customYccd);
    return all.filter((l) => exam.selectedLessonIds.includes(l.id));
  }

  function getExamSummary(exam = state.activeExam) {
    const lessons = getActiveSelectedLessons(exam);
    const preset = PRESETS[exam.presetId] || PRESETS.cv7991_standard;
    return MatrixEngine.summarizeMatrix(lessons, exam.matrixRows, exam.weights, preset.targetRatio, lvLabels());
  }

  function syncActiveExamAssembled() {
    const exam = state.activeExam;
    const lessons = getActiveSelectedLessons(exam);
    const subjectBank = state.questionBank.filter((q) => (q.subjectId || "tinhoc") === (exam.subjectId || "tinhoc"));
    exam.assembled = MatrixEngine.assembleExam(lessons, exam.matrixRows, exam.weights, subjectBank, exam.manualSelections || {});
    exam.updatedAt = new Date().toLocaleString("vi-VN");
  }

  function reDistributeActiveExam() {
    const ex = state.activeExam;
    const lessons = getActiveSelectedLessons(ex);
    const subjectBank = state.questionBank.filter((q) => (q.subjectId || "tinhoc") === (ex.subjectId || "tinhoc"));
    const { rows, weights } = MatrixEngine.autoDistributeMatrix(
      lessons,
      { tnPct: ex.tnPct, enabledTnTypes: ex.enabledTnTypes, pointUnit: ex.pointUnit },
      subjectBank
    );
    ex.matrixRows = rows;
    ex.weights = weights;
    ex.manualSelections = {};
    syncActiveExamAssembled();
  }

  function persistActiveExamToList(silent = false) {
    const exam = state.activeExam;
    exam.updatedAt = new Date().toLocaleString("vi-VN");
    const idx = state.savedExams.findIndex((x) => x.id === exam.id);
    const clone = JSON.parse(JSON.stringify(exam));
    if (idx >= 0) state.savedExams[idx] = clone;
    else state.savedExams.unshift(clone);
    saveState();
    if (!silent) showToast("Đã lưu hồ sơ đề kiểm tra vào kho nhà trường.", "success");
  }

  function switchActiveSubject(newSubjId) {
    if (!SUBJECTS[newSubjId]) return;
    state.activeSubjectId = newSubjId;
    state.currTrack = "a";
    const grade = state.activeExam.grade || 6;
    state.activeExam = createDraftExam(newSubjId, grade, state.activeExam.examTypeId || "GHK1", null, "a", state.customPeriods, state.customYccd, state.questionBank);
    expandFirstTopicOfActive();
    saveState();
    const s = SUBJECTS[newSubjId];
    showToast(`Đã chuyển sang môn ${s.icon} ${s.name} (CT GDPT 2018 – KNTT).`, "info");
    render();
  }

  function expandFirstTopicOfActive() {
    const ex = state.activeExam;
    const subj = SUBJECTS[ex.subjectId || "tinhoc"];
    const g = subj && subj.grades && subj.grades[ex.grade];
    if (g && g.topics.length) {
      state.expandedTopics = { [g.topics[0].id]: true };
      const firstLesson = g.topics[0].lessons[0];
      state.expandedLessons = firstLesson ? { [firstLesson.id]: true } : {};
    }
  }

  function populateSubjectSelect() {
    const sel = document.getElementById("subjectSelect");
    if (!sel) return;
    if (!sel.options.length) {
      sel.innerHTML = SUBJECT_LIST.map((s) => `<option value="${s.id}">${s.icon} ${esc(s.name)}</option>`).join("");
    }
    sel.value = state.activeSubjectId;
    const subj = activeSubject();
    const hint = document.getElementById("subjectHint");
    if (hint) hint.textContent = subj.legalNote;
  }

  function updateSidebarBadges() {
    populateSubjectSelect();
    document.getElementById("sbSchoolName").textContent = state.school.schoolName;
    document.getElementById("sbSchoolMeta").textContent = `${state.school.department} · NH ${state.school.academicYear}`;
    document.getElementById("navBankCount").textContent = state.questionBank.length;

    const pendingCount = state.savedExams.filter((e) => e.status === "pending_ttcm" || e.status === "pending_bgh").length;
    const badge = document.getElementById("navPendingCount");
    badge.textContent = pendingCount;
    badge.style.display = pendingCount > 0 ? "inline-flex" : "none";

    document.getElementById("roleSelect").value = state.role;
    document.getElementById("roleHint").textContent = ROLE_HINTS[state.role] || "";

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
  }

  function render() {
    updateSidebarBadges();
    const subj = activeSubject();
    const headers = {
      dashboard: [
        `Quản lý Đề kiểm tra Trường THCS – Chương trình GDPT 2018 (8 môn KNTT)`,
        `Đang chọn: ${subj.icon} ${subj.name} · ${subj.legalNote}`
      ],
      studio: [
        `Xưởng Ma trận, Bản đặc tả & Ra đề – ${subj.name} Lớp ${state.activeExam.grade}`,
        `${subj.textbook} · ${subj.legalNote}`
      ],
      curriculum: [
        `CT GDPT 2018 & Hiệu chỉnh YCCĐ Sở Đắk Lắk – Môn ${subj.name}`,
        `Tra cứu & chỉnh sửa câu chữ YCCĐ (Lớp 6–9) theo hướng dẫn Sở/Phòng GD&ĐT Đắk Lắk`
      ],
      bank: [
        `Ngân hàng Câu hỏi Toàn trường (8 môn GDPT 2018) & Trợ lý AI`,
        `Chuẩn hoá 4 dạng TNKQ (NLC, Đ/S, ĐK, TLN) + Tự luận · Tích hợp Gemini / OpenAI API`
      ],
      workflow: [
        `Phê duyệt Chuyên môn, Cấu hình AI API & Trường học`,
        `Quy trình duyệt đề 3 cấp toàn trường (GV → TTCM → BGH) · Chuẩn Sở GD&ĐT Đắk Lắk`
      ]
    };

    const [title, sub] = headers[state.view] || headers.studio;
    document.getElementById("pageTitle").textContent = title;
    document.getElementById("pageSubtitle").textContent = sub;

    const root = document.getElementById("appContent");
    if (state.view === "dashboard") root.innerHTML = renderDashboard();
    else if (state.view === "studio") root.innerHTML = renderStudio();
    else if (state.view === "curriculum") root.innerHTML = renderCurriculum();
    else if (state.view === "bank") root.innerHTML = renderBank();
    else if (state.view === "workflow") root.innerHTML = renderWorkflow();

    bindDynamicEvents();
  }

  // ==================== 1. DASHBOARD ====================
  function renderDashboard() {
    const subj = activeSubject();
    let totalUnitsAll = 0;
    SUBJECT_LIST.forEach((s) => [6, 7, 8, 9].forEach((g) => s.grades[g].topics.forEach((t) => { totalUnitsAll += t.lessons.length; })));
    const pendingCount = state.savedExams.filter((e) => e.status === "pending_ttcm" || e.status === "pending_bgh").length;
    const approvedCount = state.savedExams.filter((e) => e.status === "approved").length;
    const aiReady = Boolean((state.aiConfig.apiKey || "").trim());
    const lv = lvLabels();

    const visibleExams = state.dashExamFilter === "all"
      ? state.savedExams
      : state.savedExams.filter((e) => (e.subjectId || "tinhoc") === state.activeSubjectId);

    const examRows = visibleExams.length
      ? visibleExams.map((ex) => {
          const sum = getExamSummary(ex);
          const st = STATUS_META[ex.status] || STATUS_META.draft;
          const exSubj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
          return `
            <tr>
              <td>
                <div style="font-weight:700;">${esc(ex.title)}</div>
                <div style="font-size:12px; color:var(--text-light);">Cập nhật: ${esc(ex.updatedAt)} · ${ex.selectedLessonIds.length} chủ đề/bài KNTT</div>
              </td>
              <td>
                <span class="badge badge-violet">${exSubj.icon} ${esc(exSubj.shortName)}</span>
                <span class="badge badge-blue">Lớp ${ex.grade}</span>
              </td>
              <td>
                <div style="font-weight:600;">${MatrixEngine.fmtNum(sum.totalPoints)}đ (${ex.tnPct ?? sum.tnkqPct}% TN – ${ex.tlPct ?? sum.essayPct}% TL)</div>
                <div style="font-size:11.5px; color:var(--text-light);">${lv.shortBiet}:${sum.byLevel.biet.pct}% · ${lv.shortHieu}:${sum.byLevel.hieu.pct}% · ${lv.shortVd}:${sum.byLevel.vandung.pct}%</div>
              </td>
              <td><span class="badge ${st.badge}">${st.label}</span></td>
              <td style="text-align:right; white-space:nowrap;">
                <button class="btn btn-sm btn-soft" data-action="open-exam" data-id="${ex.id}">Mở xưởng</button>
                <button class="btn btn-sm btn-outline" data-action="preview-exam" data-id="${ex.id}">Xem A4</button>
                <button class="btn btn-sm btn-danger" data-action="delete-exam" data-id="${ex.id}">Xoá</button>
              </td>
            </tr>
          `;
        }).join("")
      : `<tr><td colspan="5" class="empty-state">Chưa có hồ sơ đề nào thuộc bộ lọc hiện tại.</td></tr>`;

    return `
      <div class="grid-4">
        <div class="stat-card">
          <div class="stat-label">Môn học CT GDPT 2018 (KNTT)</div>
          <div class="stat-value">8 <span style="font-size:14px; color:var(--text-light);">môn tính điểm</span></div>
          <div class="stat-foot">✓ ${totalUnitsAll} bài/mạch YCCĐ Khối 6–9</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Ngân hàng câu hỏi toàn trường</div>
          <div class="stat-value">${state.questionBank.length}</div>
          <div class="stat-foot">✓ Đủ 4 dạng TNKQ (NLC, Đ/S, ĐK, TLN) + TL</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Trợ lý AI sinh câu hỏi từ YCCĐ</div>
          <div class="stat-value" style="font-size:20px; color:${aiReady ? "var(--emerald)" : "var(--violet)"};">
            ${aiReady ? "Đã kết nối API" : "Sẵn sàng cấu hình"}
          </div>
          <div class="stat-foot" style="color:var(--text-light);">
            ${aiReady ? `${state.aiConfig.provider.toUpperCase()} (${state.aiConfig.model})` : "Sinh câu hỏi chuẩn cho cả 8 môn học"}
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Hồ sơ ban hành / Chờ duyệt</div>
          <div class="stat-value">${approvedCount} <span style="font-size:15px; color:var(--amber);">/ ${pendingCount} chờ</span></div>
          <div class="stat-foot" style="color:var(--text-light);">Quy trình 3 cấp nội bộ trường</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Chọn nhanh môn học GDPT 2018 (Bộ sách Kết nối tri thức – Lớp 6 đến 9)</h2>
            <div class="card-desc">Bấm chọn môn để mở Xưởng ra đề với panel Yêu cầu cần đạt &amp; bộ phân bổ % TN – % TL tự động</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm btn-ai" id="btnDashOpenAI">✨ AI sinh câu hỏi (${esc(subj.shortName)})</button>
            <button class="btn btn-sm btn-outline" id="btnDashConfigAI">⚙️ Cấu hình AI API</button>
          </div>
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          ${SUBJECT_LIST.map((s) => {
            const cnt = state.questionBank.filter((q) => (q.subjectId || "tinhoc") === s.id).length;
            return `
              <button class="btn btn-sm ${s.id === state.activeSubjectId ? "btn-primary" : "btn-outline"}" data-pick-subject="${s.id}">
                ${s.icon} ${esc(s.name)} <span style="opacity:0.8; font-weight:500;">(${cnt})</span>
              </button>
            `;
          }).join("")}
        </div>

        <div class="grid-4" style="margin-bottom:8px;">
          ${[6, 7, 8, 9].map((g) => {
            const qCnt = state.questionBank.filter((q) => (q.subjectId || "tinhoc") === subj.id && q.grade === g).length;
            return `
              <div style="border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--surface-alt);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-weight:700; font-size:15px;">${esc(subj.shortName)} ${g}</span>
                  <span class="badge badge-blue">KNTT</span>
                </div>
                <div style="font-size:12px; color:var(--text-light); margin-bottom:10px;">
                  ${subj.grades[g].topics.length} chủ đề · <b>${qCnt} câu hỏi</b>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button class="btn btn-sm btn-primary" data-action="quick-create" data-grade="${g}" data-type="GHK1">Giữa kì I</button>
                  <button class="btn btn-sm btn-outline" data-action="quick-create" data-grade="${g}" data-type="CHK1">Cuối kì I</button>
                  <button class="btn btn-sm btn-outline" data-action="quick-create" data-grade="${g}" data-type="GHK2">Giữa kì II</button>
                  <button class="btn btn-sm btn-outline" data-action="quick-create" data-grade="${g}" data-type="CHK2">Cuối kì II</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Kho hồ sơ đề kiểm tra của ${esc(state.school.schoolName)}</h2>
            <div class="card-desc">${esc(state.school.authority)} · Quản lí tập trung toàn trường</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <select class="select" id="dashExamFilterSel" style="width:auto; padding:5px 10px; font-size:12.5px;">
              <option value="all" ${state.dashExamFilter === "all" ? "selected" : ""}>Tất cả 8 môn (${state.savedExams.length})</option>
              <option value="active" ${state.dashExamFilter === "active" ? "selected" : ""}>Chỉ môn ${esc(subj.name)}</option>
            </select>
            <button class="btn btn-sm btn-outline" data-action="goto-workflow">Hàng đợi phê duyệt →</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Tên hồ sơ đề kiểm tra</th><th>Môn &amp; Khối</th><th>Cấu trúc điểm</th><th>Trạng thái</th><th style="text-align:right;">Thao tác</th></tr>
            </thead>
            <tbody>${examRows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==================== 2. NEW SINGLE-SCREEN EXAM STUDIO (MATCHING 4 UPLOADED IMAGES) ====================
  function renderStudio() {
    const ex = state.activeExam;
    const subj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
    const gradeObj = subj.grades[ex.grade];
    const summary = getExamSummary(ex);
    const st = STATUS_META[ex.status] || STATUS_META.draft;

    const tnPct = ex.tnPct != null ? ex.tnPct : 70;
    const tlPct = 100 - tnPct;
    const isStandard70 = tnPct === 70 && tlPct === 30;
    const distBtnLabel = isStandard70
      ? "Mẫu phân bổ: 70% TN - 30% TL (Chuẩn)"
      : `Mẫu phân bổ: ${tnPct}% TN - ${tlPct}% TL`;

    const enabledTn = Array.isArray(ex.enabledTnTypes) ? ex.enabledTnTypes : ["mcq", "tf", "fill", "short"];
    const enabledShorts = TN_FORMAT_META.filter((m) => enabledTn.includes(m.id)).map((m) => m.short);
    const tnBtnPreview = enabledShorts.length > 2 ? `${enabledShorts.slice(0, 2).join(", ")}, ...` : (enabledShorts.join(", ") || "Không dùng");
    const tnBtnLabel = `Trắc nghiệm: ${enabledTn.length}/4 dạng (${tnBtnPreview})`;

    const customTn = state.customTnDraft != null ? state.customTnDraft : tnPct;
    const customTl = 100 - customTn;

    // ROW 1: 5-Pill Control Bar (Image 3)
    const pillBar = `
      <div class="studio-pill-bar">
        <div class="pill-ctrl">
          <span>🎓</span>
          <span class="pill-ctrl-lbl">Khối:</span>
          <select id="stGrade">
            ${[6, 7, 8, 9].map((g) => `<option value="${g}" ${ex.grade === g ? "selected" : ""}>Lớp ${g}</option>`).join("")}
          </select>
        </div>
        <div class="pill-ctrl">
          <span>📖</span>
          <span class="pill-ctrl-lbl">Môn:</span>
          <select id="stSubject">
            ${SUBJECT_LIST.map((s) => `<option value="${s.id}" ${subj.id === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
          </select>
        </div>
        <div class="pill-ctrl">
          <span>📅</span>
          <span class="pill-ctrl-lbl">Kỳ thi:</span>
          <select id="stExamType">
            ${Object.values(EXAM_TYPES).map((et) => `<option value="${et.id}" ${ex.examTypeId === et.id ? "selected" : ""}>${et.label}</option>`).join("")}
          </select>
        </div>
        <div class="pill-ctrl">
          <span>🎚️</span>
          <span class="pill-ctrl-lbl">Hệ số điểm:</span>
          <select id="stPointUnit">
            ${POINT_UNITS.map((u) => `<option value="${u.value}" ${Number(ex.pointUnit || 0.25) === u.value ? "selected" : ""}>${u.label}</option>`).join("")}
          </select>
        </div>
        <div class="pill-ctrl">
          <span>⏱️</span>
          <span class="pill-ctrl-lbl">Thời gian:</span>
          <select id="stDuration">
            ${[15, 45, 60, 90].map((m) => `<option value="${m}" ${Number(ex.duration) === m ? "selected" : ""}>${m} phút</option>`).join("")}
          </select>
        </div>
        ${gradeObj.tracks ? `
          <div class="pill-ctrl">
            <span>🧭</span>
            <span class="pill-ctrl-lbl">Định hướng:</span>
            <select id="stTrack">
              ${gradeObj.tracks.map((tr) => `<option value="${tr.id}" ${ex.track === tr.id ? "selected" : ""}>Định hướng ${tr.id}</option>`).join("")}
            </select>
          </div>
        ` : ""}
      </div>
    `;

    // ROW 2: Distribution Popover + 4/4 TNKQ Popover + Actions (Images 1 & 2)
    const popBar = `
      <div class="studio-pop-bar">
        <div class="pop-group">
          <!-- Popover 1: Mẫu phân bổ % TN - % TL -->
          <div class="pop-wrap" data-pop-container="dist">
            <button type="button" class="pop-btn pop-btn-emerald" id="btnToggleDistPop">
              <span>✨</span>
              <span>${esc(distBtnLabel)}</span>
              <span style="font-size:10px;">▼</span>
            </button>
            ${state.openPopover === "dist" ? `
              <div class="popover-card" style="width:330px;">
                <div class="pop-head"><span>Áp dụng nhanh mẫu chuẩn:</span></div>
                <button type="button" class="pop-row-btn ${tnPct === 70 ? "active-opt" : ""}" data-apply-ratio="70">
                  <span>70% TN (7đ) - 30% TL (3đ)</span>
                  <span style="color:#059669; font-weight:700; font-size:12px;">Chuẩn</span>
                </button>
                <button type="button" class="pop-row-btn ${tnPct === 60 ? "active-opt" : ""}" data-apply-ratio="60">
                  <span>60% TN (6đ) - 40% TL (4đ)</span>
                </button>
                <button type="button" class="pop-row-btn ${tnPct === 50 ? "active-opt" : ""}" data-apply-ratio="50">
                  <span>50% TN (5đ) - 50% TL (5đ)</span>
                </button>
                ${subj.id === "nguvan" ? `
                  <button type="button" class="pop-row-btn ${tnPct === 0 ? "active-opt" : ""}" data-apply-ratio="0">
                    <span>0% TN (0đ) - 100% TL (10đ)</span>
                    <span style="color:#b45309; font-weight:700; font-size:11.5px;">CV 3175</span>
                  </button>
                ` : ""}
                ${subj.id === "tinhoc" ? `
                  <button type="button" class="pop-row-btn ${ex.presetId === "daklak_cv1853_practice" ? "active-opt" : ""}" id="btnApplyCv1853Practice">
                    <span>70% TN (7đ) - 30% Thực hành (3đ)</span>
                    <span style="color:#1d4ed8; font-weight:700; font-size:11.5px;">CV 1853</span>
                  </button>
                ` : ""}
                <div style="border-top:1px solid #f1f5f9; margin-top:6px; padding-top:4px;">
                  <button type="button" class="pop-row-btn" id="btnToggleCustomPct" style="color:#047857; font-weight:600;">
                    <span>Khác (tùy chọn % TN - % TL)</span>
                    <span style="font-size:11px;">${state.customPctOpen ? "▲" : "▼"}</span>
                  </button>
                  ${state.customPctOpen ? `
                    <div class="pop-custom-box">
                      <div class="pop-pct-grid">
                        <div>
                          <div style="font-size:12px; font-weight:600; color:#334155; margin-bottom:4px;">% Trắc nghiệm</div>
                          <div class="pop-pct-field">
                            <input type="number" id="inpCustomTn" min="0" max="100" step="5" value="${customTn}" />
                            <span style="color:#64748b; font-weight:600;">%</span>
                          </div>
                        </div>
                        <div>
                          <div style="font-size:12px; font-weight:600; color:#334155; margin-bottom:4px;">% Tự luận</div>
                          <div class="pop-pct-field">
                            <input type="number" id="inpCustomTl" min="0" max="100" step="5" value="${customTl}" />
                            <span style="color:#64748b; font-weight:600;">%</span>
                          </div>
                        </div>
                      </div>
                      <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:600; color:#047857; margin-bottom:10px;" id="customPctSummary">
                        <span>Mục tiêu: TN ${(customTn / 10).toFixed(1)}đ - TL ${(customTl / 10).toFixed(1)}đ</span>
                        <span>Tổng 100%</span>
                      </div>
                      <div style="display:flex; justify-content:flex-end; gap:8px;">
                        <button type="button" class="btn btn-sm btn-outline" id="btnCloseDistPop">Đóng</button>
                        <button type="button" class="btn btn-sm btn-emerald" id="btnApplyCustomRatio">✓ Áp dụng</button>
                      </div>
                    </div>
                  ` : ""}
                </div>
              </div>
            ` : ""}
          </div>

          <!-- Popover 2: Trắc nghiệm 4/4 dạng (NLC, Đ/S, ĐK, TLN) -->
          <div class="pop-wrap" data-pop-container="tntypes">
            <button type="button" class="pop-btn pop-btn-blue" id="btnToggleTnPop">
              <span>☑</span>
              <span>${esc(tnBtnLabel)}</span>
              <span style="font-size:10px;">▼</span>
            </button>
            ${state.openPopover === "tntypes" ? `
              <div class="popover-card" style="width:285px;">
                <div class="pop-head">
                  <span>Chọn dạng Trắc nghiệm:</span>
                  <span style="color:#2563eb;">${enabledTn.length}/4 dạng</span>
                </div>
                ${TN_FORMAT_META.map((m) => {
                  const checked = enabledTn.includes(m.id);
                  return `
                    <label class="tn-check-row">
                      <span class="tn-check-left">
                        <input type="checkbox" class="tn-type-cb" value="${m.id}" ${checked ? "checked" : ""} style="accent-color:${m.color};" />
                        <span>${esc(m.label)}</span>
                      </span>
                      <span class="tn-code-pill">${m.short}</span>
                    </label>
                  `;
                }).join("")}
              </div>
            ` : ""}
          </div>

          <label class="essay-toggle-pill" title="Bật/tắt phần Tự luận (30% mặc định)">
            <input type="checkbox" id="cbQuickEssayToggle" ${tlPct > 0 ? "checked" : ""} />
            <span>${esc(WordExporter.getEssayLabel(ex))}</span>
          </label>

          ${(() => {
            const hasKey = Boolean((state.aiConfig.apiKey || "").trim());
            const provName = state.aiConfig.provider === "openai" ? "OpenAI" : "Gemini";
            return `
              <div class="api-status-pill ${hasKey ? "is-ready" : "is-missing"}" id="apiKeyStatusBox">
                <span class="api-status-dot"></span>
                <span>${hasKey ? `Đã có API key (${provName})` : "Chưa có API key"}</span>
                <button type="button" class="btn-enter-apikey" id="btnOpenApiKeyPill">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>
                  <span>${hasKey ? "Đổi API key" : "Nhập API key"}</span>
                </button>
              </div>
            `;
          })()}

          <button type="button" class="btn-help-pill" id="btnOpenGuidePill">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span>Hướng dẫn</span>
          </button>

          ${state.panelCollapsed ? `<button type="button" class="btn btn-sm btn-outline" id="btnExpandYccdPanel">▶ Mở panel YCCĐ</button>` : ""}
        </div>

        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="badge ${st.badge}">${st.label}</span>
          <button class="btn btn-sm btn-outline" id="btnSaveExam">💾 Lưu hồ sơ</button>
          ${(ex.status === "draft" || ex.status === "revision") ? `<button class="btn btn-sm btn-emerald" id="btnSubmitTTCM">📤 Gửi duyệt TTCM</button>` : ""}
        </div>
      </div>
    `;

    // ROW 3: Centered Action Dock (matching user screenshot: 4 colored buttons + blue pill CTA with crisp SVG icons)
    const actionDock = `
      <div class="studio-action-dock no-print">
        <div class="action-dock-row">
          <button type="button" class="btn-dock btn-dock-preview" id="btnDockPreviewMatrixSpec">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7e22ce" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            <span>Xem mẫu Ma trận &amp; Đặc tả</span>
          </button>
          <button type="button" class="btn-dock btn-dock-word" id="btnDockDownloadMatrixSpec">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
            <span>Tải Ma trận &amp; Đặc tả (Word)</span>
          </button>
          <button type="button" class="btn-dock btn-dock-aimap" id="btnDockAiMap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16l-4-4-4 4"/><path d="M12 12v9"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
            <span>Đưa câu hỏi có sẵn (AI map)</span>
          </button>
          <button type="button" class="btn-dock btn-dock-sample" id="btnDockUploadSample">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            <span>Đưa đề mẫu lên app</span>
          </button>
        </div>
        <div class="action-dock-row">
          <button type="button" class="btn-dock btn-dock-aigen" id="btnDockCreateAiExam">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8L19 13"/><path d="M15 9h.01"/><path d="M17.8 6.2L19 5"/><path d="M3 21l9-9"/><path d="M12.2 6.2L11 5"/></svg>
            <span>Tạo đề thi bằng AI</span>
          </button>
        </div>
      </div>
    `;

    // SPLIT WORKSPACE: Left Collapsible YCCĐ Panel (Image 4) + Right Tabs
    const leftPanel = state.panelCollapsed ? "" : renderYccdSidePanel(ex, subj);
    const rightWorkspace = renderStudioRightWorkspace(ex, summary);

    return pillBar + popBar + actionDock + `
      <div class="studio-split">
        ${leftPanel}
        <div class="studio-right">${rightWorkspace}</div>
      </div>
    `;
  }

  function renderYccdSidePanel(ex, subj) {
    const gradeObj = subj.grades[ex.grade];
    const allLessons = MatrixEngine.getLessonsForGrade(subj.id, ex.grade, ex.track, state.customPeriods, state.customYccd);
    const topics = gradeObj.topics.map((t) => ({
      ...t,
      lessons: allLessons.filter((l) => l.topicId === t.id)
    })).filter((t) => t.lessons.length > 0);

    const selectedTopicCount = topics.filter((t) => t.lessons.some((l) => ex.selectedLessonIds.includes(l.id))).length;
    const allExpanded = topics.every((t) => state.expandedTopics[t.id]);
    const lv = lvLabels();

    return `
      <aside class="yccd-panel no-print">
        <div class="yccd-panel-head">
          <span class="yccd-panel-title">YÊU CẦU CẦN ĐẠT</span>
          <button type="button" class="btn-collapse-panel" id="btnCollapseYccdPanel">◀ Thu panel</button>
        </div>

        <div class="yccd-panel-body">
          <div class="sgk-banner">
            <div style="font-weight:700;">📋 Đang dùng: SGK ${esc(subj.name)} ${ex.grade} – Kết nối tri thức với cuộc sống</div>
            <div style="margin-top:2px;">Trích xuất 100% từ CT GDPT 2018: <b>${topics.length} Chủ đề · ${allLessons.length} Bài học</b></div>
          </div>

          <button type="button" class="btn-sgk-emerald" id="btnOpenSgkTocModal">
            ⬆ Kho SGK ${esc(subj.shortName)} 6–9 KNTT &amp; Tải Mục lục (.doc)
          </button>

          <div class="yccd-panel-meta-row">
            <button type="button" class="link-btn" id="btnToggleExpandAll" style="color:#334155;">
              ☰ ${allExpanded ? "Thu gọn tất cả" : "Mở rộng tất cả"}
            </button>
            <div>
              <span>Đã chọn: <b>${selectedTopicCount}/${topics.length}</b> · </span>
              <button type="button" class="link-btn" id="btnPanelSelectAll">
                ${ex.selectedLessonIds.length === allLessons.length ? "Chọn theo kì" : "Chọn hết"}
              </button>
            </div>
          </div>

          ${topics.map((topic) => {
            const isTopicExp = Boolean(state.expandedTopics[topic.id]);
            const allInTopicChecked = topic.lessons.every((l) => ex.selectedLessonIds.includes(l.id));
            const someInTopicChecked = topic.lessons.some((l) => ex.selectedLessonIds.includes(l.id));
            return `
              <div class="topic-acc">
                <div class="topic-acc-head" data-toggle-topic="${topic.id}">
                  <span style="font-size:11px; width:14px;">${isTopicExp ? "▼" : "▶"}</span>
                  <input type="checkbox" class="topic-cb" data-topic-id="${topic.id}" ${allInTopicChecked ? "checked" : ""} ${(!allInTopicChecked && someInTopicChecked) ? 'data-indeterminate="1"' : ""} />
                  <span style="flex:1; line-height:1.35;">${esc(topic.code2018)}. ${esc(topic.name.replace(/^Chủ đề \d+:\s*/i, ""))}</span>
                </div>
                ${isTopicExp ? `
                  <div class="topic-acc-body">
                    ${topic.lessons.map((lesson) => {
                      const isLesExp = Boolean(state.expandedLessons[lesson.id]);
                      const isChecked = ex.selectedLessonIds.includes(lesson.id);
                      return `
                        <div class="lesson-acc">
                          <div class="lesson-acc-head" data-toggle-lesson="${lesson.id}">
                              <div class="lesson-acc-left">
                                <span style="font-size:10px; width:12px;">${isLesExp ? "▼" : "▶"}</span>
                                <input type="checkbox" class="panel-lesson-cb" value="${lesson.id}" ${isChecked ? "checked" : ""} />
                                <span>${esc(lesson.code)}. ${esc(lesson.title)}</span>
                              </div>
                              <span style="font-size:11px; font-weight:600; opacity:0.85; white-space:nowrap;">${lesson.periods}t · ${lesson.examWindow}</span>
                            </div>
                            ${isLesExp ? `
                              <div class="lesson-acc-body">
                                ${lesson.week ? `<div style="margin-bottom:6px; display:flex; gap:6px; align-items:center; flex-wrap:wrap;"><span class="week-pill">📅 ${esc(lesson.week)}</span><span style="font-size:11px; color:#64748b;">HK${lesson.hk} · ${lesson.examWindow}</span></div>` : ""}
                                <div class="lesson-sec-title">CÁC MỤC TRONG BÀI HỌC:</div>
                                <ul class="lesson-sec-list">
                                  ${(lesson.sections || []).map((sec) => `<li>${esc(sec)}</li>`).join("")}
                                </ul>

                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                                  <span class="lesson-sec-title" style="margin:0;">YÊU CẦU CẦN ĐẠT (3 MỨC ĐỘ):</span>
                                  <button type="button" class="link-btn" data-action="edit-yccd-panel" data-lesson-id="${lesson.id}" style="font-size:11px;">✏️ Sửa</button>
                                </div>

                                <div class="yccd-lvl-box">
                                  <span class="lvl-pill lvl-pill-nb">${lv.biet}</span>
                                  ${(lesson.yccd.biet || []).map((x) => `<span>- ${esc(x)}</span>`).join("<br/>")}
                                </div>
                                <div class="yccd-lvl-box">
                                  <span class="lvl-pill lvl-pill-th">${lv.hieu}</span>
                                  ${(lesson.yccd.hieu || []).map((x) => `<span>- ${esc(x)}</span>`).join("<br/>")}
                                </div>
                                <div class="yccd-lvl-box" style="margin-bottom:0;">
                                  <span class="lvl-pill lvl-pill-vd">${lv.vandung}</span>
                                  ${(lesson.yccd.vandung || []).map((x) => `<span>- ${esc(x)}</span>`).join("<br/>")}
                                </div>
                              </div>
                            ` : ""}
                        </div>
                      `;
                    }).join("")}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </aside>
    `;
  }

  function renderStudioRightWorkspace(ex, summary) {
    const rightTabs = `
      <div class="card" style="padding:10px 14px; margin-bottom:14px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-sm ${state.studioTab === "matrix" ? "btn-primary" : "btn-outline"}" data-studio-tab="matrix">1. Ma trận đề (${MatrixEngine.fmtNum(summary.totalPoints)}đ)</button>
            <button class="btn btn-sm ${state.studioTab === "spec" ? "btn-primary" : "btn-outline"}" data-studio-tab="spec">2. Bản đặc tả (YCCĐ)</button>
            <button class="btn btn-sm ${state.studioTab === "questions" ? "btn-primary" : "btn-outline"}" data-studio-tab="questions">3. Rà soát &amp; AI sinh câu (${summary.totalQuestions})</button>
            <button class="btn btn-sm ${state.studioTab === "preview" ? "btn-primary" : "btn-outline"}" data-studio-tab="preview">4. Trộn mã &amp; Xuất Word A4</button>
          </div>
          <button class="btn btn-sm btn-soft" id="btnReDistribute">🔄 Tự phân bổ lại</button>
        </div>
      </div>
    `;

    if (state.studioTab === "matrix") return rightTabs + renderStudioMatrixTab(ex, summary);
    if (state.studioTab === "spec") return rightTabs + renderStudioSpecTab(ex, summary);
    if (state.studioTab === "questions") return rightTabs + renderStudioQuestionsTab(ex, summary);
    return rightTabs + renderStudioPreviewTab(ex, summary);
  }

  function renderStudioMatrixTab(ex, summary) {
    const lessons = getActiveSelectedLessons(ex);
    const bt = summary.byType;
    const bl = summary.byLevel;
    const lv = lvLabels();
    const essayTitle = WordExporter.getEssayLabel(ex);
    const activeTypes = WordExporter.getActiveTypes(ex, summary);

    const grpClass = { mcq: "grp-mcq", tf: "grp-tf", fill: "grp-fill", short: "grp-short", essay: "grp-essay" };
    const grpTitle = {
      mcq: `NLC (${MatrixEngine.fmtNum(ex.weights.mcq)}đ)`,
      tf: `Đ/S (${MatrixEngine.fmtNum(ex.weights.tf)}đ)`,
      fill: `ĐK (${MatrixEngine.fmtNum(ex.weights.fill)}đ)`,
      short: `TLN (${MatrixEngine.fmtNum(ex.weights.short)}đ)`,
      essay: `${essayTitle} (${MatrixEngine.fmtNum(ex.weights.essay)}đ)`
    };

    const statusClass = !summary.isValid ? "err" : "ok";
    const statusHeading = !summary.isValid
      ? `⚠️ Tổng điểm đang là ${MatrixEngine.fmtNum(summary.totalPoints)}đ (chuẩn: 10,0 điểm) – Bấm 'Tự phân bổ lại' hoặc chỉnh số câu`
      : `✅ Ma trận đạt chuẩn 10,0 điểm · TNKQ ${summary.tnkqPct}% (${MatrixEngine.fmtNum(summary.tnkqPoints)}đ) – ${essayTitle} ${summary.essayPct}% (${MatrixEngine.fmtNum(summary.essayPoints)}đ)`;

    return `
      <div class="validation-bar ${statusClass}">
        <div style="font-weight:700; font-size:13.5px;">${esc(statusHeading)}</div>
        <button class="btn btn-sm btn-primary" data-studio-tab="preview">Xem trước A4 &amp; Xuất Word →</button>
      </div>

      <div class="card" style="padding:14px 16px;">
        <div class="grid-2" style="gap:18px;">
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; font-size:12.5px; font-weight:600;">
              <span>Phân bổ Mức độ nhận thức</span>
              <span>${MatrixEngine.fmtNum(summary.totalPoints)} / 10 điểm</span>
            </div>
            <div class="stacked-bar">
              <div class="bar-biet" style="width:${bl.biet.pct}%"></div>
              <div class="bar-hieu" style="width:${bl.hieu.pct}%"></div>
              <div class="bar-vd" style="width:${bl.vandung.pct}%"></div>
            </div>
            <div class="legend-row">
              <span><i class="dot bar-biet"></i><b>${lv.biet}:</b> ${bl.biet.pct}% (${MatrixEngine.fmtNum(bl.biet.points)}đ)</span>
              <span><i class="dot bar-hieu"></i><b>${lv.hieu}:</b> ${bl.hieu.pct}% (${MatrixEngine.fmtNum(bl.hieu.points)}đ)</span>
              <span><i class="dot bar-vd"></i><b>${lv.vandung}:</b> ${bl.vandung.pct}% (${MatrixEngine.fmtNum(bl.vandung.points)}đ)</span>
            </div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; font-size:12.5px; font-weight:600;">
              <span>Tỉ lệ Trắc nghiệm – Tự luận</span>
              <span>${summary.totalQuestions} câu hỏi</span>
            </div>
            <div class="stacked-bar">
              <div style="background:#1d4ed8; width:${summary.tnkqPct}%"></div>
              <div style="background:#059669; width:${summary.essayPct}%"></div>
            </div>
            <div class="legend-row">
              ${activeTypes.map((t) => `<span><b>${t === "mcq" ? "NLC" : t === "tf" ? "Đ/S" : t === "fill" ? "ĐK" : t === "short" ? "TLN" : "TL"}:</b> ${MatrixEngine.fmtNum(bt[t].points)}đ</span>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Ma trận đề kiểm tra tương tác (Tự đồng bộ theo Panel YCCĐ bên trái)</h3>
            <div class="card-desc">Tích chọn/bỏ chọn bài học bên trái hoặc sửa trực tiếp số câu trong từng ô</div>
          </div>
        </div>
        ${lessons.length ? `
          <div class="table-wrap">
            <table class="matrix-table">
              <thead>
                <tr>
                  <th rowspan="2" style="width:32px;">TT</th>
                  <th rowspan="2" style="min-width:170px;">Bài học / Nội dung KNTT</th>
                  ${activeTypes.map((t) => `<th colspan="3" class="${grpClass[t]}">${esc(grpTitle[t])}</th>`).join("")}
                  <th colspan="2" class="grp-sum">Tổng</th>
                </tr>
                <tr>
                  ${activeTypes.map((t) => `<th class="${grpClass[t]}">${lv.shortBiet}</th><th class="${grpClass[t]}">${lv.shortHieu}</th><th class="${grpClass[t]}">${lv.shortVd}</th>`).join("")}
                  <th class="grp-sum">Điểm</th><th class="grp-sum">%</th>
                </tr>
              </thead>
              <tbody>
                ${lessons.map((l, idx) => {
                  const c = ex.matrixRows[l.id] || MatrixEngine.createEmptyCell();
                  const rs = summary.rowStats[l.id] || { points: 0, pct: 0 };
                  const inp = (t, lvKey) => {
                    const val = c[t]?.[lvKey] || 0;
                    return `<td><input type="number" min="0" max="30" class="matrix-input ${val > 0 ? "nonzero" : ""}" data-cell-lesson="${l.id}" data-cell-type="${t}" data-cell-level="${lvKey}" value="${val}" /></td>`;
                  };
                  return `
                    <tr>
                      <td>${idx + 1}</td>
                      <td class="left-cell">
                        <div style="font-weight:600;">${l.subDiscipline ? `[${esc(l.subDiscipline)}] ` : ""}${esc(l.code)}: ${esc(l.title)}</div>
                        <div style="font-size:11px; color:var(--text-light);">${esc(l.yccdCode)} · ${l.periods} tiết</div>
                      </td>
                      ${activeTypes.map((t) => inp(t, "biet") + inp(t, "hieu") + inp(t, "vandung")).join("")}
                      <td style="font-weight:700;">${MatrixEngine.fmtNum(rs.points)}</td>
                      <td style="font-weight:700; color:var(--primary);">${rs.pct}%</td>
                    </tr>
                  `;
                }).join("")}
                <tr style="background:#f1f5f9; font-weight:700;">
                  <td colspan="2">Tổng số câu</td>
                  ${activeTypes.map((t) => `<td>${bt[t].biet}</td><td>${bt[t].hieu}</td><td>${bt[t].vandung}</td>`).join("")}
                  <td colspan="2">${summary.totalQuestions} câu</td>
                </tr>
                <tr style="background:#fffbeb; font-weight:700;">
                  <td colspan="2">Tổng điểm</td>
                  ${activeTypes.map((t) => `<td colspan="3">${MatrixEngine.fmtNum(bt[t].points)}đ</td>`).join("")}
                  <td colspan="2" style="color:${summary.isValid ? "var(--emerald)" : "var(--red)"};">${MatrixEngine.fmtNum(summary.totalPoints)}đ</td>
                </tr>
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Hãy tích chọn ít nhất 1 Chủ đề / Bài học ở panel <b>YÊU CẦU CẦN ĐẠT</b> bên trái!</div>`}
      </div>
    `;
  }

  function renderStudioSpecTab(ex, summary) {
    const lessons = getActiveSelectedLessons(ex);
    const specHtml = WordExporter.renderSpecHtml(state.school, ex, lessons, ex.matrixRows, summary);
    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Bản đặc tả đề kiểm tra (Đồng bộ 100% YCCĐ &amp; Ma trận)</h3>
            <div class="card-desc">Tự động cập nhật cột dạng câu hỏi &amp; nguyên văn YCCĐ đã hiệu chỉnh</div>
          </div>
          <button class="btn btn-sm btn-outline" id="btnExportSpecOnly">⬇️ Xuất Bản đặc tả (.doc)</button>
        </div>
        <div class="a4-canvas"><div class="a4-sheet landscape">${specHtml}</div></div>
      </div>
    `;
  }

  function renderStudioQuestionsTab(ex) {
    if (!ex.assembled) syncActiveExamAssembled();
    const s = ex.assembled;
    const lv = lvLabels();
    const allItems = [...(s.mcq || []), ...(s.tf || []), ...(s.fill || []), ...(s.short || []), ...(s.essay || [])];
    const fromBankCount = allItems.filter((it) => !it.question.isGenerated).length;
    const generatedCount = allItems.filter((it) => it.question.isGenerated).length;
    const essayTitle = WordExporter.getEssayLabel(ex);

    const bar = `
      <div class="card" style="padding:12px 16px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="badge badge-green">Từ Ngân hàng: ${fromBankCount} câu</span>
            ${generatedCount > 0 ? `<span class="badge badge-amber">Cần bổ sung: ${generatedCount} câu</span>` : ""}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${generatedCount > 0 ? `<button class="btn btn-sm btn-ai" id="btnAiFillMissing">✨ AI điền ${generatedCount} ô thiếu</button>` : ""}
            <button class="btn btn-sm btn-soft" id="btnRebuildExam">🔄 Rút lại đề từ Ngân hàng</button>
          </div>
        </div>
      </div>
    `;

    const renderSection = (typeKey, title) => {
      const list = s[typeKey] || [];
      if (!list.length) return "";
      const letters = ["A", "B", "C", "D"];
      const subLetters = ["a", "b", "c", "d"];
      return `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${title} (${list.length} câu · ${MatrixEngine.fmtNum(list.length * ex.weights[typeKey])} điểm)</h3>
          </div>
          ${list.map((item, idx) => {
            const q = item.question;
            let bodyExtra = "";
            if (typeKey === "mcq") {
              bodyExtra = `<div class="q-options">${q.options.map((opt, oi) => `<div class="q-opt ${oi === q.answer ? "correct" : ""}"><b>${letters[oi]}.</b> ${esc(opt)}</div>`).join("")}</div>`;
            } else if (typeKey === "tf") {
              bodyExtra = `<div style="margin-top:8px; display:flex; flex-direction:column; gap:4px; font-size:13px;">${q.statements.map((st, si) => `<div style="display:flex; justify-content:space-between; gap:8px; padding:4px 8px; background:#f8fafc; border-radius:6px;"><span><b>${subLetters[si]})</b> ${esc(st.text)}</span><span class="badge ${st.correct ? "badge-green" : "badge-red"}">${st.correct ? "Đúng" : "Sai"}</span></div>`).join("")}</div>`;
            } else if (typeKey === "fill" || typeKey === "short") {
              bodyExtra = `<div style="margin-top:8px; font-size:13px; color:#065f46; background:var(--emerald-soft); padding:6px 10px; border-radius:6px;"><b>Đáp án chuẩn:</b> ${esc(q.answerText)} ${esc(q.unit || "")}</div>`;
            } else {
              bodyExtra = `<div style="margin-top:8px; font-size:12.5px; background:#f8fafc; border:1px dashed var(--border-strong); padding:8px 10px; border-radius:6px;"><b>Hướng dẫn chấm:</b><br/>${WordExporter.nl2br(q.rubric || "")}</div>`;
            }

            return `
              <div class="q-card ${q.isGenerated ? "generated" : ""}">
                <div class="q-card-top">
                  <div class="q-meta">
                    <span style="font-weight:700;">Câu ${idx + 1}</span>
                    ${item.subDiscipline ? `<span class="badge badge-green">${esc(item.subDiscipline)}</span>` : ""}
                    <span class="badge badge-blue">${esc(item.yccdCode)}</span>
                    <span class="badge badge-violet">${lv[item.matrixLevel]}</span>
                    <span class="badge badge-green">${MatrixEngine.fmtNum(item.points)}đ</span>
                    ${q.aiGenerated ? `<span class="badge badge-violet">✨ AI sinh</span>` : ""}
                  </div>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button class="btn btn-sm btn-ai" data-action="ai-slot" data-slot="${item.slotKey}" data-lesson="${item.lessonId}" data-type="${typeKey}" data-level="${item.matrixLevel}">✨ AI sinh câu</button>
                    <button class="btn btn-sm btn-outline" data-action="swap-slot" data-slot="${item.slotKey}" data-lesson="${item.lessonId}" data-type="${typeKey}">Đổi từ kho</button>
                    <button class="btn btn-sm btn-soft" data-action="edit-slot" data-slot="${item.slotKey}" data-type="${typeKey}">Sửa</button>
                    ${(q.isGenerated || q.aiGenerated) ? `<button class="btn btn-sm btn-emerald" data-action="promote-slot" data-slot="${item.slotKey}" data-type="${typeKey}">+ Lưu kho</button>` : ""}
                  </div>
                </div>
                <div style="font-size:13.5px; line-height:1.5;">${WordExporter.nl2br(q.content)}</div>
                ${bodyExtra}
              </div>
            `;
          }).join("")}
        </div>
      `;
    };

    return bar
      + renderSection("mcq", "PHẦN I. Trắc nghiệm nhiều lựa chọn (NLC)")
      + renderSection("tf", "PHẦN II. Trắc nghiệm Đúng – Sai (Đ/S)")
      + renderSection("fill", "PHẦN III. Trắc nghiệm điền khuyết (ĐK)")
      + renderSection("short", "PHẦN IV. Trắc nghiệm trả lời ngắn (TLN)")
      + renderSection("essay", `PHẦN V. ${essayTitle}`);
  }

  function renderStudioPreviewTab(ex, summary) {
    if (!ex.assembled) syncActiveExamAssembled();
    const lessons = getActiveSelectedLessons(ex);
    const variants = MatrixEngine.generateVariants(ex.assembled, ex.variantCount || 2, ex.startCode || (ex.grade * 100 + 1));
    const activeVariant = variants[Math.min(ex.activeVariantIndex || 0, variants.length - 1)] || variants[0];

    let docHtml = "";
    let isLandscape = false;
    if (state.previewDoc === "matrix") {
      docHtml = WordExporter.renderMatrixHtml(state.school, ex, lessons, ex.matrixRows, summary, ex.weights);
      isLandscape = true;
    } else if (state.previewDoc === "spec") {
      docHtml = WordExporter.renderSpecHtml(state.school, ex, lessons, ex.matrixRows, summary);
      isLandscape = true;
    } else if (state.previewDoc === "paper") {
      docHtml = WordExporter.renderExamPaperHtml(state.school, ex, activeVariant, ex.weights);
    } else {
      docHtml = WordExporter.renderAnswerKeyHtml(state.school, ex, activeVariant, ex.weights);
    }

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Trộn mã đề &amp; Xuất trọn bộ 4 hồ sơ chuẩn Microsoft Word</h3>
            <div class="card-desc">Times New Roman · Khổ A4 Nghị định 30/2020 · Chuẩn CV 7991 &amp; Sở GD&amp;ĐT Đắk Lắk</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm btn-outline" id="btnPrintDoc">🖨️ In / PDF</button>
            <button class="btn btn-sm btn-soft" id="btnExportCurrentWord">⬇️ Xuất file hiện tại (.doc)</button>
            <button class="btn btn-sm btn-emerald" id="btnExportBundleWord">📦 Xuất trọn bộ 4 hồ sơ (.doc)</button>
          </div>
        </div>

        <div class="filter-bar" style="background:var(--surface-alt); padding:10px 14px; border-radius:9px; border:1px solid var(--border);">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:12.5px; font-weight:600;">Số mã đề:</span>
            <select id="selVariantCount" class="select" style="width:auto; padding:5px 10px;">
              ${[1, 2, 3, 4].map((n) => `<option value="${n}" ${ex.variantCount === n ? "selected" : ""}>${n} mã đề</option>`).join("")}
            </select>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span style="font-size:12.5px; font-weight:600;">Mã đề:</span>
            ${variants.map((v, vi) => `<button class="btn btn-sm ${vi === (ex.activeVariantIndex || 0) ? "btn-primary" : "btn-outline"}" data-variant-idx="${vi}">Mã ${v.code}${v.isOriginal ? " (Gốc)" : ""}</button>`).join("")}
          </div>
        </div>

        <div class="doc-tabs">
          <button class="doc-tab ${state.previewDoc === "matrix" ? "active" : ""}" data-doc="matrix">1. Ma trận đề</button>
          <button class="doc-tab ${state.previewDoc === "spec" ? "active" : ""}" data-doc="spec">2. Bản đặc tả</button>
          <button class="doc-tab ${state.previewDoc === "paper" ? "active" : ""}" data-doc="paper">3. Đề kiểm tra (Mã ${activeVariant.code})</button>
          <button class="doc-tab ${state.previewDoc === "answer" ? "active" : ""}" data-doc="answer">4. Hướng dẫn chấm (Mã ${activeVariant.code})</button>
        </div>

        <div class="a4-canvas"><div class="a4-sheet ${isLandscape ? "landscape" : ""}" id="a4PreviewSheet">${docHtml}</div></div>
      </div>
    `;
  }

  // ==================== 3. CURRICULUM EXPLORER ====================
  function renderCurriculum() {
    const subj = activeSubject();
    const gradeObj = subj.grades[state.currGrade];
    const lessons = MatrixEngine.getLessonsForGrade(subj.id, state.currGrade, state.currTrack, state.customPeriods, state.customYccd);
    const lv = lvLabels();
    const term = state.currSearch.trim().toLowerCase();
    const filtered = term
      ? lessons.filter((l) => `${l.code} ${l.title} ${l.yccdCode} ${l.week || ""} ${l.competency || ""} ${l.subDiscipline || ""} ${l.topicName} ${l.yccd.biet.join(" ")} ${l.yccd.hieu.join(" ")} ${l.yccd.vandung.join(" ")}`.toLowerCase().includes(term))
      : lessons;
    const totalP = lessons.reduce((a, b) => a + b.periods, 0);

    return `
      <div class="card">
        <div class="ai-panel" style="font-size:12.5px; color:#1e3a8a;">
          <b>${subj.icon} ${esc(subj.name)} (${esc(subj.textbook)}):</b> ${esc(subj.legalNote)}.
          Bấm <b>✏️ Sửa YCCĐ</b> để điều chỉnh câu chữ theo hướng dẫn Sở GD&amp;ĐT Đắk Lắk — tự động đồng bộ vào <b>Panel YCCĐ</b>, <b>Bản đặc tả</b> và <b>AI API</b>.
        </div>

        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
          ${SUBJECT_LIST.map((s) => `<button class="btn btn-sm ${s.id === subj.id ? "btn-primary" : "btn-outline"}" data-pick-subject="${s.id}">${s.icon} ${esc(s.shortName)}</button>`).join("")}
        </div>

        <div class="tab-strip">
          ${[6, 7, 8, 9].map((g) => `<button class="tab-btn ${state.currGrade === g ? "active" : ""}" data-curr-grade="${g}">${esc(subj.shortName)} ${g} (KNTT)</button>`).join("")}
        </div>

        <div class="filter-bar">
          <input type="text" class="input" id="currSearchInput" style="max-width:320px;" placeholder="Tìm tên bài, mã YCCĐ, phân môn..." value="${esc(state.currSearch)}" />
          ${gradeObj.tracks ? `<select class="select" id="currTrackSelect" style="max-width:390px;">${gradeObj.tracks.map((tr) => `<option value="${tr.id}" ${state.currTrack === tr.id ? "selected" : ""}>${esc(tr.label)}</option>`).join("")}</select>` : ""}
          <span class="badge badge-blue" style="margin-left:auto;">Tổng PPCT: ${totalP} tiết</span>
          <button class="btn btn-sm btn-outline" id="btnResetPeriods">Khôi phục gốc</button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:96px;">Mã YCCĐ</th>
                <th style="width:170px;">Chủ đề &amp; Bài học KNTT</th>
                <th style="width:60px;">Tiết</th>
                <th>Yêu cầu cần đạt (Chuẩn CT GDPT 2018 &amp; Sở Đắk Lắk)</th>
                <th style="width:116px; text-align:right;">Hiệu chỉnh / AI</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((l) => {
                const qCount = state.questionBank.filter((q) => q.lessonId === l.id).length;
                return `
                  <tr>
                    <td>
                      <span class="badge badge-blue">${esc(l.yccdCode)}</span>
                      <div style="font-size:11px; color:var(--violet); font-weight:600; margin-top:4px;">${esc(l.competency || "")}</div>
                      <div style="font-size:11px; color:var(--text-light); margin-top:2px;">HK${l.hk} · ${l.examWindow}</div>
                      ${l.week ? `<div style="margin-top:4px;"><span class="week-pill">${esc(l.week)}</span></div>` : ""}
                    </td>
                    <td>
                      <div style="font-size:11.5px; color:var(--text-light);">${esc(l.code2018)}</div>
                      ${l.subDiscipline ? `<span class="badge badge-green" style="font-size:10px; margin:2px 0;">${esc(l.subDiscipline)}</span>` : ""}
                      <div style="font-weight:700; margin-top:2px;">${esc(l.code)}: ${esc(l.title)}</div>
                      ${l.isCustomYccd ? `<span class="badge badge-violet" style="margin-top:4px;">✓ Đã hiệu chỉnh</span>` : ""}
                    </td>
                    <td><input type="number" min="1" max="60" class="matrix-input curr-period-input" data-lesson-id="${l.id}" value="${l.periods}" /></td>
                    <td>
                      <div style="margin-bottom:5px;"><span class="lvl-pill lvl-pill-nb">${lv.biet}</span><ul class="yccd-list">${l.yccd.biet.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
                      <div style="margin-bottom:5px;"><span class="lvl-pill lvl-pill-th">${lv.hieu}</span><ul class="yccd-list">${l.yccd.hieu.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
                      <div><span class="lvl-pill lvl-pill-vd">${lv.vandung}</span><ul class="yccd-list">${l.yccd.vandung.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
                    </td>
                    <td style="text-align:right; vertical-align:top;">
                      <button class="btn btn-sm btn-soft" data-action="edit-yccd" data-lesson-id="${l.id}" style="margin-bottom:6px; width:100%;">✏️ Sửa YCCĐ</button>
                      <button class="btn btn-sm btn-ai" data-action="ai-from-lesson" data-subject="${subj.id}" data-lesson-id="${l.id}" data-grade="${state.currGrade}" style="margin-bottom:6px; width:100%;">✨ AI sinh câu</button>
                      <div style="font-size:11.5px; color:var(--text-light); text-align:center;">Kho: <b>${qCount} câu</b></div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==================== 4. QUESTION BANK ====================
  function renderBank() {
    const f = state.bankFilter;
    const lv = lvLabels();
    const term = f.search.trim().toLowerCase();
    const list = state.questionBank.filter((q) => {
      const qSubj = q.subjectId || "tinhoc";
      if (f.subject !== "all" && qSubj !== f.subject) return false;
      if (f.grade !== "all" && String(q.grade) !== String(f.grade)) return false;
      if (f.type !== "all" && q.type !== f.type) return false;
      if (f.level !== "all" && q.level !== f.level) return false;
      if (term && !`${q.content} ${q.yccdCode} ${q.id}`.toLowerCase().includes(term)) return false;
      return true;
    });

    const letters = ["A", "B", "C", "D"];
    const subLetters = ["a", "b", "c", "d"];

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Ngân hàng câu hỏi toàn trường (${list.length} / ${state.questionBank.length} câu)</h2>
            <div class="card-desc">Đủ 8 môn GDPT 2018 &amp; 4 dạng TNKQ (NLC, Đ/S, ĐK, TLN) + Tự luận · Hỗ trợ AI sinh câu hỏi</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-ai" id="btnBankOpenAI">✨ AI sinh câu hỏi từ YCCĐ</button>
            <button class="btn btn-primary" id="btnAddQuestion">+ Thêm câu hỏi thủ công</button>
          </div>
        </div>

        <div class="filter-bar">
          <select class="select" id="bfSubject" style="width:185px;">
            <option value="all">Tất cả 8 môn CT 2018</option>
            ${SUBJECT_LIST.map((s) => `<option value="${s.id}" ${f.subject === s.id ? "selected" : ""}>${s.icon} ${esc(s.name)}</option>`).join("")}
          </select>
          <select class="select" id="bfGrade" style="width:125px;">
            <option value="all">Tất cả khối</option>
            ${[6, 7, 8, 9].map((g) => `<option value="${g}" ${String(f.grade) === String(g) ? "selected" : ""}>Lớp ${g}</option>`).join("")}
          </select>
          <select class="select" id="bfType" style="width:205px;">
            <option value="all">Tất cả dạng câu hỏi</option>
            ${Object.entries(TYPE_LABELS).map(([k, v]) => `<option value="${k}" ${f.type === k ? "selected" : ""}>${v}</option>`).join("")}
          </select>
          <select class="select" id="bfLevel" style="width:150px;">
            <option value="all">Tất cả mức độ</option>
            <option value="biet" ${f.level === "biet" ? "selected" : ""}>Mức: ${lv.biet}</option>
            <option value="hieu" ${f.level === "hieu" ? "selected" : ""}>Mức: ${lv.hieu}</option>
            <option value="vandung" ${f.level === "vandung" ? "selected" : ""}>Mức: ${lv.vandung}</option>
          </select>
          <input type="text" class="input" id="bfSearch" style="max-width:240px;" placeholder="Tìm nội dung, mã YCCĐ..." value="${esc(f.search)}" />
        </div>

        ${list.length ? list.map((q) => {
          const qSubjId = q.subjectId || "tinhoc";
          const qSubj = SUBJECTS[qSubjId] || SUBJECTS.tinhoc;
          return `
            <div class="q-card">
              <div class="q-card-top">
                <div class="q-meta">
                  <span class="badge badge-violet">${qSubj.icon} ${esc(qSubj.shortName)}</span>
                  <span class="badge badge-slate">${esc(q.id)}</span>
                  <span class="badge badge-blue">Lớp ${q.grade}</span>
                  <span class="badge badge-blue">${esc(q.yccdCode)}</span>
                  <span class="badge badge-slate">${TYPE_LABELS[q.type] || q.type}</span>
                  <span class="badge badge-green">${lv[q.level]}</span>
                  ${q.aiGenerated ? `<span class="badge badge-violet">✨ AI sinh</span>` : ""}
                  ${q.status === "approved" ? `<span class="badge badge-green">✓ Đã thẩm định</span>` : `<span class="badge badge-amber">Chờ tổ duyệt</span>`}
                </div>
                <div style="display:flex; gap:6px;">
                  ${(q.status !== "approved" && (state.role === "ttcm" || state.role === "bgh")) ? `<button class="btn btn-sm btn-emerald" data-action="approve-q" data-id="${q.id}">Duyệt</button>` : ""}
                  <button class="btn btn-sm btn-outline" data-action="edit-q" data-id="${q.id}">Sửa</button>
                  <button class="btn btn-sm btn-danger" data-action="delete-q" data-id="${q.id}">Xoá</button>
                </div>
              </div>
              <div style="font-weight:500;">${WordExporter.nl2br(q.content)}</div>
              ${q.type === "mcq" ? `<div class="q-options">${q.options.map((opt, oi) => `<div class="q-opt ${oi === q.answer ? "correct" : ""}"><b>${letters[oi]}.</b> ${esc(opt)}</div>`).join("")}</div>` : ""}
              ${q.type === "tf" ? `<div style="margin-top:6px; font-size:12.5px;">${q.statements.map((st, si) => `<div><b>${subLetters[si]})</b> ${esc(st.text)} — <b style="color:${st.correct ? "var(--emerald)" : "var(--red)"}">${st.correct ? "Đúng" : "Sai"}</b></div>`).join("")}</div>` : ""}
              ${(q.type === "short" || q.type === "fill") ? `<div style="margin-top:6px; font-size:12.5px; color:var(--emerald);"><b>Đáp án:</b> ${esc(q.answerText)} ${esc(q.unit || "")}</div>` : ""}
              ${q.type === "essay" ? `<div style="margin-top:6px; font-size:12.5px; color:var(--text-muted);"><b>Biểu điểm:</b> ${WordExporter.nl2br(q.rubric || "")}</div>` : ""}
            </div>
          `;
        }).join("") : `<div class="empty-state">Không tìm thấy câu hỏi phù hợp bộ lọc.</div>`}
      </div>
    `;
  }

  // ==================== 5. WORKFLOW, AI API CONFIG & SCHOOL SETTINGS ====================
  function renderWorkflow() {
    const lv = lvLabels();
    const tabs = `
      <div class="tab-strip">
        <button class="tab-btn ${state.workflowTab === "queue" ? "active" : ""}" data-wf-tab="queue">📋 Hàng đợi Phê duyệt toàn trường</button>
        <button class="tab-btn ${state.workflowTab === "ai" ? "active" : ""}" data-wf-tab="ai">✨ Cấu hình AI API (Gemini / OpenAI)</button>
        <button class="tab-btn ${state.workflowTab === "settings" ? "active" : ""}" data-wf-tab="settings">🏫 Thông tin Trường &amp; Chuẩn Sở Đắk Lắk</button>
      </div>
    `;

    if (state.workflowTab === "queue") {
      const roleLabel = state.role === "teacher" ? "Giáo viên bộ môn" : (state.role === "ttcm" ? "Tổ trưởng chuyên môn" : "Ban Giám hiệu");
      return `
        <div class="card">
          ${tabs}
          <div style="background:var(--primary-soft); border:1px solid #bfdbfe; border-radius:9px; padding:10px 14px; margin-bottom:16px; font-size:13px; color:#1e3a8a;">
            Bạn đang thao tác với vai trò <b>${roleLabel}</b>. (Chuyển đổi vai trò ở góc dưới thanh bên trái để kiểm thử đủ quy trình duyệt 3 cấp.)
          </div>

          ${state.savedExams.length ? state.savedExams.map((ex) => {
            const sum = getExamSummary(ex);
            const st = STATUS_META[ex.status] || STATUS_META.draft;
            const exSubj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
            return `
              <div class="q-card">
                <div class="q-card-top">
                  <div class="q-meta">
                    <span class="badge badge-violet">${exSubj.icon} ${esc(exSubj.shortName)}</span>
                    <span style="font-weight:700; font-size:15px;">${esc(ex.title)}</span>
                    <span class="badge ${st.badge}">${st.label}</span>
                    <span class="badge badge-blue">Lớp ${ex.grade}</span>
                    <span class="badge ${sum.isValid ? "badge-green" : "badge-red"}">${MatrixEngine.fmtNum(sum.totalPoints)} điểm</span>
                  </div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button class="btn btn-sm btn-outline" data-action="preview-exam" data-id="${ex.id}">Xem bộ 4 hồ sơ A4</button>
                    ${(state.role === "teacher" && (ex.status === "draft" || ex.status === "revision"))
                      ? `<button class="btn btn-sm btn-primary" data-action="wf-submit" data-id="${ex.id}">Gửi duyệt TTCM</button>` : ""}
                    ${(state.role === "ttcm" && ex.status === "pending_ttcm")
                      ? `<button class="btn btn-sm btn-emerald" data-action="wf-review" data-id="${ex.id}" data-next="pending_bgh">✓ TTCM Duyệt → Chuyển BGH</button>
                         <button class="btn btn-sm btn-danger" data-action="wf-review" data-id="${ex.id}" data-next="revision">↩ Trả về chỉnh sửa</button>` : ""}
                    ${(state.role === "bgh" && ex.status === "pending_bgh")
                      ? `<button class="btn btn-sm btn-emerald" data-action="wf-review" data-id="${ex.id}" data-next="approved">🏛️ BGH Phê duyệt &amp; Ban hành</button>
                         <button class="btn btn-sm btn-danger" data-action="wf-review" data-id="${ex.id}" data-next="revision">↩ Yêu cầu chỉnh sửa</button>` : ""}
                  </div>
                </div>
                <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:8px;">
                  Cơ cấu: <b>${lv.biet} ${sum.byLevel.biet.pct}% · ${lv.hieu} ${sum.byLevel.hieu.pct}% · ${lv.vandung} ${sum.byLevel.vandung.pct}%</b> · TN ${sum.tnkqPct}% / TL ${sum.essayPct}% · ${ex.variantCount || 2} mã đề
                </div>
                <div style="background:var(--surface-alt); border-radius:8px; padding:8px 12px; font-size:12px;">
                  <b>Nhật kí phê duyệt:</b>
                  <ul style="margin:4px 0 0; padding-left:18px;">
                    ${(ex.history || []).map((h) => `<li><b>${esc(h.time)}</b> – ${esc(h.actor)}: ${esc(h.action)}</li>`).join("")}
                  </ul>
                </div>
              </div>
            `;
          }).join("") : `<div class="empty-state">Chưa có hồ sơ đề nào.</div>`}
        </div>
      `;
    }

    if (state.workflowTab === "ai") {
      const ai = state.aiConfig;
      return `
        <div class="card">
          ${tabs}
          <div class="ai-panel">
            <div style="font-weight:700; color:#312e81; margin-bottom:4px;">✨ Tích hợp AI API sinh câu hỏi bám sát YCCĐ cho cả 8 môn GDPT 2018</div>
            <div style="font-size:12.5px; color:#3730a3;">
              API Key lưu cục bộ trên trình duyệt (<code>localStorage</code>) và gọi trực tiếp tới Google Gemini hoặc OpenAI/OpenRouter.
              Hỗ trợ đủ 4 dạng TNKQ (NLC, Đ/S, Điền khuyết, Trả lời ngắn) + Tự luận chuẩn CV 7991, CV 3175 &amp; Sở GD&amp;ĐT Đắk Lắk.
            </div>
          </div>

          <div class="grid-2">
            <div>
              <div class="form-group">
                <label class="form-label">Nhà cung cấp AI API</label>
                <select class="select" id="aiProvider">
                  <option value="gemini" ${ai.provider === "gemini" ? "selected" : ""}>Google Gemini API (Khuyên dùng – hỗ trợ JSON chuẩn)</option>
                  <option value="openai" ${ai.provider === "openai" ? "selected" : ""}>OpenAI / OpenRouter / Máy chủ tương thích OpenAI</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">API Key</label>
                <div style="display:flex; gap:6px;">
                  <input type="password" class="input" id="aiApiKey" value="${esc(ai.apiKey || "")}" placeholder="${ai.provider === "gemini" ? "AIzaSy..." : "sk-..."}" />
                  <button class="btn btn-outline btn-sm" type="button" id="btnToggleKey">👁️</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Tên mô hình (Model)</label>
                <input class="input" id="aiModel" value="${esc(ai.model || "gemini-2.5-flash")}" />
              </div>
              ${ai.provider === "openai" ? `<div class="form-group"><label class="form-label">API Endpoint (URL)</label><input class="input" id="aiEndpoint" value="${esc(ai.endpoint || "https://api.openai.com/v1/chat/completions")}" /></div>` : ""}
            </div>

            <div>
              <div class="form-group">
                <label class="form-label">Ngữ cảnh địa phương / Chỉ dẫn sư phạm mặc định gửi kèm Prompt AI</label>
                <textarea class="textarea" id="aiLocalContext" style="min-height:130px;">${esc(ai.localContext || "")}</textarea>
              </div>
              <div id="aiTestResult" style="font-size:12.5px; margin-top:6px;"></div>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-top:1px solid var(--border); padding-top:14px; margin-top:8px;">
            <div style="display:flex; gap:8px;">
              <button class="btn btn-outline" id="btnTestAI">🔌 Kiểm tra kết nối AI API</button>
              <button class="btn btn-ai" id="btnTryAIFromConfig">✨ Mở trình sinh câu hỏi AI ngay</button>
            </div>
            <button class="btn btn-primary" id="btnSaveAIConfig">✓ Lưu cấu hình AI</button>
          </div>
        </div>
      `;
    }

    const sc = state.school;
    return `
      <div class="card">
        ${tabs}
        <div class="grid-2">
          <div>
            <h3 class="card-title" style="margin-bottom:12px;">Thông tin hiển thị trên tiêu đề Ma trận &amp; Đề kiểm tra</h3>
            <div class="form-group"><label class="form-label">Cơ quan chủ quản</label><input class="input" id="cfgAuthority" value="${esc(sc.authority)}" /></div>
            <div class="form-group"><label class="form-label">Tên Trường THCS</label><input class="input" id="cfgSchoolName" value="${esc(sc.schoolName)}" /></div>
            <div class="form-group"><label class="form-label">Tổ chuyên môn / Hội đồng</label><input class="input" id="cfgDepartment" value="${esc(sc.department)}" /></div>
            <div class="form-group"><label class="form-label">Năm học</label><input class="input" id="cfgYear" value="${esc(sc.academicYear)}" /></div>
          </div>
          <div>
            <h3 class="card-title" style="margin-bottom:12px;">Nhân sự kí duyệt &amp; Chuẩn hiển thị Sở GD&amp;ĐT Đắk Lắk</h3>
            <div class="form-group"><label class="form-label">Giáo viên ra đề</label><input class="input" id="cfgTeacher" value="${esc(sc.teacherName)}" /></div>
            <div class="form-group"><label class="form-label">Tổ trưởng chuyên môn</label><input class="input" id="cfgDeptHead" value="${esc(sc.deptHeadName)}" /></div>
            <div class="form-group"><label class="form-label">Đại diện Ban Giám hiệu</label><input class="input" id="cfgPrincipal" value="${esc(sc.principalName)}" /></div>
            <div class="form-group">
              <label class="form-label">Thuật ngữ mức độ nhận thức</label>
              <select class="select" id="cfgLevelMode">
                <option value="daklak" ${sc.levelLabelMode === "daklak" ? "selected" : ""}>Nhận biết – Thông hiểu – Vận dụng (Chuẩn Sở Đắk Lắk)</option>
                <option value="cv7991" ${sc.levelLabelMode === "cv7991" ? "selected" : ""}>Biết – Hiểu – Vận dụng (Nguyên mẫu Phụ lục CV 7991)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Quy tắc tính điểm câu Đúng – Sai (4 ý = 1,0 điểm)</label>
              <select class="select" id="cfgTfMode">
                <option value="progressive" ${sc.tfScoringMode === "progressive" ? "selected" : ""}>Lũy tiến chuẩn Bộ GD (0,1 – 0,25 – 0,5 – 1,0đ)</option>
                <option value="equal" ${sc.tfScoringMode === "equal" ? "selected" : ""}>Chia đều THCS (0,25đ/ý)</option>
              </select>
            </div>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-top:1px solid var(--border); padding-top:14px; margin-top:8px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline" id="btnExportBackup">💾 Sao lưu toàn trường (.json)</button>
            <label class="btn btn-outline" style="cursor:pointer;">📂 Khôi phục (.json)<input type="file" id="inpImportBackup" accept=".json" style="display:none;" /></label>
            <button class="btn btn-danger" id="btnResetDemo">Khôi phục bản mẫu</button>
          </div>
          <button class="btn btn-primary" id="btnSaveSettings">✓ Lưu cấu hình nhà trường</button>
        </div>
      </div>
    `;
  }

  // ==================== MODALS: QUICK API KEY & USER GUIDE ====================
  function sanitizeApiKeyInput(raw) {
    return String(raw || "")
      .trim()
      .replace(/^["'`]+|["'`]+$/g, "")
      .trim()
      .replace(/^(?:GEMINI_API_KEY|API_KEY|Bearer|key)\s*[:=]?\s*/i, "")
      .replace(/^["'`]+|["'`]+$/g, "")
      .replace(/\s+/g, "");
  }

  function openQuickApiKeyModal() {
    const existingKey = sanitizeApiKeyInput(state.aiConfig.apiKey || localStorage.getItem("gemini_api_key") || "");
    const hasKey = Boolean(existingKey);

    openModal(
      "Nhập Gemini API Key Cá Nhân",
      `
        <div class="api-info-card">
          API key của bạn chỉ được lưu trữ cục bộ trên trình duyệt này
          (<code>localStorage["gemini_api_key"]</code>) để phục vụ các lần gọi Gemini AI của chính bạn.
          Hỗ trợ cả định dạng <code>AIza...</code> và <code>AQ....</code> (tự động làm sạch ngoặc kép, tiền tố và khoảng trắng thừa khi sao chép).
        </div>

        <div class="api-guide-card">
          <div style="font-weight:700; color:#92400e; margin-bottom:3px;">Hướng dẫn lấy Gemini API key miễn phí:</div>
          <div>
            Chưa có key? <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Bấm vào đây để mở trang Google AI Studio ↗</a>
            → đăng nhập bằng tài khoản Google → bấm <b>'Create API key'</b> → sao chép key và dán vào ô này.
          </div>
        </div>

        <div class="form-group" style="margin-bottom:8px;">
          <label class="form-label" style="font-size:11.5px; letter-spacing:0.03em; text-transform:uppercase; color:#334155;">GEMINI API KEY:</label>
          <input type="text" class="api-key-input" id="qApiKeyInput" value="${esc(existingKey)}" placeholder="Nhập Gemini API key của bạn (hỗ trợ cả AIza... và AQ....)" autocomplete="off" spellcheck="false" />
        </div>

        <div id="qApiTestStatus" style="min-height:20px; font-size:12.5px;"></div>
      `,
      `
        ${hasKey ? `<button type="button" class="link-btn" id="qApiClearBtn" style="margin-right:auto; color:#dc2626; font-size:12.5px;">Xoá key</button>` : ""}
        <button type="button" class="btn btn-api-test" id="qApiTestOnlyBtn">↻ Kiểm tra key</button>
        <button type="button" class="btn btn-api-cancel" id="qApiCloseBtn">Hủy</button>
        <button type="button" class="btn btn-api-save" id="qApiSaveTestBtn">✓ Lưu &amp; kiểm tra</button>
      `
    );

    const dlg = document.getElementById("modalDialog");
    if (dlg) dlg.classList.add("api-key-modal");
    const titleEl = document.getElementById("modalTitle");
    if (titleEl) {
      titleEl.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg><span>Nhập Gemini API Key Cá Nhân</span>`;
    }

    const keyInp = document.getElementById("qApiKeyInput");
    const statusEl = document.getElementById("qApiTestStatus");
    setTimeout(() => { if (keyInp) keyInp.focus(); }, 40);

    const buildGeminiCfg = (cleanKey) => ({
      ...state.aiConfig,
      provider: "gemini",
      model: (state.aiConfig.provider === "gemini" && state.aiConfig.model) ? state.aiConfig.model : "gemini-2.5-flash",
      apiKey: cleanKey
    });

    document.getElementById("qApiCloseBtn").addEventListener("click", closeModal);

    const clearBtn = document.getElementById("qApiClearBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.aiConfig.apiKey = "";
        try { localStorage.removeItem("gemini_api_key"); } catch {}
        saveState();
        closeModal();
        showToast("Đã xoá Gemini API key khỏi trình duyệt.", "info");
        render();
      });
    }

    // Kiểm tra key chưa cần đóng hộp thoại
    document.getElementById("qApiTestOnlyBtn").addEventListener("click", async () => {
      const cleaned = sanitizeApiKeyInput(keyInp.value);
      keyInp.value = cleaned;
      if (!cleaned) {
        statusEl.innerHTML = `<span class="badge badge-red">Vui lòng dán Gemini API key trước khi kiểm tra.</span>`;
        return;
      }
      const btn = document.getElementById("qApiTestOnlyBtn");
      btn.disabled = true;
      btn.textContent = "⏳ Đang kiểm tra...";
      statusEl.innerHTML = `<span class="badge badge-blue">⏳ Đang kiểm tra kết nối Google Gemini...</span>`;
      try {
        const msg = await AIGenerator.testConnection(buildGeminiCfg(cleaned));
        statusEl.innerHTML = `<span class="badge badge-green">✓ ${esc(msg)}</span>`;
      } catch (err) {
        statusEl.innerHTML = `<div style="background:var(--red-soft); color:var(--red); padding:7px 10px; border-radius:7px; font-size:12px;"><b>✕ Key chưa hợp lệ hoặc hết hạn mức:</b> ${esc(err.message)}</div>`;
      } finally {
        btn.disabled = false;
        btn.textContent = "↻ Kiểm tra key";
      }
    });

    // Lưu & kiểm tra
    document.getElementById("qApiSaveTestBtn").addEventListener("click", async () => {
      const cleaned = sanitizeApiKeyInput(keyInp.value);
      keyInp.value = cleaned;
      if (!cleaned) {
        statusEl.innerHTML = `<span class="badge badge-red">Vui lòng dán Gemini API key trước khi lưu.</span>`;
        return;
      }
      const cfg = buildGeminiCfg(cleaned);
      state.aiConfig = cfg;
      try { localStorage.setItem("gemini_api_key", cleaned); } catch {}
      saveState();

      const btn = document.getElementById("qApiSaveTestBtn");
      btn.disabled = true;
      btn.textContent = "⏳ Đang kiểm tra...";
      statusEl.innerHTML = `<span class="badge badge-blue">✓ Đã lưu cục bộ · Đang kiểm tra kết nối Gemini...</span>`;
      try {
        const msg = await AIGenerator.testConnection(cfg);
        statusEl.innerHTML = `<span class="badge badge-green">✓ ${esc(msg)}</span>`;
        showToast(msg, "success");
        setTimeout(() => { closeModal(); render(); }, 650);
      } catch (err) {
        statusEl.innerHTML = `<div style="background:var(--red-soft); color:var(--red); padding:7px 10px; border-radius:7px; font-size:12px;"><b>Đã lưu key cục bộ, nhưng kiểm tra báo lỗi:</b> ${esc(err.message)}</div>`;
        btn.disabled = false;
        btn.textContent = "✓ Lưu & kiểm tra";
        render();
      }
    });
  }

  function openUserGuideModal() {
    const tabContent = {
      steps: `
        <div class="guide-section">
          <h4>1. Chuẩn bị API key</h4>
          <ul>
            <li>Bấm nút <b>Nhập API key</b> ngay trên thanh công cụ Xưởng ra đề, dán <b>Gemini API key</b> (hoặc OpenAI key) của thầy/cô rồi bấm <b>Lưu &amp; Kiểm tra key</b>.</li>
            <li>Key chỉ lưu trên trình duyệt đang dùng (<code>localStorage</code>). <b>Không gửi key qua Zalo, Facebook hay bình luận công khai.</b></li>
            <li>Chưa có key thì bấm liên kết <b>Google AI Studio</b> trong hộp nhập key, đăng nhập Google, chọn <b>Create API key</b> rồi sao chép dán về app. (Nếu chưa nhập key, app vẫn chạy đầy đủ bằng Ngân hàng câu hỏi &amp; chế độ Mô phỏng).</li>
          </ul>
        </div>
        <div class="guide-section">
          <h4>2. Thiết lập Ma trận đề kiểm tra</h4>
          <ul>
            <li>Chọn <b>Khối lớp (6–9)</b>, <b>Môn học (8 môn GDPT 2018 KNTT)</b>, <b>Kỳ thi</b>, <b>Hệ số điểm (0.25đ / ý)</b> và <b>Thời gian</b> ở hàng trên cùng.</li>
            <li>Chọn <b>Mẫu phân bổ Trắc nghiệm / Tự luận</b> (70%–30% chuẩn, 60%–40%, 50%–50%) hoặc chọn <b>Khác</b> để tự nhập phần trăm (tổng hai phần luôn bằng 100%).</li>
            <li>Tick đúng các dạng Trắc nghiệm muốn dùng trong mục <b>Trắc nghiệm: 4/4 dạng (NLC, Đ/S, ĐK, TLN)</b> và nút bật/tắt <b>Tự luận</b>. Dạng không tick sẽ không xuất hiện trong ma trận, đặc tả và đề.</li>
            <li>Ở panel <b>YÊU CẦU CẦN ĐẠT</b> bên trái, chọn Chủ đề/Bài học theo PPCT và chỉnh trực tiếp số câu theo 3 mức <b>Nhận biết – Thông hiểu – Vận dụng</b>; kiểm tra thanh báo đạt chuẩn <b>10,0 điểm</b> trước khi tạo đề.</li>
          </ul>
        </div>
        <div class="guide-section">
          <h4>3. Tạo đề thi bằng AI, Trộn mã &amp; Xuất Word</h4>
          <ul>
            <li>Bấm <b>Xem mẫu Ma trận &amp; Đặc tả</b> hoặc <b>Tải Ma trận &amp; Đặc tả (Word)</b> để rà soát hoặc xuất nhanh tệp <code>.doc</code> chuẩn khổ A4 Times New Roman.</li>
            <li>Bấm nút xanh <b>Tạo đề thi bằng AI</b> để sinh trọn bộ đề bám sát YCCĐ; câu điền khuyết ở đề học sinh chỉ hiển thị chỗ trống, đáp án nằm trong Hướng dẫn chấm.</li>
            <li>Chuyển sang tab <b>4. Trộn mã &amp; Xuất Word A4</b> để tạo <b>1–4 mã đề</b> tự động đảo thứ tự câu/đáp án phần trắc nghiệm và xuất trọn bộ 4 hồ sơ (có đủ 3 ô kí duyệt: <i>Người ra đề – Tổ trưởng chuyên môn – Ban Giám hiệu</i>).</li>
          </ul>
        </div>
        <div class="guide-section">
          <h4>4. AI map câu hỏi có sẵn, Đưa đề mẫu lên app &amp; Lịch sử tạo đề</h4>
          <ul>
            <li><b>Đưa câu hỏi có sẵn (AI map):</b> Tải tệp <code>.docx/.doc/.txt/.json</code> hoặc dán danh sách câu hỏi — hệ thống tự phân dạng và gắn mã Bài học / YCCĐ để nhập vào Ngân hàng hoặc lắp thẳng vào đề.</li>
            <li><b>Đưa đề mẫu lên app:</b> Bóc tách đề kiểm tra mẫu của tổ/trường thành một hồ sơ đề hoàn chỉnh kèm ma trận tương ứng và lưu vào Lịch sử.</li>
            <li><b>Lịch sử tạo đề:</b> Mọi đề đã lưu/tạo xong đều nằm trong nút vàng <b>Lịch sử tạo đề</b> ở góc trên để mở lại, nhân bản hoặc xuất Word bất cứ lúc nào.</li>
          </ul>
        </div>
      `,
      standards: `
        <div class="guide-section">
          <h4>Chuẩn Ma trận &amp; Rào cứng thang điểm 10,00</h4>
          <ul>
            <li>Ma trận, Bản đặc tả, Đề kiểm tra và Hướng dẫn chấm bám sát <b>Thông tư 32/2018</b>, <b>Thông tư 22/2021</b>, <b>Công văn 7991/BGDĐT-GDTrH</b> và <b>Công văn 1498, 1853/SGDĐT-GDPT Sở GD&amp;ĐT Đắk Lắk</b>.</li>
            <li>Hệ thống tự cân đối số câu theo bội số điểm (0,25đ/ý) về đúng tổng <b>10,00 điểm</b> và cảnh báo đỏ ngay nếu tổng điểm bị thừa/thiếu khi giáo viên chỉnh tay.</li>
            <li>Quy tắc chấm câu Trắc nghiệm Đúng – Sai (4 ý = 1,0đ): hỗ trợ cả hai chế độ <b>Lũy tiến chuẩn Bộ GD (0,1 – 0,25 – 0,5 – 1,0đ)</b> và <b>Chia đều THCS (0,25đ/ý)</b> trong mục Cài đặt.</li>
          </ul>
        </div>
        <div class="guide-section">
          <h4>Chuẩn môn Tin học THCS (Trường PTDTBT THCS Nguyễn Khuyến)</h4>
          <ul>
            <li>Ma trận dùng đủ <b>Chủ đề A – G</b> và 5 thành phần năng lực đặc thù Tin học: <b>NLa</b> (sử dụng/quản lí CNTT), <b>NLb</b> (ứng xử môi trường số), <b>NLc</b> (giải quyết vấn đề), <b>NLd</b> (ứng dụng CNTT học/tự học), <b>NLe</b> (hợp tác môi trường số).</li>
            <li>Phân phối chuẩn <b>66 bài học KNTT (Lớp 6: 17 bài, Lớp 7: 16 bài, Lớp 8: 16 bài, Lớp 9: 17 bài)</b> khớp tuần PPCT và 4 mốc KTĐG (GHK1, CHK1, GHK2, CHK2) của Tổ Toán – Tin – KHTN – GDTC – CN.</li>
            <li><b>3 mức độ đánh giá:</b> <b>Nhận biết</b> = nhận ra/nêu lại/thao tác cơ bản; <b>Thông hiểu</b> = giải thích/phân biệt/so sánh/phân tích; <b>Vận dụng</b> = dùng kiến thức giải quyết tình huống, tạo sản phẩm thực tế.</li>
          </ul>
        </div>
      `,
      troubleshoot: `
        <div class="guide-section">
          <h4>Xử lí khi gặp lỗi</h4>
          <ul>
            <li><b>Key sai hoặc hết hạn:</b> Mở nút <b>Nhập/Đổi API key</b>, kiểm tra lại chuỗi key đã sao chép (không thừa dấu cách) hoặc tạo key mới trên Google AI Studio.</li>
            <li><b>Hết hạn mức (Quota / HTTP 429):</b> Chờ quota đặt lại sau vài phút, đổi sang model nhẹ hơn (<code>gemini-2.5-flash</code>) hoặc dùng API key của tài khoản Google khác còn hạn mức.</li>
            <li><b>Đổi máy hoặc xoá dữ liệu trình duyệt:</b> Lịch sử tạo đề và Ngân hàng câu hỏi lưu cục bộ trên trình duyệt sẽ mất nếu xoá cache — thầy/cô nên vào <b>Phê duyệt &amp; Cài đặt → Sao lưu toàn trường (.json)</b> định kì và xuất Word lưu riêng các đề quan trọng.</li>
            <li><b>Trang mở từ lâu bị cũ:</b> Nhấn <b>Ctrl + F5</b> để tải lại phiên bản mới nhất của ứng dụng.</li>
          </ul>
        </div>
        <div class="guide-section">
          <h4>Cam kết Quyền riêng tư</h4>
          <ul>
            <li>Toàn bộ <b>API key, Lịch sử tạo đề, Ngân hàng câu hỏi và Hồ sơ trường học</b> chỉ lưu trực tiếp trên trình duyệt của thầy/cô.</li>
            <li>Khi gọi sinh câu hỏi AI, trình duyệt gửi trực tiếp yêu cầu tới Google Gemini / OpenAI bằng chính API key của thầy/cô, không lưu trữ trên bất kì máy chủ trung gian nào.</li>
          </ul>
        </div>
      `
    };

    openModal(
      "❓ Hướng dẫn sử dụng EduExam THCS",
      `
        <div class="doc-tabs" style="margin-bottom:12px;">
          <button type="button" class="doc-tab active" data-guide-tab="steps">📘 Quy trình sử dụng (1–4)</button>
          <button type="button" class="doc-tab" data-guide-tab="standards">📐 Chuẩn Ma trận &amp; Tin học THCS</button>
          <button type="button" class="doc-tab" data-guide-tab="troubleshoot">🛠️ Xử lí lỗi &amp; Bảo mật</button>
        </div>
        <div id="guideTabBody" style="max-height:470px; overflow-y:auto;">${tabContent.steps}</div>
      `,
      `
        <button type="button" class="btn btn-soft" id="guideOpenApiBtn">🔑 Nhập API key ngay</button>
        <button type="button" class="btn btn-primary" id="guideCloseBtn">Đã hiểu</button>
      `
    );

    const dlg = document.getElementById("modalDialog");
    if (dlg) dlg.style.maxWidth = "860px";

    document.querySelectorAll("[data-guide-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-guide-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("guideTabBody").innerHTML = tabContent[btn.dataset.guideTab] || tabContent.steps;
      });
    });

    document.getElementById("guideCloseBtn").addEventListener("click", closeModal);
    document.getElementById("guideOpenApiBtn").addEventListener("click", () => {
      closeModal();
      openQuickApiKeyModal();
    });
  }

  // ==================== MODALS: 6 ACTION BAR TOOLS (HISTORY, MATRIX/SPEC, AI MAP, SAMPLE EXAM, FULL AI EXAM) ====================
  function openExamHistoryModal() {
    const lv = lvLabels();
    const listHtml = state.savedExams.length
      ? state.savedExams.map((ex) => {
          const sum = getExamSummary(ex);
          const st = STATUS_META[ex.status] || STATUS_META.draft;
          const exSubj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
          return `
            <div class="q-card" style="padding:11px 13px; margin-bottom:9px;">
              <div class="q-card-top" style="margin-bottom:4px;">
                <div class="q-meta">
                  <span class="badge badge-violet">${exSubj.icon} ${esc(exSubj.shortName)}</span>
                  <span class="badge badge-blue">Lớp ${ex.grade}</span>
                  <span style="font-weight:700;">${esc(ex.title)}</span>
                  <span class="badge ${st.badge}">${st.label}</span>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button class="btn btn-sm btn-primary hist-open-btn" data-id="${ex.id}">Mở đề</button>
                  <button class="btn btn-sm btn-outline hist-preview-btn" data-id="${ex.id}">Xem A4</button>
                  <button class="btn btn-sm btn-soft hist-clone-btn" data-id="${ex.id}">Nhân bản</button>
                  <button class="btn btn-sm btn-danger hist-del-btn" data-id="${ex.id}">Xoá</button>
                </div>
              </div>
              <div style="font-size:12px; color:var(--text-light);">
                🕒 ${esc(ex.updatedAt)} · <b>${MatrixEngine.fmtNum(sum.totalPoints)}đ</b> (${ex.tnPct ?? sum.tnkqPct}% TN – ${ex.tlPct ?? sum.essayPct}% TL) · ${lv.shortBiet}:${sum.byLevel.biet.pct}% / ${lv.shortHieu}:${sum.byLevel.hieu.pct}% / ${lv.shortVd}:${sum.byLevel.vandung.pct}% · ${ex.selectedLessonIds.length} bài KNTT
              </div>
            </div>
          `;
        }).join("")
      : `<div class="empty-state">Chưa có đề kiểm tra nào trong lịch sử.</div>`;

    openModal(
      `🕒 Lịch sử tạo đề kiểm tra (${state.savedExams.length} hồ sơ)`,
      `
        <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:10px;">
          Toàn bộ đề kiểm tra đã lưu, tạo bằng AI hoặc đưa đề mẫu lên ứng dụng của <b>${esc(state.school.schoolName)}</b>.
        </div>
        <div style="max-height:460px; overflow-y:auto;">${listHtml}</div>
      `,
      `<button class="btn btn-outline" id="histClose">Đóng</button><button class="btn btn-emerald" id="histSaveCurrent">💾 Lưu đề hiện tại vào lịch sử</button>`
    );

    document.getElementById("histClose").addEventListener("click", closeModal);
    document.getElementById("histSaveCurrent").addEventListener("click", () => {
      persistActiveExamToList(false);
      openExamHistoryModal();
    });
    document.querySelectorAll(".hist-open-btn").forEach((btn) => btn.addEventListener("click", () => {
      const found = state.savedExams.find((x) => x.id === btn.dataset.id);
      if (found) {
        state.activeExam = JSON.parse(JSON.stringify(found));
        state.activeSubjectId = state.activeExam.subjectId || "tinhoc";
        expandFirstTopicOfActive();
        state.view = "studio"; state.studioTab = "matrix";
        saveState(); closeModal(); render();
        showToast(`Đã mở lại hồ sơ: ${found.title}`, "success");
      }
    }));
    document.querySelectorAll(".hist-preview-btn").forEach((btn) => btn.addEventListener("click", () => {
      const found = state.savedExams.find((x) => x.id === btn.dataset.id);
      if (found) {
        state.activeExam = JSON.parse(JSON.stringify(found));
        state.activeSubjectId = state.activeExam.subjectId || "tinhoc";
        syncActiveExamAssembled();
        state.view = "studio"; state.studioTab = "preview"; state.previewDoc = "paper";
        saveState(); closeModal(); render();
      }
    }));
    document.querySelectorAll(".hist-clone-btn").forEach((btn) => btn.addEventListener("click", () => {
      const found = state.savedExams.find((x) => x.id === btn.dataset.id);
      if (found) {
        const clone = JSON.parse(JSON.stringify(found));
        clone.id = "EX-CLONE-" + Date.now();
        clone.title = found.title + " (Bản sao)";
        clone.status = "draft";
        clone.updatedAt = new Date().toLocaleString("vi-VN");
        state.savedExams.unshift(clone);
        saveState(); openExamHistoryModal();
        showToast("Đã nhân bản hồ sơ đề!", "success");
      }
    }));
    document.querySelectorAll(".hist-del-btn").forEach((btn) => btn.addEventListener("click", () => {
      if (!confirm("Xoá hồ sơ đề này khỏi lịch sử?")) return;
      state.savedExams = state.savedExams.filter((x) => x.id !== btn.dataset.id);
      saveState(); openExamHistoryModal();
      showToast("Đã xoá khỏi lịch sử.", "warn");
    }));
  }

  function downloadMatrixAndSpecWord() {
    const ex = state.activeExam;
    const lessons = getActiveSelectedLessons(ex);
    const sum = getExamSummary(ex);
    if (!lessons.length) {
      showToast("Vui lòng tích chọn ít nhất 1 bài học ở panel YCCĐ bên trái!", "warn");
      return;
    }
    const html = WordExporter.renderMatrixHtml(state.school, ex, lessons, ex.matrixRows, sum, ex.weights)
      + `<div class="page-break"></div>`
      + WordExporter.renderSpecHtml(state.school, ex, lessons, ex.matrixRows, sum);
    const filename = `MaTran_BanDacTa_${ex.subjectId}_Lop${ex.grade}_${ex.examTypeId}.doc`;
    WordExporter.downloadWordDoc(filename, html, true);
    showToast(`Đã tải file Word gộp Ma trận & Đặc tả: ${filename}`, "success");
  }

  function openMatrixSpecPreviewModal() {
    const ex = state.activeExam;
    const lessons = getActiveSelectedLessons(ex);
    const sum = getExamSummary(ex);
    if (!lessons.length) {
      showToast("Vui lòng tích chọn ít nhất 1 bài học ở panel YCCĐ bên trái!", "warn");
      return;
    }
    const matrixHtml = WordExporter.renderMatrixHtml(state.school, ex, lessons, ex.matrixRows, sum, ex.weights);
    const specHtml = WordExporter.renderSpecHtml(state.school, ex, lessons, ex.matrixRows, sum);

    openModal(
      `👁️ Xem mẫu Ma trận & Bản đặc tả – ${ex.title}`,
      `
        <div class="doc-tabs" style="margin-bottom:10px;">
          <button type="button" class="doc-tab active" data-ms-tab="both">Xem gộp cả 2 (Ma trận + Đặc tả)</button>
          <button type="button" class="doc-tab" data-ms-tab="matrix">1. Ma trận đề</button>
          <button type="button" class="doc-tab" data-ms-tab="spec">2. Bản đặc tả (YCCĐ)</button>
        </div>
        <div id="msPreviewContainer" class="a4-canvas" style="max-height:540px; overflow:auto; padding:12px;">
          <div class="a4-sheet landscape" style="margin-bottom:16px;">${matrixHtml}</div>
          <div class="a4-sheet landscape">${specHtml}</div>
        </div>
      `,
      `
        <button class="btn btn-outline" id="msClose">Đóng</button>
        <button class="btn btn-dock btn-dock-word" style="padding:7px 14px; font-size:12.5px;" id="msDownloadDoc">📄 Tải Ma trận &amp; Đặc tả (Word)</button>
      `
    );

    const dialog = document.getElementById("modalDialog");
    if (dialog) dialog.style.maxWidth = "1120px";
    const restoreModalWidth = () => { if (dialog) dialog.style.maxWidth = ""; closeModal(); };
    document.getElementById("msClose").addEventListener("click", restoreModalWidth);
    document.getElementById("msDownloadDoc").addEventListener("click", downloadMatrixAndSpecWord);

    document.querySelectorAll("[data-ms-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-ms-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const box = document.getElementById("msPreviewContainer");
        const mode = btn.dataset.msTab;
        if (mode === "matrix") box.innerHTML = `<div class="a4-sheet landscape">${matrixHtml}</div>`;
        else if (mode === "spec") box.innerHTML = `<div class="a4-sheet landscape">${specHtml}</div>`;
        else box.innerHTML = `<div class="a4-sheet landscape" style="margin-bottom:16px;">${matrixHtml}</div><div class="a4-sheet landscape">${specHtml}</div>`;
      });
    });
  }

  function openAiMapQuestionsModal() {
    const ex = state.activeExam;
    const subj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
    const allLessons = MatrixEngine.getLessonsForGrade(subj.id, ex.grade, ex.track, state.customPeriods, state.customYccd);
    const lv = lvLabels();
    const hasKey = Boolean((state.aiConfig.apiKey || "").trim());

    openModal(
      `☁️ Đưa câu hỏi có sẵn & Tự động gắn mã YCCĐ (AI map)`,
      `
        <div class="ai-panel" style="font-size:12.5px;">
          <b>Môn ${esc(subj.name)} Lớp ${ex.grade} (KNTT):</b> Tải tệp (<code>.docx</code>, <code>.doc</code>, <code>.txt</code>, <code>.json</code>) hoặc dán danh sách câu hỏi có sẵn của thầy/cô.
          Hệ thống sẽ tự động phân tách dạng câu hỏi (NLC, Đ/S, ĐK, TLN, Tự luận) và <b>AI map vào đúng Bài học, Mã YCCĐ, Mức độ nhận thức</b>.
          <div style="margin-top:4px;">Chế độ hiện tại: ${hasKey ? `<span class="badge badge-green">✓ AI API (${esc(state.aiConfig.model)})</span>` : `<span class="badge badge-amber">⚡ AI Map thông minh cục bộ (không cần API Key)</span>`}</div>
        </div>
        <div class="dropzone-box">
          <div style="font-weight:600; margin-bottom:6px;">📂 Tải tệp câu hỏi có sẵn (.docx, .doc, .txt, .json)</div>
          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
            <label class="btn btn-sm btn-primary" style="cursor:pointer;">Chọn tệp từ máy tính<input type="file" id="aiMapFileInput" accept=".docx,.doc,.txt,.json,.html,.md" style="display:none;" /></label>
            <button type="button" class="btn btn-sm btn-outline" id="btnAiMapLoadSample">📋 Nạp câu hỏi mẫu minh hoạ</button>
          </div>
          <div id="aiMapFileNote" style="font-size:11.5px; color:var(--text-light); margin-top:6px;">Hỗ trợ định dạng: Câu 1. ... A. ... B. ... C. ... D. ... Đáp án: A</div>
        </div>
        <div class="form-group">
          <label class="form-label">Hoặc dán trực tiếp nội dung câu hỏi có sẵn vào đây:</label>
          <textarea class="textarea" id="aiMapTextarea" style="min-height:135px;" placeholder="Câu 1. ...&#10;A. ...&#10;B. ...&#10;C. ...&#10;D. ...&#10;Đáp án: A"></textarea>
        </div>
        <div id="aiMapStatus" style="margin-bottom:8px;"></div>
        <div id="aiMapPreview"></div>
      `,
      `
        <button class="btn btn-outline" id="aiMapClose">Đóng</button>
        <button class="btn btn-dock btn-dock-aimap" style="padding:7px 15px; font-size:13px;" id="btnRunAiMap">✨ Phân tích &amp; AI Map vào YCCĐ</button>
      `
    );

    let mappedQuestions = [];

    const renderMappedPreview = () => {
      const box = document.getElementById("aiMapPreview");
      if (!mappedQuestions.length) {
        box.innerHTML = `<div class="empty-state">Chưa phát hiện câu hỏi hợp lệ. Hãy kiểm tra định dạng bắt đầu bằng "Câu 1." hoặc bấm "Nạp câu hỏi mẫu minh hoạ".</div>`;
        return;
      }
      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
          <b>Kết quả AI map (${mappedQuestions.length} câu hỏi):</b>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-emerald" id="btnCommitAiMapBank">💾 Nhập vào Ngân hàng</button>
            <button type="button" class="btn btn-sm btn-primary" id="btnCommitAiMapExam">⚡ Nhập kho &amp; Lắp vào đề hiện tại</button>
          </div>
        </div>
        <div class="table-wrap" style="max-height:260px; overflow-y:auto;">
          <table class="data-table" style="font-size:12px;">
            <thead>
              <tr><th style="width:28px;">✓</th><th>Nội dung câu hỏi</th><th style="width:110px;">Dạng</th><th style="width:190px;">Bài học &amp; Mã YCCĐ</th><th style="width:105px;">Mức độ</th></tr>
            </thead>
            <tbody>
              ${mappedQuestions.map((q, i) => `
                <tr>
                  <td><input type="checkbox" class="aimap-pick-cb" data-idx="${i}" checked /></td>
                  <td>${esc(q.content.slice(0, 125))}${q.content.length > 125 ? "..." : ""}</td>
                  <td><span class="badge badge-slate">${TYPE_LABELS[q.type] || q.type}</span></td>
                  <td>
                    <select class="select aimap-lesson-sel" data-idx="${i}" style="padding:3px 6px; font-size:11.5px;">
                      ${allLessons.map((l) => `<option value="${l.id}" data-yccd="${esc(l.yccdCode)}" ${l.id === q.lessonId ? "selected" : ""}>${esc(l.code)} [${esc(l.yccdCode)}]</option>`).join("")}
                    </select>
                  </td>
                  <td>
                    <select class="select aimap-level-sel" data-idx="${i}" style="padding:3px 6px; font-size:11.5px;">
                      <option value="biet" ${q.level === "biet" ? "selected" : ""}>${lv.biet}</option>
                      <option value="hieu" ${q.level === "hieu" ? "selected" : ""}>${lv.hieu}</option>
                      <option value="vandung" ${q.level === "vandung" ? "selected" : ""}>${lv.vandung}</option>
                    </select>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;

      document.querySelectorAll(".aimap-lesson-sel").forEach((sel) => sel.addEventListener("change", () => {
        const i = Number(sel.dataset.idx);
        mappedQuestions[i].lessonId = sel.value;
        mappedQuestions[i].yccdCode = sel.options[sel.selectedIndex]?.dataset?.yccd || "";
      }));
      document.querySelectorAll(".aimap-level-sel").forEach((sel) => sel.addEventListener("change", () => {
        mappedQuestions[Number(sel.dataset.idx)].level = sel.value;
      }));

      const collectPicked = () => Array.from(document.querySelectorAll(".aimap-pick-cb"))
        .filter((cb) => cb.checked)
        .map((cb) => mappedQuestions[Number(cb.dataset.idx)]);

      document.getElementById("btnCommitAiMapBank").addEventListener("click", () => {
        const picked = collectPicked();
        if (!picked.length) return;
        picked.forEach((q) => { q.status = state.role === "teacher" ? "pending" : "approved"; state.questionBank.unshift(q); });
        saveState(); closeModal();
        showToast(`Đã nhập ${picked.length} câu hỏi (đã gắn mã YCCĐ) vào Ngân hàng!`, "success");
        render();
      });

      document.getElementById("btnCommitAiMapExam").addEventListener("click", () => {
        const picked = collectPicked();
        if (!picked.length) return;
        picked.forEach((q) => {
          q.status = "approved";
          state.questionBank.unshift(q);
          if (q.lessonId && !ex.selectedLessonIds.includes(q.lessonId)) ex.selectedLessonIds.push(q.lessonId);
        });
        syncActiveExamAssembled();
        // Ưu tiên lắp trực tiếp các câu vừa map vào các ô cùng loại
        const usedIds = new Set();
        ["mcq", "tf", "fill", "short", "essay"].forEach((tKey) => {
          const slots = ex.assembled[tKey] || [];
          slots.forEach((slot) => {
            const candidate = picked.find((pq) => !usedIds.has(pq.id) && pq.type === tKey && (pq.lessonId === slot.lessonId || true));
            if (candidate) {
              ex.manualSelections = ex.manualSelections || {};
              ex.manualSelections[slot.slotKey] = JSON.parse(JSON.stringify(candidate));
              usedIds.add(candidate.id);
            }
          });
        });
        syncActiveExamAssembled();
        state.studioTab = "questions";
        saveState(); closeModal();
        showToast(`Đã nhập ${picked.length} câu vào Ngân hàng và lắp ${usedIds.size} câu vào đề hiện tại!`, "success");
        render();
      });
    };

    document.getElementById("aiMapClose").addEventListener("click", closeModal);
    document.getElementById("btnAiMapLoadSample").addEventListener("click", () => {
      document.getElementById("aiMapTextarea").value = AIImportTools.getSampleImportText(subj.id, ex.grade);
      showToast("Đã nạp bộ câu hỏi mẫu minh hoạ — bấm 'Phân tích & AI Map vào YCCĐ'!", "info");
    });
    document.getElementById("aiMapFileInput").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const txt = await AIImportTools.readUploadedFile(file);
        document.getElementById("aiMapTextarea").value = txt;
        document.getElementById("aiMapFileNote").textContent = `✓ Đã đọc tệp "${file.name}" (${txt.length} kí tự).`;
      } catch (err) {
        showToast(`Không đọc được tệp: ${err.message}`, "warn");
      }
    });
    document.getElementById("btnRunAiMap").addEventListener("click", async () => {
      const raw = document.getElementById("aiMapTextarea").value.trim();
      if (!raw) { showToast("Vui lòng chọn tệp hoặc dán nội dung câu hỏi trước!", "warn"); return; }
      const btn = document.getElementById("btnRunAiMap");
      const stEl = document.getElementById("aiMapStatus");
      btn.disabled = true;
      stEl.innerHTML = `<span class="badge badge-blue">⏳ Đang phân tích &amp; gắn mã bài học / YCCĐ...</span>`;
      try {
        const res = await AIImportTools.mapQuestionsWithAI(state.aiConfig, raw, { subjectId: subj.id, grade: ex.grade, lessons: allLessons, school: state.school });
        mappedQuestions = res.questions || [];
        stEl.innerHTML = res.mode === "api"
          ? `<span class="badge badge-green">✓ AI API đã phân tích &amp; map ${mappedQuestions.length} câu hỏi chuẩn YCCĐ!</span>`
          : `<span class="badge badge-violet">⚡ AI Map cục bộ đã phân tích &amp; gắn mã YCCĐ cho ${mappedQuestions.length} câu hỏi!</span>`;
        renderMappedPreview();
      } catch (err) {
        stEl.innerHTML = `<span class="badge badge-red">✕ Lỗi: ${esc(err.message)}</span>`;
      } finally {
        btn.disabled = false;
      }
    });
  }

  function openUploadSampleExamModal() {
    const ex = state.activeExam;
    const subj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
    const allLessons = MatrixEngine.getLessonsForGrade(subj.id, ex.grade, ex.track, state.customPeriods, state.customYccd);

    openModal(
      `📚 Đưa đề mẫu lên ứng dụng (${subj.name} Lớp ${ex.grade})`,
      `
        <div class="sgk-banner" style="margin-bottom:12px;">
          Tải lên đề kiểm tra mẫu của tổ/trường (<code>.docx</code>, <code>.doc</code>, <code>.txt</code>) hoặc dán nội dung đề mẫu để đưa thành một <b>Hồ sơ đề hoàn chỉnh trên ứng dụng</b> (tự động trích câu hỏi, lập Ma trận tương ứng và lưu vào <b>Lịch sử tạo đề</b>).
        </div>
        <div class="grid-2" style="gap:10px;">
          <div class="form-group">
            <label class="form-label">Tên đề mẫu đưa lên app</label>
            <input class="input" id="sampleExamTitle" value="Đề mẫu ${esc(ex.examTypeLabel)} – ${esc(subj.name)} ${ex.grade} (Trường Nguyễn Khuyến)" />
          </div>
          <div class="form-group">
            <label class="form-label">Thời gian làm bài (phút)</label>
            <input type="number" class="input" id="sampleExamDur" value="${ex.duration || 45}" min="15" max="120" />
          </div>
        </div>
        <div class="dropzone-box">
          <div style="font-weight:600; margin-bottom:6px;">📄 Chọn tệp đề kiểm tra mẫu (.docx, .doc, .txt)</div>
          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
            <label class="btn btn-sm btn-emerald" style="cursor:pointer;">Chọn tệp đề mẫu<input type="file" id="sampleExamFile" accept=".docx,.doc,.txt,.html,.json" style="display:none;" /></label>
            <button type="button" class="btn btn-sm btn-outline" id="btnFillSampleExam">📋 Nạp đề mẫu minh hoạ</button>
          </div>
          <div id="sampleExamFileNote" style="font-size:11.5px; color:var(--text-light); margin-top:6px;">Tự động bóc tách các phần Trắc nghiệm (NLC, Đ/S, ĐK, TLN) &amp; Tự luận</div>
        </div>
        <div class="form-group">
          <label class="form-label">Nội dung đề mẫu:</label>
          <textarea class="textarea" id="sampleExamText" style="min-height:145px;" placeholder="Dán toàn bộ đề kiểm tra mẫu vào đây hoặc tải tệp từ máy tính..."></textarea>
        </div>
        <div id="sampleExamStatus"></div>
      `,
      `
        <button class="btn btn-outline" id="sampleExamClose">Huỷ</button>
        <button class="btn btn-dock btn-dock-sample" style="padding:7px 16px; font-size:13px;" id="btnImportSampleExam">📚 Đưa đề mẫu lên ứng dụng</button>
      `
    );

    document.getElementById("sampleExamClose").addEventListener("click", closeModal);
    document.getElementById("btnFillSampleExam").addEventListener("click", () => {
      document.getElementById("sampleExamText").value = AIImportTools.getSampleImportText(subj.id, ex.grade);
      showToast("Đã nạp nội dung đề mẫu minh hoạ!", "info");
    });
    document.getElementById("sampleExamFile").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const txt = await AIImportTools.readUploadedFile(file);
        document.getElementById("sampleExamText").value = txt;
        document.getElementById("sampleExamFileNote").textContent = `✓ Đã tải "${file.name}" (${txt.length} kí tự).`;
      } catch (err) {
        showToast(`Không đọc được tệp: ${err.message}`, "warn");
      }
    });
    document.getElementById("btnImportSampleExam").addEventListener("click", () => {
      const raw = document.getElementById("sampleExamText").value.trim();
      if (!raw) { showToast("Vui lòng chọn tệp hoặc dán nội dung đề mẫu trước!", "warn"); return; }
      const title = document.getElementById("sampleExamTitle").value.trim() || `Đề mẫu ${subj.name} ${ex.grade}`;
      const duration = Number(document.getElementById("sampleExamDur").value) || 45;
      const parsed = AIImportTools.parseRawQuestions(raw, { subjectId: subj.id, grade: ex.grade, lessons: allLessons });
      if (!parsed.length) {
        document.getElementById("sampleExamStatus").innerHTML = `<span class="badge badge-red">Không phát hiện được câu hỏi nào (hãy đảm bảo câu hỏi bắt đầu bằng "Câu 1.", "Câu 2."...).</span>`;
        return;
      }

      // Tạo hồ sơ đề mới từ đề mẫu vừa đưa lên
      const newExam = JSON.parse(JSON.stringify(ex));
      newExam.id = "EX-SAMPLE-UP-" + Date.now();
      newExam.title = title;
      newExam.duration = duration;
      newExam.status = "draft";
      newExam.updatedAt = new Date().toLocaleString("vi-VN");
      newExam.history = [{ time: newExam.updatedAt, actor: `GV ${state.school.teacherName}`, action: `Đưa đề mẫu lên ứng dụng (${parsed.length} câu hỏi được trích xuất)` }];

      // Tạo ma trận khớp chính xác các câu trong đề mẫu
      const lessonIds = [...new Set(parsed.map((q) => q.lessonId).filter(Boolean))];
      if (lessonIds.length) newExam.selectedLessonIds = lessonIds;
      const newRows = {};
      newExam.selectedLessonIds.forEach((lid) => { newRows[lid] = MatrixEngine.createEmptyCell(); });

      const slotCounters = {};
      const manualSel = {};
      parsed.forEach((q) => {
        q.status = "approved";
        state.questionBank.unshift(q);
        const lid = q.lessonId || newExam.selectedLessonIds[0];
        if (!newRows[lid]) newRows[lid] = MatrixEngine.createEmptyCell();
        const t = q.type || "mcq";
        const lvKey = q.level || "biet";
        const k = `${lid}|${t}|${lvKey}`;
        const idx = slotCounters[k] || 0;
        slotCounters[k] = idx + 1;
        newRows[lid][t][lvKey] += 1;
        manualSel[`${lid}|${t}|${lvKey}|${idx}`] = JSON.parse(JSON.stringify(q));
      });

      newExam.matrixRows = newRows;
      newExam.manualSelections = manualSel;
      const presentTn = ["mcq", "tf", "fill", "short"].filter((t) => parsed.some((q) => q.type === t));
      if (presentTn.length) newExam.enabledTnTypes = presentTn;

      state.activeExam = newExam;
      syncActiveExamAssembled();
      persistActiveExamToList(true);
      state.studioTab = "preview";
      state.previewDoc = "paper";
      saveState(); closeModal();
      showToast(`Đã đưa đề mẫu "${title}" (${parsed.length} câu) lên ứng dụng & lưu vào Lịch sử!`, "success");
      render();
    });
  }

  function openCreateFullExamWithAIModal() {
    const ex = state.activeExam;
    const subj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
    const lessons = getActiveSelectedLessons(ex);
    const sum = getExamSummary(ex);
    const hasKey = Boolean((state.aiConfig.apiKey || "").trim());

    if (!lessons.length) {
      showToast("Hãy tích chọn ít nhất 1 bài học ở panel YCCĐ bên trái trước khi tạo đề!", "warn");
      return;
    }

    openModal(
      `✨ Tạo trọn bộ đề thi bằng AI theo Ma trận (${subj.name} ${ex.grade})`,
      `
        <div class="ai-panel">
          <div style="font-weight:700; color:#1e3a8a; margin-bottom:4px;">Cấu hình đề thi sẽ tạo tự động theo Ma trận hiện tại:</div>
          <div style="font-size:12.5px; color:#334155;">
            • <b>${esc(ex.title)}</b> · Thời gian: <b>${ex.duration} phút</b> · Tổng điểm: <b>${MatrixEngine.fmtNum(sum.totalPoints)}đ</b><br/>
            • Cơ cấu: <b>${sum.tnkqPct}% TNKQ – ${sum.essayPct}% Tự luận</b> · Tổng số câu: <b>${sum.totalQuestions} câu</b> từ <b>${lessons.length} bài học</b><br/>
            • Trạng thái AI: ${hasKey ? `<span class="badge badge-green">✓ Kết nối thật: ${esc(state.aiConfig.provider.toUpperCase())} (${esc(state.aiConfig.model)})</span>` : `<span class="badge badge-amber">Chưa cấu hình API Key – Sẽ dùng Kho + AI cục bộ chuẩn YCCĐ</span>`}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Chế độ tạo đề:</label>
          <select class="select" id="fullAiMode">
            <option value="smart_fill" selected>Kết hợp Ngân hàng trường + AI viết mới các câu còn thiếu (Nhanh &amp; chuẩn nhất)</option>
            <option value="all_fresh">AI viết mới hoàn toàn 100% câu hỏi trong đề theo YCCĐ chuẩn CT 2018</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Yêu cầu bổ sung cho AI (ngữ cảnh địa phương, độ khó, lưu ý sư phạm):</label>
          <textarea class="textarea" id="fullAiNote" style="min-height:70px;">${esc(state.aiConfig.localContext || "")}</textarea>
        </div>
        <div id="fullAiProgress"></div>
      `,
      `
        <button class="btn btn-outline" id="fullAiClose">Huỷ</button>
        ${!hasKey ? `<button class="btn btn-soft" id="fullAiGotoKey">⚙️ Nhập Gemini/OpenAI Key</button>` : ""}
        <button class="btn btn-dock btn-dock-aigen" style="padding:8px 20px; font-size:13.5px;" id="btnRunFullAiExam">✨ Bắt đầu tạo đề thi bằng AI</button>
      `
    );

    document.getElementById("fullAiClose").addEventListener("click", closeModal);
    const btnKey = document.getElementById("fullAiGotoKey");
    if (btnKey) btnKey.addEventListener("click", () => { closeModal(); state.view = "workflow"; state.workflowTab = "ai"; render(); });

    document.getElementById("btnRunFullAiExam").addEventListener("click", async () => {
      const btn = document.getElementById("btnRunFullAiExam");
      const prog = document.getElementById("fullAiProgress");
      const mode = document.getElementById("fullAiMode").value;
      const extraNote = document.getElementById("fullAiNote").value.trim() || "";

      btn.disabled = true;
      btn.textContent = "⏳ Đang tạo đề thi...";

      if (mode === "all_fresh") ex.manualSelections = {};
      syncActiveExamAssembled();

      const allSlots = [
        ...(ex.assembled.mcq || []),
        ...(ex.assembled.tf || []),
        ...(ex.assembled.fill || []),
        ...(ex.assembled.short || []),
        ...(ex.assembled.essay || [])
      ];

      const targets = mode === "all_fresh"
        ? allSlots
        : allSlots.filter((it) => it.question.isGenerated);

      let doneCount = 0;
      const lessonMap = new Map(lessons.map((l) => [l.id, l]));

      for (const slot of targets) {
        const lObj = lessonMap.get(slot.lessonId) || lessons[0];
        prog.innerHTML = `<div class="badge badge-blue">⏳ Đang sinh câu ${doneCount + 1}/${targets.length} (${esc(lObj.code)} · ${TYPE_LABELS[slot.question.type] || slot.question.type})...</div>`;
        try {
          let newQ;
          if (hasKey) {
            const arr = await AIGenerator.generateWithAPI(state.aiConfig, {
              lesson: lObj,
              grade: ex.grade,
              type: slot.question.type,
              level: slot.matrixLevel,
              count: 1,
              extraContext: extraNote,
              levelLabels: lvLabels(),
              school: state.school
            });
            newQ = arr[0];
          } else {
            newQ = AIGenerator.generateOfflineDemo({
              lesson: lObj,
              grade: ex.grade,
              type: slot.question.type,
              level: slot.matrixLevel,
              count: 1,
              extraContext: extraNote
            })[0];
          }
          ex.manualSelections = ex.manualSelections || {};
          ex.manualSelections[slot.slotKey] = newQ;
        } catch (err) {
          console.warn("Slot fallback:", err);
        }
        doneCount++;
      }

      // Cập nhật lịch sử & lưu thành phiên bản hoàn chỉnh
      ex.history = ex.history || [];
      ex.history.push({
        time: new Date().toLocaleString("vi-VN"),
        actor: hasKey ? `AI API (${state.aiConfig.model})` : "AI Studio (Kho + Mô phỏng)",
        action: `Tạo trọn bộ đề thi theo Ma trận (${allSlots.length} câu · ${targets.length} câu AI sinh mới)`
      });
      syncActiveExamAssembled();
      persistActiveExamToList(true);
      state.studioTab = "preview";
      state.previewDoc = "paper";
      saveState(); closeModal();
      showToast(`🎉 Đã tạo hoàn chỉnh đề thi (${allSlots.length} câu · ${MatrixEngine.fmtNum(sum.totalPoints)}đ) và lưu vào Lịch sử tạo đề!`, "success");
      render();
    });
  }

  // ==================== MODALS: SGK TOC & EXPORT ====================
  function openSgkTocModal() {
    const ex = state.activeExam;
    const subj = SUBJECTS[ex.subjectId || "tinhoc"] || SUBJECTS.tinhoc;
    const lessons = MatrixEngine.getLessonsForGrade(subj.id, ex.grade, ex.track, state.customPeriods, state.customYccd);

    const bodyHtml = `
      <div class="sgk-banner" style="margin-bottom:12px;">
        <b>${subj.icon} Kho SGK ${esc(subj.name)} Lớp ${ex.grade} – Kết nối tri thức với cuộc sống</b><br/>
        Đã trích xuất đầy đủ ${subj.grades[ex.grade].topics.length} Chủ đề · ${lessons.length} Bài học kèm mục chi tiết và YCCĐ 3 mức độ.
      </div>
      <div style="max-height:360px; overflow-y:auto; border:1px solid var(--border); border-radius:8px; padding:10px; background:#f8fafc;">
        ${lessons.map((l, i) => `
          <div style="margin-bottom:8px; padding-bottom:8px; border-bottom:1px solid #e2e8f0; font-size:12.5px;">
            <div style="font-weight:700; color:#1e3a8a;">${i + 1}. ${esc(l.code)}: ${esc(l.title)} <span style="color:#64748b; font-weight:500;">(${l.periods} tiết · ${esc(l.yccdCode)})</span></div>
            <div style="color:#78350f; margin-top:2px;">${(l.sections || []).map((s) => `• ${esc(s)}`).join(" &nbsp; ")}</div>
          </div>
        `).join("")}
      </div>
    `;

    openModal(
      `Kho SGK ${subj.name} 6–9 KNTT & Tải Mục lục`,
      bodyHtml,
      `
        <button class="btn btn-outline" id="tocClose">Đóng</button>
        <button class="btn btn-emerald" id="tocDownloadDoc">⬇️ Tải Mục lục &amp; YCCĐ chuẩn Word (.doc)</button>
      `
    );

    document.getElementById("tocClose").addEventListener("click", closeModal);
    document.getElementById("tocDownloadDoc").addEventListener("click", () => {
      const html = WordExporter.renderTocHtml(state.school, subj, ex.grade, lessons);
      WordExporter.downloadWordDoc(`MucLuc_YCCD_${subj.id}_Lop${ex.grade}_KNTT.doc`, html, true);
      showToast(`Đã tải Mục lục & YCCĐ ${subj.name} Lớp ${ex.grade} (.doc)!`, "success");
    });
  }

  // ==================== MODALS: EDIT YCCĐ ====================
  function openYccdEditorModal(subjectId, grade, lessonId) {
    const subj = SUBJECTS[subjectId] || activeSubject();
    const all = MatrixEngine.getLessonsForGrade(subj.id, grade, state.currTrack, state.customPeriods, state.customYccd);
    const lesson = all.find((l) => l.id === lessonId);
    if (!lesson) return;
    const lv = lvLabels();

    const bodyHtml = `
      <div style="background:var(--primary-soft); border:1px solid #bfdbfe; border-radius:8px; padding:10px 12px; margin-bottom:12px; font-size:12.5px; color:#1e3a8a;">
        <b>${subj.icon} ${esc(subj.name)} ${grade} – ${esc(lesson.code)}: ${esc(lesson.title)}</b> [${esc(lesson.yccdCode)}]<br/>
        Nhập mỗi Yêu cầu cần đạt trên <b>1 dòng riêng</b> theo đúng hướng dẫn Sở GD&amp;ĐT Đắk Lắk.
      </div>
      <div class="form-group"><label class="form-label">Mức độ ${lv.biet}</label><textarea class="textarea" id="ycBiet" style="min-height:85px;">${esc((lesson.yccd.biet || []).join("\n"))}</textarea></div>
      <div class="form-group"><label class="form-label">Mức độ ${lv.hieu}</label><textarea class="textarea" id="ycHieu" style="min-height:85px;">${esc((lesson.yccd.hieu || []).join("\n"))}</textarea></div>
      <div class="form-group"><label class="form-label">Mức độ ${lv.vandung}</label><textarea class="textarea" id="ycVandung" style="min-height:85px;">${esc((lesson.yccd.vandung || []).join("\n"))}</textarea></div>
    `;

    openModal(
      `Hiệu chỉnh câu chữ YCCĐ (${lesson.yccdCode}) – Sở GD&ĐT Đắk Lắk`,
      bodyHtml,
      `<button class="btn btn-outline" id="ycResetOne">Khôi phục gốc</button><button class="btn btn-outline" id="ycCancel">Huỷ</button><button class="btn btn-primary" id="ycSave">Lưu hiệu chỉnh</button>`
    );

    const parseLines = (txt) => txt.split("\n").map((x) => x.trim()).filter(Boolean);
    document.getElementById("ycCancel").addEventListener("click", closeModal);
    document.getElementById("ycResetOne").addEventListener("click", () => {
      delete state.customYccd[lessonId]; saveState(); closeModal();
      showToast("Đã khôi phục câu chữ YCCĐ gốc.", "info"); render();
    });
    document.getElementById("ycSave").addEventListener("click", () => {
      const biet = parseLines(document.getElementById("ycBiet").value);
      const hieu = parseLines(document.getElementById("ycHieu").value);
      const vandung = parseLines(document.getElementById("ycVandung").value);
      if (!biet.length && !hieu.length && !vandung.length) { showToast("Cần ít nhất 1 dòng YCCĐ.", "warn"); return; }
      state.customYccd[lessonId] = { biet, hieu, vandung };
      saveState(); closeModal();
      showToast(`Đã lưu hiệu chỉnh YCCĐ (${lesson.yccdCode})!`, "success"); render();
    });
  }

  // ==================== MODALS: AI GENERATOR, QUESTION, SWAP, REVIEW ====================
  function openAIGeneratorModal(presetOpts = {}) {
    const initSubjId = presetOpts.subjectId || state.activeSubjectId || "tinhoc";
    const initGrade = presetOpts.grade || state.activeExam.grade || 6;
    const initLessonId = presetOpts.lessonId || "";
    const initType = presetOpts.type || (initSubjId === "nguvan" ? "essay" : "mcq");
    const initLevel = presetOpts.level || "hieu";
    const lv = lvLabels();
    const hasKey = Boolean((state.aiConfig.apiKey || "").trim());

    const getAllLessons = (sId, g) => {
      const a = MatrixEngine.getLessonsForGrade(sId, Number(g), "a", state.customPeriods, state.customYccd);
      const b = MatrixEngine.getLessonsForGrade(sId, Number(g), "b", state.customPeriods, state.customYccd);
      const map = new Map();
      [...a, ...b].forEach((l) => map.set(l.id, l));
      return Array.from(map.values());
    };
    const buildLessonOpts = (sId, g, selId) => getAllLessons(sId, g).map((l) =>
      `<option value="${l.id}" ${l.id === selId ? "selected" : ""}>${l.subDiscipline ? `[${esc(l.subDiscipline)}] ` : ""}${esc(l.code)}: ${esc(l.title)} [${esc(l.yccdCode)}]</option>`
    ).join("");

    const bodyHtml = `
      <div class="ai-panel" style="font-size:12.5px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span><b>Trạng thái AI API:</b> ${hasKey ? `<span class="badge badge-green">✓ ${esc(state.aiConfig.provider.toUpperCase())} (${esc(state.aiConfig.model)})</span>` : `<span class="badge badge-amber">Chưa nhập API Key (có thể chạy Mô phỏng hoặc cấu hình Key)</span>`}</span>
          <button class="btn btn-sm btn-outline" id="aiModalGotoConfig">⚙️ Cấu hình Key</button>
        </div>
      </div>
      <div class="grid-3" style="gap:10px;">
        <div class="form-group"><label class="form-label">Môn học</label><select class="select" id="aiGenSubject">${SUBJECT_LIST.map((s) => `<option value="${s.id}" ${initSubjId === s.id ? "selected" : ""}>${s.icon} ${esc(s.name)}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Khối lớp</label><select class="select" id="aiGenGrade">${[6, 7, 8, 9].map((g) => `<option value="${g}" ${Number(initGrade) === g ? "selected" : ""}>Lớp ${g}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Số câu sinh</label><select class="select" id="aiGenCount">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${n === 2 ? "selected" : ""}>${n} câu</option>`).join("")}</select></div>
      </div>
      <div class="form-group"><label class="form-label">Bài học KNTT &amp; Mã YCCĐ</label><select class="select" id="aiGenLesson">${buildLessonOpts(initSubjId, initGrade, initLessonId)}</select></div>
      <div id="aiYccdPreviewBox" style="background:var(--surface-alt); border:1px solid var(--border); border-radius:8px; padding:8px 11px; margin-bottom:12px; font-size:12px; color:var(--text-muted);"></div>
      <div class="grid-2" style="gap:10px;">
        <div class="form-group"><label class="form-label">Dạng câu hỏi</label><select class="select" id="aiGenType">${Object.entries(TYPE_LABELS).map(([k, v]) => `<option value="${k}" ${initType === k ? "selected" : ""}>${v}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Mức độ</label><select class="select" id="aiGenLevel"><option value="biet" ${initLevel === "biet" ? "selected" : ""}>${lv.biet}</option><option value="hieu" ${initLevel === "hieu" ? "selected" : ""}>${lv.hieu}</option><option value="vandung" ${initLevel === "vandung" ? "selected" : ""}>${lv.vandung}</option></select></div>
      </div>
      <div class="form-group"><label class="form-label">Ngữ cảnh bổ sung</label><input class="input" id="aiGenContext" value="${esc(state.aiConfig.localContext || "")}" /></div>
      <div id="aiGenStatus" style="margin-bottom:10px;"></div>
      <div id="aiGenResults"></div>
    `;

    openModal(
      "✨ Trợ lý AI sinh câu hỏi chuẩn CT 2018 từ YCCĐ",
      bodyHtml,
      `<button class="btn btn-outline" id="aiGenClose">Đóng</button><button class="btn btn-soft" id="aiGenRunDemo">⚡ Chạy Mô phỏng (không cần Key)</button><button class="btn btn-ai" id="aiGenRunReal">✨ Sinh bằng AI API</button>`
    );

    let generatedBuffer = [];
    const refreshYccdPreview = () => {
      const sId = document.getElementById("aiGenSubject").value;
      const g = Number(document.getElementById("aiGenGrade").value);
      const lid = document.getElementById("aiGenLesson").value;
      const lvl = document.getElementById("aiGenLevel").value;
      const lesson = getAllLessons(sId, g).find((l) => l.id === lid);
      const box = document.getElementById("aiYccdPreviewBox");
      if (!lesson) { box.innerHTML = ""; return; }
      const lines = lesson.yccd[lvl] || [];
      box.innerHTML = `<div><b>YCCĐ đang nạp vào AI (${esc(lesson.yccdCode)} · Mức ${lv[lvl]}):</b></div><ul style="margin:4px 0 0; padding-left:18px;">${lines.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    };

    const renderGeneratedList = (items) => {
      generatedBuffer = items;
      const box = document.getElementById("aiGenResults");
      const letters = ["A", "B", "C", "D"];
      const subLetters = ["a", "b", "c", "d"];
      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <b>Kết quả AI sinh ra (${items.length} câu):</b>
          <button class="btn btn-sm btn-emerald" id="btnSaveAiResults">💾 Lưu vào Ngân hàng</button>
        </div>
        ${items.map((q, i) => `
          <div class="q-card" style="padding:10px 12px; margin-bottom:8px;">
            <label style="display:flex; align-items:flex-start; gap:8px; cursor:pointer;">
              <input type="checkbox" class="ai-pick-cb" data-idx="${i}" checked style="margin-top:3px;" />
              <div style="flex:1; font-size:13px;">
                <div style="font-weight:600; margin-bottom:4px;">Câu ${i + 1}: ${WordExporter.nl2br(q.content)}</div>
                ${q.type === "mcq" ? `<div class="q-options">${q.options.map((o, oi) => `<div class="q-opt ${oi === q.answer ? "correct" : ""}"><b>${letters[oi]}.</b> ${esc(o)}</div>`).join("")}</div>` : ""}
                ${q.type === "tf" ? `<div>${q.statements.map((st, si) => `<div><b>${subLetters[si]})</b> ${esc(st.text)} — <b>${st.correct ? "Đúng" : "Sai"}</b></div>`).join("")}</div>` : ""}
                ${(q.type === "short" || q.type === "fill") ? `<div style="color:var(--emerald);"><b>Đáp án:</b> ${esc(q.answerText)} ${esc(q.unit || "")}</div>` : ""}
                ${q.type === "essay" ? `<div style="color:var(--text-muted); font-size:12px;"><b>Biểu điểm:</b> ${WordExporter.nl2br(q.rubric || "")}</div>` : ""}
              </div>
            </label>
          </div>
        `).join("")}
      `;
      document.getElementById("btnSaveAiResults").addEventListener("click", () => {
        const picked = Array.from(document.querySelectorAll(".ai-pick-cb")).filter((cb) => cb.checked).map((cb) => generatedBuffer[Number(cb.dataset.idx)]);
        if (!picked.length) return;
        picked.forEach((q) => { q.status = state.role === "teacher" ? "pending" : "approved"; state.questionBank.unshift(q); });
        saveState(); closeModal(); showToast(`Đã lưu ${picked.length} câu hỏi AI vào Ngân hàng!`, "success"); render();
      });
    };

    const runGeneration = async (useRealApi) => {
      const sId = document.getElementById("aiGenSubject").value;
      const g = Number(document.getElementById("aiGenGrade").value);
      const lid = document.getElementById("aiGenLesson").value;
      const type = document.getElementById("aiGenType").value;
      const level = document.getElementById("aiGenLevel").value;
      const count = Number(document.getElementById("aiGenCount").value) || 2;
      const extraContext = document.getElementById("aiGenContext").value.trim();
      const lesson = getAllLessons(sId, g).find((l) => l.id === lid);
      if (!lesson) return;
      const statusEl = document.getElementById("aiGenStatus");
      if (!useRealApi) {
        const demoItems = AIGenerator.generateOfflineDemo({ lesson, grade: g, type, level, count, extraContext });
        statusEl.innerHTML = `<div class="badge badge-violet">⚡ Đã sinh ${demoItems.length} câu ở chế độ Mô phỏng.</div>`;
        renderGeneratedList(demoItems);
        return;
      }
      const btnReal = document.getElementById("aiGenRunReal");
      btnReal.disabled = true;
      statusEl.innerHTML = `<div class="badge badge-blue">⏳ Đang gọi AI API...</div>`;
      try {
        const items = await AIGenerator.generateWithAPI(state.aiConfig, { lesson, grade: g, type, level, count, extraContext, levelLabels: lv, school: state.school });
        statusEl.innerHTML = `<div class="badge badge-green">✓ AI API đã sinh thành công ${items.length} câu!</div>`;
        renderGeneratedList(items);
      } catch (err) {
        statusEl.innerHTML = `<div style="background:var(--red-soft); color:var(--red); padding:8px; border-radius:8px; font-size:12.5px;"><b>Lỗi:</b> ${esc(err.message)}</div>`;
      } finally { btnReal.disabled = false; }
    };

    refreshYccdPreview();
    const onSubjOrGradeChange = () => {
      const sId = document.getElementById("aiGenSubject").value;
      const g = document.getElementById("aiGenGrade").value;
      document.getElementById("aiGenLesson").innerHTML = buildLessonOpts(sId, g, "");
      refreshYccdPreview();
    };
    document.getElementById("aiGenSubject").addEventListener("change", onSubjOrGradeChange);
    document.getElementById("aiGenGrade").addEventListener("change", onSubjOrGradeChange);
    document.getElementById("aiGenLesson").addEventListener("change", refreshYccdPreview);
    document.getElementById("aiGenLevel").addEventListener("change", refreshYccdPreview);
    document.getElementById("aiGenClose").addEventListener("click", closeModal);
    document.getElementById("aiGenRunDemo").addEventListener("click", () => runGeneration(false));
    document.getElementById("aiGenRunReal").addEventListener("click", () => runGeneration(true));
    document.getElementById("aiModalGotoConfig").addEventListener("click", () => { closeModal(); state.view = "workflow"; state.workflowTab = "ai"; render(); });
  }

  function openQuestionModal(existingQ = null, onSaveCallback = null) {
    const lv = lvLabels();
    const q = existingQ ? JSON.parse(JSON.stringify(existingQ)) : {
      id: "Q-CUSTOM-" + Math.floor(1000 + Math.random() * 9000),
      subjectId: state.activeSubjectId || "tinhoc",
      grade: state.activeExam.grade || 6,
      lessonId: "", yccdCode: "",
      type: state.activeSubjectId === "nguvan" ? "essay" : "mcq",
      level: "biet", status: state.role === "teacher" ? "pending" : "approved",
      content: "", options: ["", "", "", ""], answer: 0,
      statements: [{ text: "", correct: true }, { text: "", correct: false }, { text: "", correct: true }, { text: "", correct: true }],
      answerText: "", unit: "", rubric: "", explanation: "", suggestedScore: 1.5
    };
    if (!q.subjectId) q.subjectId = state.activeSubjectId || "tinhoc";

    const buildLessonOptions = (sId, gradeVal, selectedId) => {
      const a = MatrixEngine.getLessonsForGrade(sId, Number(gradeVal), "a");
      const b = MatrixEngine.getLessonsForGrade(sId, Number(gradeVal), "b");
      const map = new Map();
      [...a, ...b].forEach((l) => map.set(l.id, l));
      return Array.from(map.values()).map((l) => `<option value="${l.id}" data-yccd="${esc(l.yccdCode)}" ${l.id === selectedId ? "selected" : ""}>${esc(l.code)}: ${esc(l.title)} [${esc(l.yccdCode)}]</option>`).join("");
    };

    const bodyHtml = `
      <div class="grid-4" style="gap:10px; margin-bottom:4px;">
        <div class="form-group"><label class="form-label">Môn học</label><select class="select" id="mqSubject">${SUBJECT_LIST.map((s) => `<option value="${s.id}" ${q.subjectId === s.id ? "selected" : ""}>${s.icon} ${esc(s.shortName)}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Khối lớp</label><select class="select" id="mqGrade">${[6, 7, 8, 9].map((g) => `<option value="${g}" ${q.grade === g ? "selected" : ""}>Lớp ${g}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Dạng câu hỏi</label><select class="select" id="mqType">${Object.entries(TYPE_LABELS).map(([k, v]) => `<option value="${k}" ${q.type === k ? "selected" : ""}>${v}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Mức độ</label><select class="select" id="mqLevel"><option value="biet" ${q.level === "biet" ? "selected" : ""}>${lv.biet}</option><option value="hieu" ${q.level === "hieu" ? "selected" : ""}>${lv.hieu}</option><option value="vandung" ${q.level === "vandung" ? "selected" : ""}>${lv.vandung}</option></select></div>
      </div>
      <div class="form-group"><label class="form-label">Bài học KNTT &amp; Mã YCCĐ</label><select class="select" id="mqLesson">${buildLessonOptions(q.subjectId, q.grade, q.lessonId)}</select></div>
      <div class="form-group"><label class="form-label">Nội dung câu hỏi</label><textarea class="textarea" id="mqContent">${esc(q.content)}</textarea></div>
      <div id="mqDynamicFields"></div>
      <div class="form-group"><label class="form-label">Giải thích</label><input class="input" id="mqExplanation" value="${esc(q.explanation || "")}" /></div>
    `;

    openModal(existingQ ? `Chỉnh sửa câu hỏi (${q.id})` : "Thêm câu hỏi mới", bodyHtml, `<button class="btn btn-outline" id="mqCancel">Huỷ</button><button class="btn btn-primary" id="mqSave">Lưu câu hỏi</button>`);

    const renderTypeFields = (type) => {
      const box = document.getElementById("mqDynamicFields");
      if (type === "mcq") {
        const opts = q.options && q.options.length === 4 ? q.options : ["", "", "", ""];
        box.innerHTML = `<div class="form-group"><label class="form-label">4 phương án lựa chọn</label>${["A", "B", "C", "D"].map((lt, idx) => `<div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;"><input type="radio" name="mqCorrect" value="${idx}" ${(q.answer || 0) === idx ? "checked" : ""} /><b>${lt}.</b><input class="input mq-opt-input" value="${esc(opts[idx])}" /></div>`).join("")}</div>`;
      } else if (type === "tf") {
        const sts = q.statements && q.statements.length === 4 ? q.statements : [{ text: "", correct: true }, { text: "", correct: false }, { text: "", correct: true }, { text: "", correct: true }];
        box.innerHTML = `<div class="form-group"><label class="form-label">4 ý Đúng/Sai</label>${["a", "b", "c", "d"].map((lt, idx) => `<div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;"><b>${lt})</b><input class="input mq-tf-text" value="${esc(sts[idx].text)}" /><select class="select mq-tf-val" style="width:105px;"><option value="true" ${sts[idx].correct ? "selected" : ""}>Đúng</option><option value="false" ${!sts[idx].correct ? "selected" : ""}>Sai</option></select></div>`).join("")}</div>`;
      } else if (type === "short" || type === "fill") {
        box.innerHTML = `<div class="grid-2"><div class="form-group"><label class="form-label">${type === "fill" ? "Từ/cụm từ điền khuyết đúng" : "Đáp án ngắn chuẩn"}</label><input class="input" id="mqShortAns" value="${esc(q.answerText || "")}" /></div><div class="form-group"><label class="form-label">Đơn vị (nếu có)</label><input class="input" id="mqShortUnit" value="${esc(q.unit || "")}" /></div></div>`;
      } else {
        box.innerHTML = `<div class="form-group"><label class="form-label">Hướng dẫn chấm &amp; Biểu điểm</label><textarea class="textarea" id="mqRubric">${esc(q.rubric || "")}</textarea></div>`;
      }
    };

    renderTypeFields(q.type);
    const refreshLessons = () => { document.getElementById("mqLesson").innerHTML = buildLessonOptions(document.getElementById("mqSubject").value, document.getElementById("mqGrade").value, ""); };
    document.getElementById("mqSubject").addEventListener("change", refreshLessons);
    document.getElementById("mqGrade").addEventListener("change", refreshLessons);
    document.getElementById("mqType").addEventListener("change", (e) => renderTypeFields(e.target.value));
    document.getElementById("mqCancel").addEventListener("click", closeModal);
    document.getElementById("mqSave").addEventListener("click", () => {
      const content = document.getElementById("mqContent").value.trim();
      if (!content) { showToast("Vui lòng nhập nội dung câu hỏi.", "warn"); return; }
      const subjectId = document.getElementById("mqSubject").value;
      const grade = Number(document.getElementById("mqGrade").value);
      const type = document.getElementById("mqType").value;
      const level = document.getElementById("mqLevel").value;
      const lessonSel = document.getElementById("mqLesson");
      const updated = { ...q, subjectId, grade, type, level, lessonId: lessonSel.value, yccdCode: lessonSel.options[lessonSel.selectedIndex]?.dataset?.yccd || "", content, isGenerated: false, explanation: document.getElementById("mqExplanation").value.trim() };
      if (type === "mcq") {
        updated.options = Array.from(document.querySelectorAll(".mq-opt-input")).map((el) => el.value.trim() || "Phương án");
        updated.answer = Number(document.querySelector("input[name='mqCorrect']:checked")?.value || 0);
      } else if (type === "tf") {
        const texts = Array.from(document.querySelectorAll(".mq-tf-text"));
        const vals = Array.from(document.querySelectorAll(".mq-tf-val"));
        updated.statements = texts.map((el, i) => ({ text: el.value.trim() || `Ý ${i + 1}`, correct: vals[i].value === "true" }));
      } else if (type === "short" || type === "fill") {
        updated.answerText = document.getElementById("mqShortAns").value.trim() || "Đáp án";
        updated.unit = document.getElementById("mqShortUnit").value.trim();
      } else {
        updated.rubric = document.getElementById("mqRubric").value.trim();
      }
      if (onSaveCallback) onSaveCallback(updated);
      else {
        const idx = state.questionBank.findIndex((x) => x.id === updated.id);
        if (idx >= 0) state.questionBank[idx] = updated;
        else state.questionBank.unshift(updated);
        saveState(); showToast("Đã lưu câu hỏi vào Ngân hàng!", "success");
      }
      closeModal(); render();
    });
  }

  function openSwapModal(slotKey, lessonId, type) {
    const lv = lvLabels();
    const sId = state.activeExam.subjectId || "tinhoc";
    const candidates = state.questionBank.filter((q) => (q.subjectId || "tinhoc") === sId && q.type === type && q.grade === state.activeExam.grade);
    candidates.sort((a, b) => (b.lessonId === lessonId ? 1 : 0) - (a.lessonId === lessonId ? 1 : 0));
    const bodyHtml = candidates.length
      ? candidates.map((q) => `<div class="q-card" style="padding:10px 12px;"><div class="q-card-top"><div class="q-meta"><span class="badge badge-blue">${esc(q.yccdCode)}</span><span class="badge badge-violet">${lv[q.level]}</span></div><button class="btn btn-sm btn-primary pick-swap-btn" data-qid="${q.id}">Chọn câu này</button></div><div style="font-size:13px;">${WordExporter.nl2br(q.content)}</div></div>`).join("")
      : `<div class="empty-state">Chưa có câu hỏi cùng dạng trong Ngân hàng. Hãy bấm <b>✨ AI sinh câu</b>!</div>`;
    openModal("Đổi câu hỏi từ Ngân hàng trường", bodyHtml, `<button class="btn btn-outline" id="swClose">Đóng</button>`);
    document.getElementById("swClose").addEventListener("click", closeModal);
    document.querySelectorAll(".pick-swap-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = state.questionBank.find((q) => q.id === btn.dataset.qid);
        if (chosen) {
          state.activeExam.manualSelections = state.activeExam.manualSelections || {};
          state.activeExam.manualSelections[slotKey] = JSON.parse(JSON.stringify(chosen));
          syncActiveExamAssembled(); saveState(); closeModal(); showToast("Đã thay câu hỏi!", "success"); render();
        }
      });
    });
  }

  function openReviewModal(examId, nextStatus) {
    const ex = state.savedExams.find((x) => x.id === examId);
    if (!ex) return;
    const isReject = nextStatus === "revision";
    const title = isReject ? "Trả về hồ sơ đề – Yêu cầu chỉnh sửa" : (nextStatus === "pending_bgh" ? "TTCM thẩm định & Chuyển BGH" : "BGH phê duyệt & Ban hành");
    openModal(
      title,
      `<div style="margin-bottom:12px;"><b>Hồ sơ:</b> ${esc(ex.title)}</div><div class="form-group"><label class="form-label">Nhận xét chuyên môn</label><textarea class="textarea" id="rvNote"></textarea></div>`,
      `<button class="btn btn-outline" id="rvCancel">Huỷ</button><button class="btn ${isReject ? "btn-danger" : "btn-emerald"}" id="rvConfirm">Xác nhận</button>`
    );
    document.getElementById("rvCancel").addEventListener("click", closeModal);
    document.getElementById("rvConfirm").addEventListener("click", () => {
      const note = document.getElementById("rvNote").value.trim() || (isReject ? "Đề nghị chỉnh sửa." : "Đạt chuẩn CV 7991 & Sở Đắk Lắk.");
      const actor = state.role === "ttcm" ? `TTCM ${state.school.deptHeadName}` : `BGH ${state.school.principalName}`;
      ex.status = nextStatus;
      ex.history = ex.history || [];
      ex.history.push({ time: new Date().toLocaleString("vi-VN"), actor, action: `${STATUS_META[nextStatus].label} – ${note}` });
      if (state.activeExam.id === ex.id) state.activeExam.status = nextStatus;
      saveState(); closeModal(); showToast(`Đã cập nhật: ${STATUS_META[nextStatus].label}`, "success"); render();
    });
  }

  async function generateSingleSlotWithAI(slotKey, lessonId, type, level, triggerBtn) {
    const ex = state.activeExam;
    const allLessons = MatrixEngine.getLessonsForGrade(ex.subjectId || "tinhoc", ex.grade, ex.track, state.customPeriods, state.customYccd);
    const lesson = allLessons.find((l) => l.id === lessonId);
    if (!lesson) return;
    const hasKey = Boolean((state.aiConfig.apiKey || "").trim());
    if (triggerBtn) { triggerBtn.disabled = true; triggerBtn.textContent = "⏳ Đang viết..."; }
    try {
      let generated;
      if (hasKey) {
        const list = await AIGenerator.generateWithAPI(state.aiConfig, { lesson, grade: ex.grade, type, level, count: 1, extraContext: state.aiConfig.localContext, levelLabels: lvLabels(), school: state.school });
        generated = list[0];
        showToast(`AI API đã sinh câu mới bám sát ${lesson.yccdCode}!`, "success");
      } else {
        generated = AIGenerator.generateOfflineDemo({ lesson, grade: ex.grade, type, level, count: 1, extraContext: state.aiConfig.localContext })[0];
        showToast(`Đã sinh câu mô phỏng theo ${lesson.yccdCode}.`, "info");
      }
      ex.manualSelections = ex.manualSelections || {};
      ex.manualSelections[slotKey] = generated;
      syncActiveExamAssembled(); saveState(); render();
    } catch (err) {
      showToast(`Lỗi AI API: ${err.message}`, "warn");
      if (triggerBtn) { triggerBtn.disabled = false; triggerBtn.textContent = "✨ AI sinh câu"; }
    }
  }

  // ==================== EVENT BINDINGS ====================
  function bindDynamicEvents() {
    // Indeterminate checkboxes for topic headers
    document.querySelectorAll(".topic-cb[data-indeterminate='1']").forEach((cb) => { cb.indeterminate = true; });

    document.querySelectorAll("[data-pick-subject]").forEach((btn) => {
      btn.addEventListener("click", () => switchActiveSubject(btn.dataset.pickSubject));
    });

    const dashFilterSel = document.getElementById("dashExamFilterSel");
    if (dashFilterSel) dashFilterSel.addEventListener("change", (e) => { state.dashExamFilter = e.target.value; render(); });

    const btnDashAI = document.getElementById("btnDashOpenAI");
    if (btnDashAI) btnDashAI.addEventListener("click", () => openAIGeneratorModal({ subjectId: state.activeSubjectId }));
    const btnDashCfg = document.getElementById("btnDashConfigAI");
    if (btnDashCfg) btnDashCfg.addEventListener("click", () => { state.view = "workflow"; state.workflowTab = "ai"; render(); });

    document.querySelectorAll("[data-action='quick-create']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subj = activeSubject();
        state.activeExam = createDraftExam(subj.id, Number(btn.dataset.grade), btn.dataset.type, null, "a", state.customPeriods, state.customYccd, state.questionBank);
        expandFirstTopicOfActive();
        state.view = "studio"; state.studioTab = "matrix"; saveState();
        showToast(`Đã mở Xưởng ra đề ${subj.name} Lớp ${btn.dataset.grade}!`, "success"); render();
      });
    });

    document.querySelectorAll("[data-action='open-exam']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = state.savedExams.find((x) => x.id === btn.dataset.id);
        if (found) {
          state.activeExam = JSON.parse(JSON.stringify(found));
          state.activeSubjectId = state.activeExam.subjectId || "tinhoc";
          expandFirstTopicOfActive();
          state.view = "studio"; state.studioTab = "matrix"; saveState(); render();
        }
      });
    });

    document.querySelectorAll("[data-action='preview-exam']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = state.savedExams.find((x) => x.id === btn.dataset.id);
        if (found) {
          state.activeExam = JSON.parse(JSON.stringify(found));
          state.activeSubjectId = state.activeExam.subjectId || "tinhoc";
          syncActiveExamAssembled();
          state.view = "studio"; state.studioTab = "preview"; state.previewDoc = "paper"; saveState(); render();
        }
      });
    });

    document.querySelectorAll("[data-action='delete-exam']").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!confirm("Xoá hồ sơ đề này?")) return;
        state.savedExams = state.savedExams.filter((x) => x.id !== btn.dataset.id);
        saveState(); showToast("Đã xoá hồ sơ đề.", "warn"); render();
      });
    });

    const gotoWf = document.querySelector("[data-action='goto-workflow']");
    if (gotoWf) gotoWf.addEventListener("click", () => { state.view = "workflow"; state.workflowTab = "queue"; render(); });

    // === STUDIO TOP 5-PILL BAR ===
    const stSubject = document.getElementById("stSubject");
    if (stSubject) stSubject.addEventListener("change", (e) => switchActiveSubject(e.target.value));

    const stGrade = document.getElementById("stGrade");
    if (stGrade) {
      stGrade.addEventListener("change", (e) => {
        const g = Number(e.target.value);
        state.activeExam = createDraftExam(state.activeExam.subjectId || "tinhoc", g, state.activeExam.examTypeId, state.activeExam.presetId, "a", state.customPeriods, state.customYccd, state.questionBank);
        expandFirstTopicOfActive();
        saveState(); render();
      });
    }

    const stExamType = document.getElementById("stExamType");
    if (stExamType) {
      stExamType.addEventListener("change", (e) => {
        const etId = e.target.value;
        const et = EXAM_TYPES[etId];
        const subj = SUBJECTS[state.activeExam.subjectId || "tinhoc"];
        state.activeExam.examTypeId = etId;
        state.activeExam.examTypeLabel = et.fullLabel;
        state.activeExam.title = `${et.fullLabel} – ${subj.name} ${state.activeExam.grade} (KNTT)`;
        state.activeExam.selectedLessonIds = MatrixEngine.getRecommendedLessonIds(subj.id, state.activeExam.grade, etId, state.activeExam.track);
        reDistributeActiveExam(); saveState(); render();
      });
    }

    const stPointUnit = document.getElementById("stPointUnit");
    if (stPointUnit) {
      stPointUnit.addEventListener("change", (e) => {
        state.activeExam.pointUnit = Number(e.target.value) || 0.25;
        reDistributeActiveExam(); saveState();
        showToast(`Đã cập nhật hệ số điểm: ${e.target.options[e.target.selectedIndex].text}`, "success");
        render();
      });
    }

    const stDuration = document.getElementById("stDuration");
    if (stDuration) stDuration.addEventListener("change", (e) => { state.activeExam.duration = Number(e.target.value) || 45; saveState(); render(); });

    const stTrack = document.getElementById("stTrack");
    if (stTrack) {
      stTrack.addEventListener("change", (e) => {
        state.activeExam.track = e.target.value;
        state.activeExam.selectedLessonIds = MatrixEngine.getRecommendedLessonIds(state.activeExam.subjectId, state.activeExam.grade, state.activeExam.examTypeId, state.activeExam.track);
        reDistributeActiveExam(); saveState(); render();
      });
    }

    // === POPOVER 1: MẪU PHÂN BỔ % TN - % TL ===
    const btnDistPop = document.getElementById("btnToggleDistPop");
    if (btnDistPop) {
      btnDistPop.addEventListener("click", (e) => {
        e.stopPropagation();
        state.openPopover = state.openPopover === "dist" ? null : "dist";
        state.customTnDraft = state.activeExam.tnPct != null ? state.activeExam.tnPct : 70;
        render();
      });
    }

    document.querySelectorAll("[data-apply-ratio]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const tn = Number(btn.dataset.applyRatio);
        state.activeExam.tnPct = tn;
        state.activeExam.tlPct = 100 - tn;
        state.activeExam.presetId = tn === 70 ? "cv7991_standard" : tn === 60 ? "ratio_60_40" : tn === 50 ? "balanced_50_50" : tn === 0 ? "nguvan_cv3175" : "custom";
        if (tn > 0 && (!state.activeExam.enabledTnTypes || !state.activeExam.enabledTnTypes.length)) {
          state.activeExam.enabledTnTypes = ["mcq", "tf", "fill", "short"];
        }
        state.openPopover = null;
        reDistributeActiveExam(); saveState();
        showToast(`Đã áp dụng phân bổ ${tn}% TN (${tn / 10}đ) – ${100 - tn}% TL (${(100 - tn) / 10}đ)!`, "success");
        render();
      });
    });

    const btnCv1853 = document.getElementById("btnApplyCv1853Practice");
    if (btnCv1853) {
      btnCv1853.addEventListener("click", (e) => {
        e.stopPropagation();
        state.activeExam.tnPct = 70; state.activeExam.tlPct = 30;
        state.activeExam.presetId = "daklak_cv1853_practice";
        state.openPopover = null;
        reDistributeActiveExam(); saveState();
        showToast("Đã áp dụng CV 1853 Đắk Lắk: 70% TNKQ + 30% Thực hành máy tính!", "success");
        render();
      });
    }

    const btnToggleCustom = document.getElementById("btnToggleCustomPct");
    if (btnToggleCustom) {
      btnToggleCustom.addEventListener("click", (e) => {
        e.stopPropagation();
        state.customPctOpen = !state.customPctOpen;
        render();
      });
    }

    const inpCustomTn = document.getElementById("inpCustomTn");
    const inpCustomTl = document.getElementById("inpCustomTl");
    const updateCustomSummary = (tnVal) => {
      const clamped = Math.max(0, Math.min(100, Number(tnVal) || 0));
      state.customTnDraft = clamped;
      const tlVal = 100 - clamped;
      if (inpCustomTn && Number(inpCustomTn.value) !== clamped) inpCustomTn.value = clamped;
      if (inpCustomTl && Number(inpCustomTl.value) !== tlVal) inpCustomTl.value = tlVal;
      const sumEl = document.getElementById("customPctSummary");
      if (sumEl) sumEl.innerHTML = `<span>Mục tiêu: TN ${(clamped / 10).toFixed(1)}đ - TL ${(tlVal / 10).toFixed(1)}đ</span><span>Tổng 100%</span>`;
    };
    if (inpCustomTn) inpCustomTn.addEventListener("input", (e) => updateCustomSummary(e.target.value));
    if (inpCustomTl) inpCustomTl.addEventListener("input", (e) => updateCustomSummary(100 - (Number(e.target.value) || 0)));

    const btnCloseDist = document.getElementById("btnCloseDistPop");
    if (btnCloseDist) btnCloseDist.addEventListener("click", (e) => { e.stopPropagation(); state.openPopover = null; render(); });

    const btnApplyCustom = document.getElementById("btnApplyCustomRatio");
    if (btnApplyCustom) {
      btnApplyCustom.addEventListener("click", (e) => {
        e.stopPropagation();
        const tn = Math.max(0, Math.min(100, Number(state.customTnDraft) || 0));
        state.activeExam.tnPct = tn;
        state.activeExam.tlPct = 100 - tn;
        state.activeExam.presetId = "custom";
        if (tn > 0 && (!state.activeExam.enabledTnTypes || !state.activeExam.enabledTnTypes.length)) {
          state.activeExam.enabledTnTypes = ["mcq", "tf", "fill", "short"];
        }
        state.openPopover = null;
        reDistributeActiveExam(); saveState();
        showToast(`Đã áp dụng tỉ lệ tùy chọn: ${tn}% TN (${(tn / 10).toFixed(1)}đ) – ${100 - tn}% TL (${((100 - tn) / 10).toFixed(1)}đ)!`, "success");
        render();
      });
    }

    // === POPOVER 2: 4/4 DẠNG TRẮC NGHIỆM (NLC, Đ/S, ĐK, TLN) ===
    const btnTnPop = document.getElementById("btnToggleTnPop");
    if (btnTnPop) {
      btnTnPop.addEventListener("click", (e) => {
        e.stopPropagation();
        state.openPopover = state.openPopover === "tntypes" ? null : "tntypes";
        render();
      });
    }

    document.querySelectorAll(".tn-type-cb").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        e.stopPropagation();
        const val = cb.value;
        let list = Array.isArray(state.activeExam.enabledTnTypes) ? state.activeExam.enabledTnTypes.slice() : ["mcq", "tf", "fill", "short"];
        if (cb.checked) {
          if (!list.includes(val)) list.push(val);
        } else {
          if (list.length <= 1 && state.activeExam.tnPct > 0) {
            cb.checked = true;
            showToast("Cần giữ lại ít nhất 1 dạng Trắc nghiệm khi % TN > 0.", "warn");
            return;
          }
          list = list.filter((x) => x !== val);
        }
        state.activeExam.enabledTnTypes = list;
        reDistributeActiveExam(); saveState(); render();
      });
    });

    // Prevent clicks inside popover card from bubbling to document close
    document.querySelectorAll(".popover-card").forEach((card) => {
      card.addEventListener("click", (e) => e.stopPropagation());
    });

    // === LEFT YCCĐ PANEL EVENTS ===
    const btnCol = document.getElementById("btnCollapseYccdPanel");
    if (btnCol) btnCol.addEventListener("click", () => { state.panelCollapsed = true; saveState(); render(); });
    const btnExp = document.getElementById("btnExpandYccdPanel");
    if (btnExp) btnExp.addEventListener("click", () => { state.panelCollapsed = false; saveState(); render(); });

    const btnOpenToc = document.getElementById("btnOpenSgkTocModal");
    if (btnOpenToc) btnOpenToc.addEventListener("click", openSgkTocModal);

    const btnExpAll = document.getElementById("btnToggleExpandAll");
    if (btnExpAll) {
      btnExpAll.addEventListener("click", () => {
        const ex = state.activeExam;
        const subj = SUBJECTS[ex.subjectId || "tinhoc"];
        const topics = subj.grades[ex.grade].topics;
        const allExp = topics.every((t) => state.expandedTopics[t.id]);
        state.expandedTopics = {};
        state.expandedLessons = {};
        if (!allExp) {
          topics.forEach((t) => {
            state.expandedTopics[t.id] = true;
            t.lessons.forEach((l) => { state.expandedLessons[l.id] = true; });
          });
        }
        render();
      });
    }

    const btnPanelSelAll = document.getElementById("btnPanelSelectAll");
    if (btnPanelSelAll) {
      btnPanelSelAll.addEventListener("click", () => {
        const ex = state.activeExam;
        const all = MatrixEngine.getLessonsForGrade(ex.subjectId || "tinhoc", ex.grade, ex.track, state.customPeriods, state.customYccd);
        if (ex.selectedLessonIds.length === all.length) {
          ex.selectedLessonIds = MatrixEngine.getRecommendedLessonIds(ex.subjectId || "tinhoc", ex.grade, ex.examTypeId, ex.track);
        } else {
          ex.selectedLessonIds = all.map((l) => l.id);
        }
        reDistributeActiveExam(); saveState(); render();
      });
    }

    document.querySelectorAll("[data-toggle-topic]").forEach((head) => {
      head.addEventListener("click", (e) => {
        if (e.target.tagName === "INPUT") return;
        const tid = head.dataset.toggleTopic;
        state.expandedTopics[tid] = !state.expandedTopics[tid];
        render();
      });
    });

    document.querySelectorAll(".topic-cb").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        e.stopPropagation();
        const tid = cb.dataset.topicId;
        const ex = state.activeExam;
        const all = MatrixEngine.getLessonsForGrade(ex.subjectId || "tinhoc", ex.grade, ex.track, state.customPeriods, state.customYccd);
        const topicLessonIds = all.filter((l) => l.topicId === tid).map((l) => l.id);
        if (cb.checked) {
          topicLessonIds.forEach((id) => { if (!ex.selectedLessonIds.includes(id)) ex.selectedLessonIds.push(id); });
        } else {
          ex.selectedLessonIds = ex.selectedLessonIds.filter((id) => !topicLessonIds.includes(id));
        }
        reDistributeActiveExam(); saveState(); render();
      });
    });

    document.querySelectorAll("[data-toggle-lesson]").forEach((head) => {
      head.addEventListener("click", (e) => {
        if (e.target.tagName === "INPUT") return;
        const lid = head.dataset.toggleLesson;
        state.expandedLessons[lid] = !state.expandedLessons[lid];
        render();
      });
    });

    document.querySelectorAll(".panel-lesson-cb").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        e.stopPropagation();
        const lid = cb.value;
        const ex = state.activeExam;
        if (cb.checked) {
          if (!ex.selectedLessonIds.includes(lid)) ex.selectedLessonIds.push(lid);
        } else {
          ex.selectedLessonIds = ex.selectedLessonIds.filter((x) => x !== lid);
        }
        reDistributeActiveExam(); saveState(); render();
      });
    });

    document.querySelectorAll("[data-action='edit-yccd-panel']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openYccdEditorModal(state.activeExam.subjectId || "tinhoc", state.activeExam.grade, btn.dataset.lessonId);
      });
    });

    // === QUICK ESSAY TOGGLE, API KEY PILL & HELP GUIDE BUTTON ===
    const cbQuickEssay = document.getElementById("cbQuickEssayToggle");
    if (cbQuickEssay) {
      cbQuickEssay.addEventListener("change", () => {
        if (cbQuickEssay.checked) {
          state.activeExam.tnPct = 70;
          state.activeExam.tlPct = 30;
          state.activeExam.presetId = "cv7991_standard";
        } else {
          state.activeExam.tnPct = 100;
          state.activeExam.tlPct = 0;
          state.activeExam.presetId = "custom";
          if (!state.activeExam.enabledTnTypes || !state.activeExam.enabledTnTypes.length) {
            state.activeExam.enabledTnTypes = ["mcq", "tf", "fill", "short"];
          }
        }
        reDistributeActiveExam(); saveState();
        showToast(cbQuickEssay.checked ? "Đã bật phần Tự luận (70% TN – 30% TL)." : "Đã tắt phần Tự luận (100% Trắc nghiệm).", "info");
        render();
      });
    }

    const btnOpenApiPill = document.getElementById("btnOpenApiKeyPill");
    if (btnOpenApiPill) btnOpenApiPill.addEventListener("click", openQuickApiKeyModal);

    const btnOpenGuide = document.getElementById("btnOpenGuidePill");
    if (btnOpenGuide) btnOpenGuide.addEventListener("click", openUserGuideModal);

    // === STUDIO ACTION DOCK (6 BUTTONS FROM USER SCREENSHOT) ===
    const btnDockPrev = document.getElementById("btnDockPreviewMatrixSpec");
    if (btnDockPrev) btnDockPrev.addEventListener("click", openMatrixSpecPreviewModal);
    const btnDockWord = document.getElementById("btnDockDownloadMatrixSpec");
    if (btnDockWord) btnDockWord.addEventListener("click", downloadMatrixAndSpecWord);
    const btnDockMap = document.getElementById("btnDockAiMap");
    if (btnDockMap) btnDockMap.addEventListener("click", openAiMapQuestionsModal);
    const btnDockSample = document.getElementById("btnDockUploadSample");
    if (btnDockSample) btnDockSample.addEventListener("click", openUploadSampleExamModal);
    const btnDockAiExam = document.getElementById("btnDockCreateAiExam");
    if (btnDockAiExam) btnDockAiExam.addEventListener("click", openCreateFullExamWithAIModal);

    // === STUDIO RIGHT TABS & ACTIONS ===
    document.querySelectorAll("[data-studio-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.studioTab;
        if (next === "questions" || next === "preview") syncActiveExamAssembled();
        state.studioTab = next;
        saveState(); render();
      });
    });

    const btnSaveExam = document.getElementById("btnSaveExam");
    if (btnSaveExam) btnSaveExam.addEventListener("click", () => persistActiveExamToList(false));

    const btnSubmitTTCM = document.getElementById("btnSubmitTTCM");
    if (btnSubmitTTCM) {
      btnSubmitTTCM.addEventListener("click", () => {
        const sum = getExamSummary(state.activeExam);
        if (!sum.isValid) { showToast("Tổng điểm chưa bằng 10,0 điểm!", "warn"); return; }
        state.activeExam.status = "pending_ttcm";
        state.activeExam.history = state.activeExam.history || [];
        state.activeExam.history.push({ time: new Date().toLocaleString("vi-VN"), actor: `GV ${state.school.teacherName}`, action: "Gửi hồ sơ đề tới Tổ trưởng chuyên môn thẩm định" });
        persistActiveExamToList(true);
        showToast("Đã gửi hồ sơ đề lên Tổ trưởng chuyên môn duyệt!", "success"); render();
      });
    }

    const btnReDist = document.getElementById("btnReDistribute");
    if (btnReDist) {
      btnReDist.addEventListener("click", () => {
        reDistributeActiveExam(); saveState();
        showToast("Đã tự động cân bằng lại Ma trận chuẩn 10,0 điểm!", "success"); render();
      });
    }

    document.querySelectorAll("[data-cell-lesson]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const lid = inp.dataset.cellLesson, t = inp.dataset.cellType, lvKey = inp.dataset.cellLevel;
        if (!state.activeExam.matrixRows[lid]) state.activeExam.matrixRows[lid] = MatrixEngine.createEmptyCell();
        state.activeExam.matrixRows[lid][t][lvKey] = Math.max(0, Math.floor(Number(inp.value) || 0));
        syncActiveExamAssembled(); saveState(); render();
      });
    });

    const btnExportSpecOnly = document.getElementById("btnExportSpecOnly");
    if (btnExportSpecOnly) {
      btnExportSpecOnly.addEventListener("click", () => {
        const ex = state.activeExam;
        const html = WordExporter.renderSpecHtml(state.school, ex, getActiveSelectedLessons(ex), ex.matrixRows, getExamSummary(ex));
        WordExporter.downloadWordDoc(`BanDacTa_${ex.subjectId}_Lop${ex.grade}_${ex.examTypeId}.doc`, html, true);
        showToast("Đã tải Bản đặc tả (.doc)!", "success");
      });
    }

    const btnRebuild = document.getElementById("btnRebuildExam");
    if (btnRebuild) btnRebuild.addEventListener("click", () => { state.activeExam.manualSelections = {}; syncActiveExamAssembled(); saveState(); showToast("Đã rút lại đề từ Ngân hàng.", "success"); render(); });

    const btnAiFillMissing = document.getElementById("btnAiFillMissing");
    if (btnAiFillMissing) {
      btnAiFillMissing.addEventListener("click", async () => {
        const s = state.activeExam.assembled;
        const missing = [...(s.mcq || []), ...(s.tf || []), ...(s.fill || []), ...(s.short || []), ...(s.essay || [])].filter((it) => it.question.isGenerated);
        if (!missing.length) return;
        btnAiFillMissing.disabled = true; btnAiFillMissing.textContent = `⏳ Đang sinh ${missing.length} câu...`;
        for (const it of missing) await generateSingleSlotWithAI(it.slotKey, it.lessonId, it.question.type, it.matrixLevel, null);
      });
    }

    document.querySelectorAll("[data-action='ai-slot']").forEach((btn) => btn.addEventListener("click", () => generateSingleSlotWithAI(btn.dataset.slot, btn.dataset.lesson, btn.dataset.type, btn.dataset.level, btn)));
    document.querySelectorAll("[data-action='swap-slot']").forEach((btn) => btn.addEventListener("click", () => openSwapModal(btn.dataset.slot, btn.dataset.lesson, btn.dataset.type)));
    document.querySelectorAll("[data-action='edit-slot']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = (state.activeExam.assembled[btn.dataset.type] || []).find((x) => x.slotKey === btn.dataset.slot);
        if (!item) return;
        openQuestionModal(item.question, (updatedQ) => {
          state.activeExam.manualSelections = state.activeExam.manualSelections || {};
          state.activeExam.manualSelections[btn.dataset.slot] = updatedQ;
          syncActiveExamAssembled(); saveState(); showToast("Đã cập nhật câu hỏi.", "success");
        });
      });
    });
    document.querySelectorAll("[data-action='promote-slot']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = (state.activeExam.assembled[btn.dataset.type] || []).find((x) => x.slotKey === btn.dataset.slot);
        if (!item) return;
        const promoted = { ...JSON.parse(JSON.stringify(item.question)), subjectId: state.activeExam.subjectId || "tinhoc", id: `Q-${(state.activeExam.subjectId || "TIN").toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`, isGenerated: false, status: state.role === "teacher" ? "pending" : "approved" };
        state.questionBank.unshift(promoted);
        state.activeExam.manualSelections = state.activeExam.manualSelections || {};
        state.activeExam.manualSelections[btn.dataset.slot] = promoted;
        syncActiveExamAssembled(); saveState(); showToast("Đã lưu câu hỏi vào Ngân hàng!", "success"); render();
      });
    });

    const selVarCount = document.getElementById("selVariantCount");
    if (selVarCount) selVarCount.addEventListener("change", (e) => { state.activeExam.variantCount = Number(e.target.value) || 2; state.activeExam.activeVariantIndex = 0; saveState(); render(); });
    document.querySelectorAll("[data-variant-idx]").forEach((btn) => btn.addEventListener("click", () => { state.activeExam.activeVariantIndex = Number(btn.dataset.variantIdx) || 0; render(); }));
    document.querySelectorAll("[data-doc]").forEach((btn) => btn.addEventListener("click", () => { state.previewDoc = btn.dataset.doc; render(); }));
    const btnPrint = document.getElementById("btnPrintDoc");
    if (btnPrint) btnPrint.addEventListener("click", () => window.print());

    const btnExportCur = document.getElementById("btnExportCurrentWord");
    if (btnExportCur) {
      btnExportCur.addEventListener("click", () => {
        const ex = state.activeExam, sId = ex.subjectId || "tinhoc";
        const lessons = getActiveSelectedLessons(ex), sum = getExamSummary(ex);
        const variants = MatrixEngine.generateVariants(ex.assembled, ex.variantCount || 2, ex.startCode || (ex.grade * 100 + 1));
        const activeVar = variants[Math.min(ex.activeVariantIndex || 0, variants.length - 1)] || variants[0];
        let html = "", name = "", land = false;
        if (state.previewDoc === "matrix") { html = WordExporter.renderMatrixHtml(state.school, ex, lessons, ex.matrixRows, sum, ex.weights); name = `1_MaTran_${sId}_Lop${ex.grade}.doc`; land = true; }
        else if (state.previewDoc === "spec") { html = WordExporter.renderSpecHtml(state.school, ex, lessons, ex.matrixRows, sum); name = `2_BanDacTa_${sId}_Lop${ex.grade}.doc`; land = true; }
        else if (state.previewDoc === "paper") { html = WordExporter.renderExamPaperHtml(state.school, ex, activeVar, ex.weights); name = `3_DeKiemTra_${sId}_Lop${ex.grade}_Ma${activeVar.code}.doc`; }
        else { html = WordExporter.renderAnswerKeyHtml(state.school, ex, activeVar, ex.weights); name = `4_HuongDanCham_${sId}_Lop${ex.grade}_Ma${activeVar.code}.doc`; }
        WordExporter.downloadWordDoc(name, html, land);
        showToast(`Đã xuất file ${name}`, "success");
      });
    }

    const btnExportBundle = document.getElementById("btnExportBundleWord");
    if (btnExportBundle) {
      btnExportBundle.addEventListener("click", () => {
        const ex = state.activeExam, sId = ex.subjectId || "tinhoc";
        const lessons = getActiveSelectedLessons(ex), sum = getExamSummary(ex);
        const variants = MatrixEngine.generateVariants(ex.assembled, ex.variantCount || 2, ex.startCode || (ex.grade * 100 + 1));
        let bundle = WordExporter.renderMatrixHtml(state.school, ex, lessons, ex.matrixRows, sum, ex.weights);
        bundle += `<div class="page-break"></div>` + WordExporter.renderSpecHtml(state.school, ex, lessons, ex.matrixRows, sum);
        variants.forEach((v) => {
          bundle += `<div class="page-break"></div>` + WordExporter.renderExamPaperHtml(state.school, ex, v, ex.weights);
          bundle += `<div class="page-break"></div>` + WordExporter.renderAnswerKeyHtml(state.school, ex, v, ex.weights);
        });
        WordExporter.downloadWordDoc(`TronBo4HoSo_${sId}_Lop${ex.grade}_${ex.examTypeId}.doc`, bundle, false);
        showToast(`Đã xuất trọn bộ 4 hồ sơ (${variants.length} mã đề)!`, "success");
      });
    }

    // === CURRICULUM VIEW EVENTS ===
    document.querySelectorAll("[data-curr-grade]").forEach((btn) => btn.addEventListener("click", () => { state.currGrade = Number(btn.dataset.currGrade); state.currTrack = "a"; render(); }));
    const currSearch = document.getElementById("currSearchInput");
    if (currSearch) currSearch.addEventListener("input", (e) => { const pos = e.target.selectionStart; state.currSearch = e.target.value; render(); const f = document.getElementById("currSearchInput"); if (f) { f.focus(); f.setSelectionRange(pos, pos); } });
    const currTrack = document.getElementById("currTrackSelect");
    if (currTrack) currTrack.addEventListener("change", (e) => { state.currTrack = e.target.value; render(); });
    document.querySelectorAll(".curr-period-input").forEach((inp) => inp.addEventListener("change", () => { state.customPeriods[inp.dataset.lessonId] = Math.max(1, Number(inp.value) || 1); saveState(); showToast("Đã cập nhật số tiết PPCT.", "success"); render(); }));
    document.querySelectorAll("[data-action='edit-yccd']").forEach((btn) => btn.addEventListener("click", () => openYccdEditorModal(state.activeSubjectId, state.currGrade, btn.dataset.lessonId)));
    document.querySelectorAll("[data-action='ai-from-lesson']").forEach((btn) => btn.addEventListener("click", () => openAIGeneratorModal({ subjectId: btn.dataset.subject, grade: Number(btn.dataset.grade), lessonId: btn.dataset.lessonId })));
    const btnResetP = document.getElementById("btnResetPeriods");
    if (btnResetP) btnResetP.addEventListener("click", () => { if (!confirm("Khôi phục PPCT & YCCĐ mặc định?")) return; state.customPeriods = {}; state.customYccd = {}; saveState(); render(); });

    // === QUESTION BANK EVENTS ===
    const btnBankAI = document.getElementById("btnBankOpenAI");
    if (btnBankAI) btnBankAI.addEventListener("click", () => openAIGeneratorModal({ subjectId: state.bankFilter.subject === "all" ? state.activeSubjectId : state.bankFilter.subject }));
    const btnAddQ = document.getElementById("btnAddQuestion");
    if (btnAddQ) btnAddQ.addEventListener("click", () => openQuestionModal());
    [["bfSubject", "subject"], ["bfGrade", "grade"], ["bfType", "type"], ["bfLevel", "level"]].forEach(([id, key]) => { const el = document.getElementById(id); if (el) el.addEventListener("change", (e) => { state.bankFilter[key] = e.target.value; render(); }); });
    const bfSearch = document.getElementById("bfSearch");
    if (bfSearch) bfSearch.addEventListener("input", (e) => { const pos = e.target.selectionStart; state.bankFilter.search = e.target.value; render(); const f = document.getElementById("bfSearch"); if (f) { f.focus(); f.setSelectionRange(pos, pos); } });
    document.querySelectorAll("[data-action='edit-q']").forEach((btn) => btn.addEventListener("click", () => { const q = state.questionBank.find((x) => x.id === btn.dataset.id); if (q) openQuestionModal(q); }));
    document.querySelectorAll("[data-action='approve-q']").forEach((btn) => btn.addEventListener("click", () => { const q = state.questionBank.find((x) => x.id === btn.dataset.id); if (q) { q.status = "approved"; saveState(); render(); } }));
    document.querySelectorAll("[data-action='delete-q']").forEach((btn) => btn.addEventListener("click", () => { if (!confirm("Xoá câu hỏi này?")) return; state.questionBank = state.questionBank.filter((x) => x.id !== btn.dataset.id); saveState(); render(); }));

    // === WORKFLOW & SETTINGS EVENTS ===
    document.querySelectorAll("[data-wf-tab]").forEach((btn) => btn.addEventListener("click", () => { state.workflowTab = btn.dataset.wfTab; render(); }));
    document.querySelectorAll("[data-action='wf-submit']").forEach((btn) => btn.addEventListener("click", () => { const ex = state.savedExams.find((x) => x.id === btn.dataset.id); if (ex) { ex.status = "pending_ttcm"; ex.history.push({ time: new Date().toLocaleString("vi-VN"), actor: `GV ${state.school.teacherName}`, action: "Gửi duyệt TTCM" }); saveState(); render(); } }));
    document.querySelectorAll("[data-action='wf-review']").forEach((btn) => btn.addEventListener("click", () => openReviewModal(btn.dataset.id, btn.dataset.next)));

    const aiProv = document.getElementById("aiProvider");
    if (aiProv) aiProv.addEventListener("change", (e) => { state.aiConfig.provider = e.target.value; state.aiConfig.model = e.target.value === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini"; saveState(); render(); });
    const btnToggleKey = document.getElementById("btnToggleKey");
    if (btnToggleKey) btnToggleKey.addEventListener("click", () => { const inp = document.getElementById("aiApiKey"); if (inp) inp.type = inp.type === "password" ? "text" : "password"; });
    const readAiForm = () => ({ provider: document.getElementById("aiProvider")?.value || "gemini", apiKey: document.getElementById("aiApiKey")?.value.trim() || "", model: document.getElementById("aiModel")?.value.trim() || "gemini-2.5-flash", endpoint: document.getElementById("aiEndpoint")?.value.trim() || state.aiConfig.endpoint, localContext: document.getElementById("aiLocalContext")?.value.trim() || "" });
    const btnSaveAI = document.getElementById("btnSaveAIConfig");
    if (btnSaveAI) btnSaveAI.addEventListener("click", () => { state.aiConfig = readAiForm(); saveState(); showToast("Đã lưu cấu hình AI API!", "success"); render(); });
    const btnTestAI = document.getElementById("btnTestAI");
    if (btnTestAI) btnTestAI.addEventListener("click", async () => { const cfg = readAiForm(); state.aiConfig = cfg; saveState(); const resEl = document.getElementById("aiTestResult"); btnTestAI.disabled = true; resEl.innerHTML = `<span class="badge badge-blue">⏳ Đang kiểm tra...</span>`; try { const msg = await AIGenerator.testConnection(cfg); resEl.innerHTML = `<span class="badge badge-green">✓ ${esc(msg)}</span>`; showToast(msg, "success"); } catch (err) { resEl.innerHTML = `<span class="badge badge-red">✕ ${esc(err.message)}</span>`; } finally { btnTestAI.disabled = false; } });
    const btnTryAI = document.getElementById("btnTryAIFromConfig");
    if (btnTryAI) btnTryAI.addEventListener("click", () => openAIGeneratorModal({ subjectId: state.activeSubjectId }));

    const btnSaveCfg = document.getElementById("btnSaveSettings");
    if (btnSaveCfg) btnSaveCfg.addEventListener("click", () => { state.school = { authority: document.getElementById("cfgAuthority").value.trim() || DEFAULT_SCHOOL.authority, schoolName: document.getElementById("cfgSchoolName").value.trim() || DEFAULT_SCHOOL.schoolName, department: document.getElementById("cfgDepartment").value.trim() || DEFAULT_SCHOOL.department, academicYear: document.getElementById("cfgYear").value.trim() || DEFAULT_SCHOOL.academicYear, teacherName: document.getElementById("cfgTeacher").value.trim() || DEFAULT_SCHOOL.teacherName, deptHeadName: document.getElementById("cfgDeptHead").value.trim() || DEFAULT_SCHOOL.deptHeadName, principalName: document.getElementById("cfgPrincipal").value.trim() || DEFAULT_SCHOOL.principalName, levelLabelMode: document.getElementById("cfgLevelMode").value, tfScoringMode: document.getElementById("cfgTfMode").value }; saveState(); showToast("Đã lưu cấu hình Trường THCS!", "success"); render(); });
    const btnBackup = document.getElementById("btnExportBackup");
    if (btnBackup) btnBackup.addEventListener("click", () => { const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), school: state.school, customPeriods: state.customPeriods, customYccd: state.customYccd, questionBank: state.questionBank, savedExams: state.savedExams }, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `SaoLuu_EduExam_8Mon_${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url); showToast("Đã xuất sao lưu (.json)!", "success"); });
    const inpImport = document.getElementById("inpImportBackup");
    if (inpImport) inpImport.addEventListener("change", (e) => { const file = e.target.files?.[0]; if (!file) return; const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (d.school) state.school = { ...DEFAULT_SCHOOL, ...d.school }; if (d.customPeriods) state.customPeriods = d.customPeriods; if (d.customYccd) state.customYccd = d.customYccd; if (Array.isArray(d.questionBank)) state.questionBank = d.questionBank; if (Array.isArray(d.savedExams)) state.savedExams = d.savedExams; saveState(); showToast("Khôi phục thành công!", "success"); render(); } catch { showToast("File JSON không hợp lệ.", "warn"); } }; r.readAsText(file); });
    const btnResetDemo = document.getElementById("btnResetDemo");
    if (btnResetDemo) btnResetDemo.addEventListener("click", () => { if (!confirm("Khôi phục bản mẫu ban đầu?")) return; localStorage.removeItem(STORAGE_KEY); state = createInitialState(); saveState(); render(); });
  }

  // Static shell events
  document.querySelectorAll(".nav-item").forEach((btn) => btn.addEventListener("click", () => { state.view = btn.dataset.view; state.openPopover = null; saveState(); render(); }));
  document.getElementById("subjectSelect").addEventListener("change", (e) => switchActiveSubject(e.target.value));
  document.getElementById("roleSelect").addEventListener("change", (e) => { state.role = e.target.value; saveState(); showToast(`Đã chuyển vai trò: ${e.target.options[e.target.selectedIndex].text}`, "info"); render(); });
  document.getElementById("btnExamHistoryTop").addEventListener("click", openExamHistoryModal);
  document.getElementById("btnQuickNewExam").addEventListener("click", () => { state.activeExam = createDraftExam(state.activeSubjectId, 6, "GHK1", null, "a", state.customPeriods, state.customYccd, state.questionBank); expandFirstTopicOfActive(); state.view = "studio"; state.studioTab = "matrix"; saveState(); render(); });
  document.getElementById("btnOpenStudioTop").addEventListener("click", () => { state.view = "studio"; saveState(); render(); });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => { if (e.target.id === "modalBackdrop") closeModal(); });

  // Close open popover on outside click
  document.addEventListener("click", () => {
    if (state.openPopover) {
      state.openPopover = null;
      render();
    }
  });

  saveState();
  render();
})();
