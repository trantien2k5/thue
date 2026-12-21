(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { syncThemeUI, toggleTheme, haptic } = TAX_APP.Utils;
  const { SESSION, onShow, showScreen, pushScreen, popScreen, switchTab, bindRouter } = TAX_APP.Router;
  const UI = TAX_APP.UI;
  const Diagnostics = TAX_APP.Diagnostics;

  function openMode(mode) {
    SESSION.mode = mode;
    if (mode !== "smart") SESSION.retryIds = [];
    haptic(6);
    pushScreen("practice");
    Diagnostics.safeRun(`openMode:${mode}`, () => {
      if (mode === "exam") TAX_APP.ExamView.openExamWithDraftCheck();
      else if (mode === "browse") TAX_APP.BrowseView.renderBrowseView();
      else TAX_APP.PracticeView.loadNextCard();
    });
  }

  function bindGlobalKeys() {
    document.addEventListener("keydown", e => {
      if (UI.isConfirmOpen()) {
        if (e.key === "Escape") UI.closeConfirm(false);
        return;
      }
      if (e.key === "Escape" && SESSION.view !== "home") {
        popScreen(false, false);
        return;
      }
      if (SESSION.view !== "practice" || SESSION.mode === "browse") return;

      if (SESSION.mode === "exam") {
        const ex = SESSION.exam;
        if (!ex || ex.submitted) return;
        const item = ex.items[ex.idx];
        if (!item) return;
        if (["1", "2", "3", "4"].includes(e.key)) {
          TAX_APP.ExamView.selectExamOption(Number(e.key) - 1);
        } else if (e.key === "ArrowLeft" && ex.idx > 0) {
          TAX_APP.ExamView.flushExamItemTime();
          ex.idx--;
          TAX_APP.ExamView.renderExamView("prev");
        } else if (e.key === "ArrowRight" && ex.idx < ex.items.length - 1) {
          TAX_APP.ExamView.flushExamItemTime();
          ex.idx++;
          TAX_APP.ExamView.renderExamView("next");
        }
        return;
      }

      const card = SESSION.currentCard;
      if (!card) return;
      if (!card.answered && ["1", "2", "3", "4"].includes(e.key)) {
        TAX_APP.PracticeView.chooseOption(Number(e.key) - 1);
      } else if (card.answered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        TAX_APP.PracticeView.loadNextCard();
      } else if (card.answered && (e.key === "e" || e.key === "E")) {
        TAX_APP.PracticeView.toggleExplain();
      } else if (e.key === "b" || e.key === "B") {
        TAX_APP.PracticeView.toggleCurrentBookmark();
      }
    });
  }

  function bindEvents() {
    UI.bindUI();
    bindRouter();

    document.querySelectorAll("[data-open-mode]").forEach(btn => {
      btn.addEventListener("click", () => openMode(btn.dataset.openMode));
    });

    const btnOpenStats = document.getElementById("btnOpenStats");
    if (btnOpenStats) btnOpenStats.addEventListener("click", () => pushScreen("stats"));

    const btnOpenSettings = document.getElementById("btnOpenSettings");
    if (btnOpenSettings) btnOpenSettings.addEventListener("click", () => pushScreen("settings"));

    const btnOpenScope = document.getElementById("btnOpenScope");
    if (btnOpenScope) btnOpenScope.addEventListener("click", () => TAX_APP.HomeView.openScope());

    const btnPracticeScope = document.getElementById("btnPracticeScope");
    if (btnPracticeScope) btnPracticeScope.addEventListener("click", () => TAX_APP.HomeView.openScope());

    const btnToggleExplain = document.getElementById("btnToggleExplain");
    if (btnToggleExplain) btnToggleExplain.addEventListener("click", () => TAX_APP.PracticeView.toggleExplain());

    const btnToggleBookmark = document.getElementById("btnToggleBookmark");
    if (btnToggleBookmark) btnToggleBookmark.addEventListener("click", () => TAX_APP.PracticeView.toggleCurrentBookmark());

    const btnSmartSuggest = document.getElementById("btnSmartSuggest");
    if (btnSmartSuggest) {
      btnSmartSuggest.addEventListener("click", () => {
        const chId = Number(btnSmartSuggest.dataset.ch || 0);
        if (chId > 0) SESSION.chapter = chId;
        SESSION.retryIds = [];
        SESSION.levelFilter = "auto";
        openMode("smart");
      });
    }

    document.querySelectorAll("[data-nav-back]").forEach(btn => {
      btn.addEventListener("click", () => popScreen(false, false));
    });

    document.querySelectorAll("[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    const btnNext = document.getElementById("btnNext");
    if (btnNext) btnNext.addEventListener("click", () => TAX_APP.PracticeView.loadNextCard());

    document.querySelectorAll(".lvl-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        if (SESSION.scopeDraft) SESSION.scopeDraft.levelFilter = chip.dataset.lvl;
        else SESSION.levelFilter = chip.dataset.lvl;
        haptic(6);
        document.querySelectorAll(".lvl-chip").forEach(c => {
          const active = c === chip;
          c.classList.toggle("active", active);
          c.setAttribute("aria-pressed", String(active));
        });
      });
    });

    const btnApplyScope = document.getElementById("btnStartPractice");
    if (btnApplyScope) btnApplyScope.addEventListener("click", () => TAX_APP.HomeView.applyScopeAndReturn());

    document.querySelectorAll(".js-theme-toggle").forEach(btn => {
      btn.addEventListener("click", toggleTheme);
    });

    TAX_APP.StatsView.bindStatsActions();
    bindGlobalKeys();
  }

  function registerRoutes() {
    onShow("home", () => TAX_APP.HomeView.renderHomeStats());
    onShow("scope", () => TAX_APP.HomeView.renderScopeScreen());
    onShow("stats", () => TAX_APP.StatsView.renderStatsScreen());
    onShow("settings", () => TAX_APP.StatsView.renderSettingsScreen());
    onShow("practice", () => {
      TAX_APP.PracticeView.renderPracticeStatus();
      TAX_APP.BrowseView.syncBrowseChapterBar();
      TAX_APP.PracticeView.syncExplainNavBtn();
    });
  }

  function init() {
    Diagnostics.installGlobalHandlers();
    const probe = TAX_APP.Storage.probeStorage();
    if (!probe.ok) {
      Diagnostics.logEvent("storage", probe.error || "Storage probe failed", "");
      UI.toast(`Cảnh báo: không lưu được tiến độ (${probe.error}).`, "error");
    } else if (probe.mode === "indexedDB") {
      Diagnostics.logEvent("storage", `localStorage đầy/chặn → tự chuyển sang IndexedDB (${probe.error || "quota"})`, "");
    }
    const check = Diagnostics.runIntegrityCheck();
    if (check.healed.length > 0) {
      UI.toast(`Đã tự sửa ${check.healed.length} mục dữ liệu hỏng.`);
    }

    // Hydrate from IndexedDB asynchronously (recovers progress when localStorage quota is full on shared GitHub Pages!)
    if (typeof TAX_APP.Storage.hydrateFromIDB === "function") {
      TAX_APP.Storage.hydrateFromIDB().then(res => {
        if (res && res.hydrated) {
          syncThemeUI();
          TAX_APP.HomeView.renderHomeStats();
          if (SESSION.view === "stats") TAX_APP.StatsView.renderStatsScreen();
          else if (SESSION.view === "settings") TAX_APP.StatsView.renderSettingsScreen();
        } else if (probe.mode === "indexedDB" && !res.idbOk) {
          UI.toast("Trình duyệt đang đầy bộ nhớ lưu trữ — tiến độ có thể không giữ được.", "error");
        }
      });
    }

    global.addEventListener("pagehide", () => {
      if (TAX_APP.Storage.STATE.totalAnswered > 0 || TAX_APP.Storage.STATE.examDraft) {
        TAX_APP.Storage.saveState();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && (TAX_APP.Storage.STATE.totalAnswered > 0 || TAX_APP.Storage.STATE.examDraft)) {
        TAX_APP.Storage.saveState();
      }
    });

    syncThemeUI();
    const totalEl = document.getElementById("subtitleTotal");
    if (totalEl) {
      totalEl.textContent = `${TAX_APP.QUESTIONS.length} câu • ${TAX_APP.CHAPTERS.length} chương`;
    }

    registerRoutes();
    bindEvents();
    SESSION.stack = ["home"];
    showScreen("home", null);
  }

  TAX_APP.App = {
    SESSION,
    init,
    openMode,
    openScope: () => TAX_APP.HomeView.openScope(),
    applyScopeAndReturn: () => TAX_APP.HomeView.applyScopeAndReturn(),
    openStats: () => pushScreen("stats"),
    pushScreen,
    popScreen,
    startExam: () => TAX_APP.ExamView.startExam(),
    submitExam: () => TAX_APP.ExamView.submitExam(),
    loadNextCard: () => TAX_APP.PracticeView.loadNextCard()
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
