(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const DIAG_KEY = "tax_vn_2026_diag_v1";
  const MAX_LOGS = 30;

  let _logs = [];
  let _installed = false;

  function loadLogs() {
    try {
      const raw = global.localStorage.getItem(DIAG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) _logs = parsed.slice(-MAX_LOGS);
      }
    } catch (err) {
      _logs = [];
    }
  }

  function persistLogs() {
    try {
      if (TAX_APP.Storage && typeof TAX_APP.Storage.isLocalQuotaFull === "function" && TAX_APP.Storage.isLocalQuotaFull()) {
        return;
      }
      global.localStorage.setItem(DIAG_KEY, JSON.stringify(_logs.slice(-MAX_LOGS)));
    } catch (err) {
      // Ignore storage errors inside diagnostics
    }
  }

  function logEvent(kind, message, detail) {
    const entry = {
      at: new Date().toISOString(),
      kind: String(kind || "error"),
      message: String(message || "Unknown error").slice(0, 260),
      detail: detail ? String(detail).slice(0, 320) : ""
    };
    _logs.push(entry);
    if (_logs.length > MAX_LOGS) _logs = _logs.slice(-MAX_LOGS);
    persistLogs();
    return entry;
  }

  function getLogs() {
    return _logs.slice();
  }

  function clearLogs() {
    _logs = [];
    persistLogs();
  }

  /**
   * Closed-loop runtime guard for user actions / renders.
   */
  function safeRun(label, fn, fallback) {
    try {
      return fn();
    } catch (err) {
      logEvent("runtime", `[${label}] ${err && err.message ? err.message : err}`, err && err.stack);
      if (TAX_APP.UI && typeof TAX_APP.UI.toast === "function") {
        TAX_APP.UI.toast("Đã xảy ra lỗi nhỏ, hệ thống đã tự ghi nhận.", "error");
      }
      return fallback;
    }
  }

  /**
   * Closed-loop data & state integrity check with automatic self-healing.
   */
  function runIntegrityCheck() {
    const issues = [];
    const healed = [];
    const chapters = TAX_APP.CHAPTERS || [];
    const questions = TAX_APP.QUESTIONS || [];

    if (!chapters.length) issues.push("Danh sách chương đang trống.");
    if (!questions.length) issues.push("Ngân hàng câu hỏi đang trống.");

    const chIds = new Set(chapters.map(c => c.id));
    const seenQ = new Set();

    questions.forEach(q => {
      if (!q || !q.id) {
        issues.push("Có câu hỏi thiếu mã ID.");
        return;
      }
      if (seenQ.has(q.id)) issues.push(`Trùng mã câu hỏi: ${q.id}`);
      seenQ.add(q.id);
      if (!chIds.has(q.chapter)) issues.push(`Câu ${q.id} sai mã chương (${q.chapter}).`);
      if (![1, 2, 3, 4].includes(q.level)) issues.push(`Câu ${q.id} sai mức độ (${q.level}).`);
      if (!Array.isArray(q.options) || q.options.length !== 4) issues.push(`Câu ${q.id} không đủ 4 đáp án.`);
      if (typeof q.answer !== "number" || q.answer < 0 || q.answer > 3) issues.push(`Câu ${q.id} sai vị trí đáp án.`);
      if (!q.explain || !q.explain.trim()) issues.push(`Câu ${q.id} thiếu giải thích.`);
    });

    // Self-heal persisted user state if corrupted
    const Storage = TAX_APP.Storage;
    if (Storage && Storage.STATE) {
      const st = Storage.STATE;
      let dirty = false;

      if (!st.records || typeof st.records !== "object") {
        st.records = {};
        healed.push("Khởi tạo lại bảng records bị hỏng.");
        dirty = true;
      }
      for (const [id, rec] of Object.entries(st.records)) {
        if (!rec || typeof rec !== "object") {
          delete st.records[id];
          healed.push(`Xóa bản ghi hỏng: ${id}`);
          dirty = true;
          continue;
        }
        const clean = Storage.sanitizeRecord(rec);
        if (JSON.stringify(clean) !== JSON.stringify(rec)) {
          st.records[id] = clean;
          healed.push(`Chuẩn hóa chỉ số câu ${id}`);
          dirty = true;
        }
      }

      if (!Number.isFinite(st.totalAnswered) || st.totalAnswered < 0) {
        st.totalAnswered = 0;
        healed.push("Đặt lại totalAnswered không hợp lệ.");
        dirty = true;
      }
      if (!Number.isFinite(st.totalCorrect) || st.totalCorrect < 0 || st.totalCorrect > st.totalAnswered) {
        st.totalCorrect = Math.max(0, Math.min(st.totalAnswered, Number(st.totalCorrect) || 0));
        healed.push("Cân chỉnh lại totalCorrect ≤ totalAnswered.");
        dirty = true;
      }
      if (!Number.isFinite(st.turnCount) || st.turnCount < 0) {
        st.turnCount = 0;
        healed.push("Đặt lại turnCount không hợp lệ.");
        dirty = true;
      }
      if (typeof st.rtRatioEma !== "number" || !Number.isFinite(st.rtRatioEma) || st.rtRatioEma < 0.45 || st.rtRatioEma > 2.2) {
        st.rtRatioEma = 1.0;
        healed.push("Đặt lại rtRatioEma về mặc định 1.0.");
        dirty = true;
      }
      if (st.theta && typeof st.theta === "object") {
        for (const [k, v] of Object.entries(st.theta)) {
          if (typeof v !== "number" || !Number.isFinite(v) || v < 1.0 || v > 4.2) {
            st.theta[k] = typeof v === "number" && Number.isFinite(v) ? Math.max(1.0, Math.min(4.2, +v.toFixed(3))) : 1.6;
            healed.push(`Giới hạn lại θ[${k}].`);
            dirty = true;
          }
        }
      }
      if (!st.bookmarks || typeof st.bookmarks !== "object") {
        st.bookmarks = {};
        dirty = true;
      }
      if (!st.streak || typeof st.streak !== "object") {
        st.streak = { count: 0, lastDate: "" };
        dirty = true;
      }
      if (!st.daily || typeof st.daily !== "object") {
        st.daily = { date: "", count: 0, goal: 20 };
        dirty = true;
      }
      if (!Array.isArray(st.examHistory)) {
        st.examHistory = [];
        dirty = true;
      }
      if (!st.prefs || typeof st.prefs !== "object") {
        st.prefs = { autoExplainWrong: false, sound: true };
        dirty = true;
      }
      if (dirty) Storage.saveState();
    }

    if (issues.length) {
      logEvent("integrity", `Phát hiện ${issues.length} lỗi dữ liệu`, issues.slice(0, 5).join(" | "));
    }
    if (healed.length) {
      logEvent("heal", `Đã tự khôi phục ${healed.length} mục trạng thái`, healed.slice(0, 5).join(" | "));
    }

    return { ok: issues.length === 0, issues, healed };
  }

  function installGlobalHandlers() {
    if (_installed) return;
    _installed = true;
    loadLogs();

    global.addEventListener("error", e => {
      const msg = e && e.message ? e.message : "Script error";
      const src = e && e.filename ? `${e.filename}:${e.lineno || 0}` : "";
      logEvent("window.error", msg, src);
    });

    global.addEventListener("unhandledrejection", e => {
      const reason = e && e.reason ? (e.reason.message || String(e.reason)) : "Unhandled promise rejection";
      logEvent("promise", reason, "");
    });
  }

  function formatReport() {
    return JSON.stringify(
      {
        app: "OnLuyenThue2026",
        timestamp: new Date().toISOString(),
        questions: (TAX_APP.QUESTIONS || []).length,
        chapters: (TAX_APP.CHAPTERS || []).length,
        logs: _logs
      },
      null,
      2
    );
  }

  TAX_APP.Diagnostics = {
    installGlobalHandlers,
    runIntegrityCheck,
    safeRun,
    logEvent,
    getLogs,
    clearLogs,
    formatReport
  };
})(window);
