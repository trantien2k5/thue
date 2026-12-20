(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { STATE, getRecord, resetProgress, saveState } = TAX_APP.Storage;
  const { escapeHtml, syncThemeUI, getChapterById, formatRelativeDay, haptic } = TAX_APP.Utils;
  const { SESSION } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;

  function syncPrefsUI() {
    const prefs = STATE.prefs || { autoExplainWrong: false, sound: true };
    const swDark = document.getElementById("toggleDarkMode");
    if (swDark) swDark.setAttribute("aria-checked", String(STATE.theme === "dark"));
    const swExplain = document.getElementById("toggleAutoExplainWrong");
    if (swExplain) swExplain.setAttribute("aria-checked", String(Boolean(prefs.autoExplainWrong)));
    const swSound = document.getElementById("toggleSound");
    if (swSound) swSound.setAttribute("aria-checked", String(prefs.sound !== false));

    const goal = (STATE.daily && Number(STATE.daily.goal)) || 20;
    const goalBox = document.getElementById("dailyGoalChips");
    if (goalBox && typeof goalBox.querySelectorAll === "function") {
      goalBox.querySelectorAll(".goal-chip").forEach(btn => {
        const active = Number(btn.dataset.goal) === goal;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }
  }

  function renderSettingsScreen() {
    syncPrefsUI();
    renderDiagBanner();
  }

  function renderStatsScreen() {
    const body = document.getElementById("statsBody");
    if (!body) return;
    const questions = TAX_APP.QUESTIONS;
    const rows = TAX_APP.CHAPTERS.map(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const mastered = sub.filter(q => getRecord(q.id).mastery >= 70).length;
      const avg = sub.length
        ? Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length)
        : 0;
      const th = TAX_APP.Storage.getTheta(c.id).toFixed(1);
      return `
        <div class="ch-breakdown-row">
          <div class="ch-breakdown-top">
            <div class="stats-ch-main">
              <div class="stats-ch-head">
                <span class="ch-row-code">C${c.id}</span>
                <span class="stats-ch-title">${escapeHtml(c.title)}</span>
              </div>
              <div class="stats-ch-law">${escapeHtml(c.law)}</div>
            </div>
            <div class="stats-ch-stat">
              <b>${avg}%</b>
              <div class="stats-ch-sub">${mastered}/${sub.length} • θ=${th}</div>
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
      ? `<div class="stats-weak-box">
           <b>Cụm kiến thức cần chú ý:</b>
           <div class="stats-weak-tags">
             ${weakTags.map(([t]) => `<span class="badge b-ch">${escapeHtml(t)}</span>`).join("")}
           </div>
         </div>`
      : "";

    const readiness = Engine.getExamReadiness(0);
    const summaryHtml = `
      <div class="stats-readiness">
        <div>
          <div class="stats-readiness-title">Độ sẵn sàng thi</div>
          <div class="stats-readiness-sub">Tính theo độ thuộc &amp; độ vững</div>
        </div>
        <div class="stats-readiness-right">
          <div class="stats-readiness-val">${readiness.readiness}%</div>
          <div class="stats-readiness-meta">SE(θ)=±${readiness.thetaSE.toFixed(2)} • ${readiness.speedFactor}×</div>
        </div>
      </div>
      <div class="stats-level-grid">
        <div class="stats-level-tile"><span>Mức 1 · Cơ bản</span><b>${lm[1]}%</b></div>
        <div class="stats-level-tile"><span>Mức 2 · TB</span><b>${lm[2]}%</b></div>
        <div class="stats-level-tile"><span>Mức 3 · Nâng cao</span><b>${lm[3]}%</b></div>
        <div class="stats-level-tile"><span>Mức 4 · Khó</span><b>${lm[4]}%</b></div>
      </div>`;

    const history = Array.isArray(STATE.examHistory) ? STATE.examHistory : [];
    const historyHtml = history.length
      ? `<div class="card stats-backup-card">
           <div class="sec-label card-sec-label">Lịch sử thi thử gần đây</div>
           <div class="exam-history-list">
             ${history
               .map(h => {
                 const num = Number(h.score10) || 0;
                 const cls = num >= 8 ? "is-good" : num >= 5 ? "is-mid" : "is-low";
                 const chName = h.chapter === 0 ? "Tất cả 6 chương" : getChapterById(h.chapter).code;
                 return `
                   <div class="exam-hist-row">
                     <div class="exam-hist-main">
                       <div class="exam-hist-title">${escapeHtml(chName)}</div>
                       <div class="exam-hist-sub">${h.right}/${h.total} câu đúng • ${escapeHtml(formatRelativeDay(h.at))}</div>
                     </div>
                     <span class="exam-hist-score ${cls}">${escapeHtml(h.score10)}/10</span>
                   </div>`;
               })
               .join("")}
           </div>
         </div>`
      : "";

    body.innerHTML = `${summaryHtml}${historyHtml}<div class="card stats-card">${rows}</div>${weakHtml}`;
    syncPrefsUI();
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
    const swDark = document.getElementById("toggleDarkMode");
    if (swDark) {
      swDark.addEventListener("click", () => {
        TAX_APP.Utils.toggleTheme();
        syncPrefsUI();
      });
    }

    const goalBox = document.getElementById("dailyGoalChips");
    if (goalBox && typeof goalBox.querySelectorAll === "function") {
      goalBox.querySelectorAll(".goal-chip").forEach(btn => {
        btn.addEventListener("click", () => {
          const nextGoal = Math.max(5, Math.min(100, Number(btn.dataset.goal) || 20));
          STATE.daily = STATE.daily || { date: "", count: 0, goal: nextGoal };
          STATE.daily.goal = nextGoal;
          saveState();
          syncPrefsUI();
          TAX_APP.HomeView.renderHomeStats();
          haptic(6);
          TAX_APP.UI.toast(`Đã đặt mục tiêu ${nextGoal} câu/ngày.`);
        });
      });
    }

    const swExplain = document.getElementById("toggleAutoExplainWrong");
    if (swExplain) {
      swExplain.addEventListener("click", () => {
        STATE.prefs = STATE.prefs || { autoExplainWrong: false, sound: true };
        STATE.prefs.autoExplainWrong = !STATE.prefs.autoExplainWrong;
        saveState();
        syncPrefsUI();
        haptic(6);
      });
    }

    const swSound = document.getElementById("toggleSound");
    if (swSound) {
      swSound.addEventListener("click", () => {
        STATE.prefs = STATE.prefs || { autoExplainWrong: false, sound: true };
        STATE.prefs.sound = !STATE.prefs.sound;
        saveState();
        syncPrefsUI();
        haptic(6);
        if (STATE.prefs.sound) TAX_APP.Utils.playFeedbackSound("right");
      });
    }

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
    renderSettingsScreen,
    bindStatsActions
  };
})(window);
