(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { STATE, getRecord, resetProgress } = TAX_APP.Storage;
  const { escapeHtml, syncThemeUI } = TAX_APP.Utils;
  const { SESSION } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;

  function renderStatsScreen() {
    const body = document.getElementById("statsBody");
    if (!body) return;
    const questions = TAX_APP.QUESTIONS;
    let rows = TAX_APP.CHAPTERS.map(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const mastered = sub.filter(q => getRecord(q.id).mastery >= 70).length;
      const avg = sub.length
        ? Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length)
        : 0;
      const th = TAX_APP.Storage.getTheta(c.id).toFixed(1);
      return `
        <div class="ch-breakdown-row">
          <div class="ch-breakdown-top">
            <div style="min-width:0;">
              <strong>${escapeHtml(c.code)}: ${escapeHtml(c.title)}</strong>
              <div style="font-size:0.75rem;color:var(--muted);">${escapeHtml(c.law)}</div>
            </div>
            <div style="text-align:right;white-space:nowrap;">
              <b>${avg}%</b> <span style="color:var(--muted);font-size:0.78rem;">(${mastered}/${sub.length} • θ=${th})</span>
            </div>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${avg}%"></div></div>
        </div>`;
    }).join("");

    const lm = Engine.getLevelMastery(0);
    const weakTags = Object.entries(STATE.conceptWeakness || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const weakHtml = weakTags.length
      ? `<div style="margin-top:12px;font-size:0.83rem;background:var(--danger-bg);padding:10px 12px;border-radius:10px;">
           <b style="color:var(--danger);">Cụm kiến thức cần chú ý:</b>
           <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
             ${weakTags.map(([t]) => `<span class="badge b-ch">${escapeHtml(t)}</span>`).join("")}
           </div>
         </div>`
      : "";

    const readiness = Engine.getExamReadiness(0);
    rows += `
      <div style="margin-top:12px;font-size:0.84rem;background:var(--primary-soft);padding:10px 12px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <span><b>Độ sẵn sàng thi (theo trí nhớ thực):</b> <b style="color:var(--primary);">${readiness.readiness}%</b></span>
        <span style="font-size:0.76rem;color:var(--muted);">SE(θ)=±${readiness.thetaSE.toFixed(2)} • Tốc độ=${readiness.speedFactor}×</span>
      </div>
      <div style="margin-top:10px;font-size:0.84rem;background:var(--surface-2);padding:10px 12px;border-radius:10px;">
        <b>Độ thành thạo theo cấp độ (Toàn bộ):</b>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:4px;">
          <span>Mức 1 (Cơ bản): <b>${lm[1]}%</b></span>
          <span>Mức 2 (Trung bình): <b>${lm[2]}%</b></span>
          <span>Mức 3 (Nâng cao): <b>${lm[3]}%</b></span>
          <span>Mức 4 (Khó): <b>${lm[4]}%</b></span>
        </div>
      </div>${weakHtml}`;

    body.innerHTML = rows;
    renderDiagBanner();
  }

  function renderDiagBanner() {
    const box = document.getElementById("diagBox");
    if (!box || !TAX_APP.Diagnostics) return;
    const logs = TAX_APP.Diagnostics.getLogs();
    box.hidden = logs.length === 0;
    if (!logs.length) return;
    const countEl = document.getElementById("diagCount");
    if (countEl) countEl.textContent = `${logs.length}`;
  }

  function bindStatsActions() {
    const btnExport = document.getElementById("btnExportProgress");
    if (btnExport) {
      btnExport.addEventListener("click", () => {
        TAX_APP.Diagnostics.safeRun("export", () => {
          const json = TAX_APP.Storage.exportProgress();
          const blob = new Blob([json], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          const stamp = new Date().toISOString().slice(0, 10);
          a.href = url;
          a.download = `thue-progress-${stamp}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          TAX_APP.UI.toast("Đã xuất tệp sao lưu JSON.");
        });
      });
    }

    const btnImport = document.getElementById("btnImportProgress");
    const importInput = document.getElementById("importFileInput");
    if (btnImport && importInput) {
      btnImport.addEventListener("click", () => importInput.click());
      importInput.addEventListener("change", e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async () => {
          const raw = String(reader.result || "");
          try {
            const preview = TAX_APP.Storage.parseBackupPayload(raw);
            const hasExisting = STATE.totalAnswered > 0;
            if (hasExisting) {
              const ok = await TAX_APP.UI.confirm({
                title: "Ghi đè tiến độ hiện tại?",
                message: `Tệp sao lưu có ${preview.recordCount} câu (${preview.totalAnswered} lượt trả lời). Dữ liệu hiện tại trên máy sẽ bị thay thế.`,
                confirmText: "Khôi phục",
                cancelText: "Hủy",
                danger: true
              });
              if (!ok) {
                importInput.value = "";
                return;
              }
            }
            TAX_APP.Storage.importProgress(raw);
            syncThemeUI();
            SESSION.recentIds = [];
            SESSION.recentQuestions = [];
            SESSION.requeueQueue = [];
            SESSION.wrongStreak = 0;
            TAX_APP.HomeView.renderHomeStats();
            renderStatsScreen();
            TAX_APP.UI.toast(`Đã khôi phục ${preview.recordCount} câu thành công.`);
          } catch (err) {
            TAX_APP.Diagnostics.logEvent("import", err && err.message ? err.message : "Invalid backup");
            TAX_APP.UI.toast("Tệp sao lưu không hợp lệ.", "error");
          }
          importInput.value = "";
        };
        reader.readAsText(file);
      });
    }

    const btnReset = document.getElementById("btnResetProgress");
    if (btnReset) {
      btnReset.addEventListener("click", async () => {
        const ok = await TAX_APP.UI.confirm({
          title: "Xóa toàn bộ tiến độ?",
          message: "Tất cả điểm thành thạo, chỉ số θ và lịch sử ôn tập trên trình duyệt sẽ bị xóa vĩnh viễn. Hãy xuất sao lưu trước nếu cần.",
          confirmText: "Xóa tiến độ",
          cancelText: "Hủy",
          danger: true
        });
        if (!ok) return;
        resetProgress();
        SESSION.recentIds = [];
        SESSION.recentQuestions = [];
        SESSION.requeueQueue = [];
        SESSION.wrongStreak = 0;
        TAX_APP.HomeView.renderHomeStats();
        renderStatsScreen();
        TAX_APP.UI.toast("Đã xóa toàn bộ tiến độ học.");
      });
    }

    const btnCopyDiag = document.getElementById("btnCopyDiag");
    if (btnCopyDiag) {
      btnCopyDiag.addEventListener("click", async () => {
        const report = TAX_APP.Diagnostics.formatReport();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(report);
            TAX_APP.UI.toast("Đã sao chép nhật ký lỗi.");
          } else {
            TAX_APP.UI.toast("Trình duyệt không hỗ trợ sao chép tự động.", "error");
          }
        } catch (err) {
          TAX_APP.UI.toast("Không thể sao chép nhật ký.", "error");
        }
      });
    }

    const btnClearDiag = document.getElementById("btnClearDiag");
    if (btnClearDiag) {
      btnClearDiag.addEventListener("click", () => {
        TAX_APP.Diagnostics.clearLogs();
        renderDiagBanner();
        TAX_APP.UI.toast("Đã xóa nhật ký chẩn đoán.");
      });
    }
  }

  TAX_APP.StatsView = {
    renderStatsScreen,
    bindStatsActions
  };
})(window);
