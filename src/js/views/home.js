(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { STATE, getRecord } = TAX_APP.Storage;
  const { LEVEL_SHORT, escapeHtml, getChapterById, haptic } = TAX_APP.Utils;
  const { SESSION, pushScreen, popScreen } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;

  function getScopeSummary() {
    const chLabel = SESSION.chapter === 0 ? "Tất cả" : getChapterById(SESSION.chapter).code;
    const lvLabel = LEVEL_SHORT[String(SESSION.levelFilter)] || "Tự động";
    return `${chLabel} · ${lvLabel}`;
  }

  function renderHomeScopeLabel() {
    const el = document.getElementById("homeScopeLabel");
    if (el) el.textContent = getScopeSummary();
  }

  function renderHomeStats() {
    const questions = TAX_APP.QUESTIONS;
    const turn = STATE.turnCount || 0;
    let mastered = 0;
    let sumMastery = 0;
    let due = 0;
    let weak = 0;

    for (let i = 0; i < questions.length; i++) {
      const r = getRecord(questions[i].id);
      sumMastery += r.mastery;
      if (r.mastery >= 70) mastered++;
      if (r.attempts > 0 && (r.lastResult === false || r.mastery < 50 || (r.dueTurn > 0 && turn >= r.dueTurn))) due++;
      if (r.attempts > 0 && (r.lastResult === false || r.mastery < 70)) weak++;
    }

    const avgMastery = questions.length ? Math.round(sumMastery / questions.length) : 0;
    const acc = STATE.totalAnswered ? Math.round((STATE.totalCorrect / STATE.totalAnswered) * 100) : 0;

    const pctEl = document.getElementById("stMasteryPct");
    if (pctEl) pctEl.textContent = `${avgMastery}%`;
    const ringEl = document.getElementById("progRingFill");
    if (ringEl) {
      const circumference = 175.93;
      const clamped = Math.max(0, Math.min(100, avgMastery));
      ringEl.style.strokeDashoffset = `${(circumference * (1 - clamped / 100)).toFixed(2)}`;
    }
    const adaptEl = document.getElementById("progAdaptive");
    if (adaptEl) adaptEl.textContent = "Tầng thích ứng: " + Engine.getAdaptiveTargetLevel(0).label;
    const mEl = document.getElementById("stMastered");
    if (mEl) mEl.textContent = `${mastered}`;
    const tEl = document.getElementById("stTotal");
    if (tEl) tEl.textContent = `${questions.length}`;
    const accEl = document.getElementById("stAcc");
    if (accEl) accEl.textContent = `${acc}%`;
    const dueEl = document.getElementById("stDue");
    if (dueEl) dueEl.textContent = `${due}`;

    const badgeDue = document.getElementById("badgeSmartDue");
    if (badgeDue) {
      badgeDue.hidden = due === 0;
      badgeDue.textContent = `${due}`;
    }
    const badgeWeak = document.getElementById("badgeWeakCount");
    if (badgeWeak) {
      badgeWeak.hidden = weak === 0;
      badgeWeak.textContent = `${weak}`;
    }

    // Daily goal & streak strip
    const todayKey = TAX_APP.Utils.getTodayKey();
    const yesterdayKey = TAX_APP.Utils.getYesterdayKey();
    const daily = STATE.daily && STATE.daily.date === todayKey ? STATE.daily : { count: 0, goal: (STATE.daily && STATE.daily.goal) || 20 };
    const goal = Math.max(5, Number(daily.goal) || 20);
    const doneCount = Math.max(0, Number(daily.count) || 0);
    const dailyPct = Math.min(100, Math.round((doneCount / goal) * 100));
    const stObj = STATE.streak || { count: 0, lastDate: "" };
    const activeStreak = stObj.lastDate === todayKey || stObj.lastDate === yesterdayKey ? Number(stObj.count) || 0 : 0;

    const streakEl = document.getElementById("stStreak");
    if (streakEl) streakEl.textContent = `🔥 ${activeStreak} ngày`;
    const dailyFill = document.getElementById("stDailyFill");
    if (dailyFill && dailyFill.style) dailyFill.style.width = `${dailyPct}%`;
    const dailyEl = document.getElementById("stDaily");
    if (dailyEl) {
      dailyEl.textContent = doneCount >= goal ? `✓ ${doneCount}/${goal} hôm nay` : `${doneCount}/${goal} hôm nay`;
      dailyEl.classList.toggle("is-done", doneCount >= goal);
    }

    // Weakest-chapter smart suggestion
    const chapters = TAX_APP.CHAPTERS;
    let weakest = null;
    chapters.forEach(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const chAvg = sub.length ? Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length) : 0;
      if (!weakest || chAvg < weakest.avg) weakest = { c, avg: chAvg };
    });
    const sugBtn = document.getElementById("btnSmartSuggest");
    const sugTitle = document.getElementById("suggestTitle");
    const sugSub = document.getElementById("suggestSub");
    if (sugBtn && weakest) {
      sugBtn.dataset.ch = String(weakest.c.id);
      if (sugTitle) {
        sugTitle.textContent =
          STATE.totalAnswered === 0
            ? `Bắt đầu từ ${weakest.c.code}: ${weakest.c.title}`
            : `Ưu tiên ${weakest.c.code}: ${weakest.c.title}`;
      }
      if (sugSub) {
        sugSub.textContent =
          STATE.totalAnswered === 0
            ? "Gợi ý lộ trình nền tảng · Chạm để học ngay"
            : `Đang thấp nhất (${weakest.avg}%) · Vào ôn ngay`;
      }
    }

    renderHomeScopeLabel();
  }

  function openScope() {
    SESSION.scopeDraft = {
      chapter: SESSION.chapter,
      levelFilter: SESSION.levelFilter
    };
    pushScreen("scope");
  }

  function renderChapterList() {
    const bar = document.getElementById("chapterBar");
    if (!bar) return;
    const questions = TAX_APP.QUESTIONS;
    const chapters = TAX_APP.CHAPTERS;
    const selectedCh = SESSION.scopeDraft ? SESSION.scopeDraft.chapter : SESSION.chapter;
    const allAvg = questions.length
      ? Math.round(questions.reduce((s, q) => s + getRecord(q.id).mastery, 0) / questions.length)
      : 0;

    const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>`;
    let html = `
      <button type="button" class="ch-row ${selectedCh === 0 ? "active" : ""}" data-ch="0" aria-pressed="${selectedCh === 0}">
        <span class="ch-radio" aria-hidden="true">${checkSvg}</span>
        <span class="ch-row-main">
          <span class="ch-row-head">
            <span class="ch-row-code">ALL</span>
            <span class="ch-row-title">Tất cả ${chapters.length} chương</span>
          </span>
          <span class="ch-row-law">${questions.length} câu • Tổng hợp Cơ bản → Vận dụng cao</span>
        </span>
        <span class="ch-row-pct ${allAvg === 0 ? "is-zero" : ""}">
          <span>${allAvg}%</span>
          <span class="ch-mini-bar"><span style="width:${allAvg}%"></span></span>
        </span>
      </button>`;

    chapters.forEach(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const avg = sub.length
        ? Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length)
        : 0;
      const active = selectedCh === c.id;
      html += `
        <button type="button" class="ch-row ${active ? "active" : ""}" data-ch="${c.id}" aria-pressed="${active}">
          <span class="ch-radio" aria-hidden="true">${checkSvg}</span>
          <span class="ch-row-main">
            <span class="ch-row-head">
              <span class="ch-row-code">C${c.id}</span>
              <span class="ch-row-title">${escapeHtml(c.title)}</span>
            </span>
            <span class="ch-row-law">${sub.length} câu • ${escapeHtml(c.law)}</span>
          </span>
          <span class="ch-row-pct ${avg === 0 ? "is-zero" : ""}">
            <span>${avg}%</span>
            <span class="ch-mini-bar"><span style="width:${avg}%"></span></span>
          </span>
        </button>`;
    });

    bar.innerHTML = html;
    bar.querySelectorAll(".ch-row").forEach(btn => {
      btn.addEventListener("click", () => {
        const chId = Number(btn.dataset.ch);
        if (SESSION.scopeDraft) SESSION.scopeDraft.chapter = chId;
        else SESSION.chapter = chId;
        haptic(6);
        renderChapterList();
      });
    });
  }

  function renderScopeScreen() {
    const parentScreen = SESSION.stack.length >= 2 ? SESSION.stack[SESSION.stack.length - 2] : "home";
    const titleEl = document.getElementById("scopeTitle");
    if (titleEl) titleEl.textContent = "Phạm vi & Độ khó";

    const levelWrap = document.getElementById("levelWrap");
    if (levelWrap) levelWrap.hidden = parentScreen === "practice" && SESSION.mode === "exam";

    const activeLv = SESSION.scopeDraft ? SESSION.scopeDraft.levelFilter : SESSION.levelFilter;
    document.querySelectorAll(".lvl-chip").forEach(chip => {
      const active = chip.dataset.lvl === String(activeLv);
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });

    const ctaBtn = document.getElementById("btnStartPractice");
    if (ctaBtn) {
      ctaBtn.textContent = parentScreen === "practice" ? "Áp dụng thay đổi" : "Áp dụng phạm vi";
    }
    renderChapterList();
  }

  async function applyScopeAndReturn() {
    const nextCh = SESSION.scopeDraft ? SESSION.scopeDraft.chapter : SESSION.chapter;
    const nextLv = SESSION.scopeDraft ? SESSION.scopeDraft.levelFilter : SESSION.levelFilter;
    const changed = nextCh !== SESSION.chapter || nextLv !== SESSION.levelFilter;
    const parentScreen = SESSION.stack.length >= 2 ? SESSION.stack[SESSION.stack.length - 2] : "home";

    if (
      changed &&
      parentScreen === "practice" &&
      SESSION.mode === "exam" &&
      SESSION.exam &&
      !SESSION.exam.submitted &&
      nextCh !== SESSION.chapter
    ) {
      const ok = await TAX_APP.UI.confirm({
        title: "Đổi chương thi thử?",
        message: "Đổi phạm vi chương sẽ hủy bài thi đang làm và tạo đề mới.",
        confirmText: "Tạo đề mới",
        cancelText: "Giữ nguyên",
        danger: true
      });
      if (!ok) return;
    }

    SESSION.chapter = nextCh;
    SESSION.levelFilter = nextLv;
    SESSION.ladderIndex = 0;
    SESSION.scopeDraft = null;

    await popScreen(false, true);

    if (parentScreen === "practice" && changed) {
      if (SESSION.mode === "exam") TAX_APP.ExamView.startExam();
      else if (SESSION.mode === "browse") TAX_APP.BrowseView.renderBrowseView();
      else TAX_APP.PracticeView.loadNextCard();
    } else if (parentScreen === "home") {
      renderHomeScopeLabel();
    }

    if (changed) {
      TAX_APP.UI.toast(`Đã áp dụng: ${getScopeSummary()}`);
    }
  }

  TAX_APP.HomeView = {
    getScopeSummary,
    renderHomeScopeLabel,
    renderHomeStats,
    openScope,
    renderScopeScreen,
    renderChapterList,
    applyScopeAndReturn
  };
})(window);
