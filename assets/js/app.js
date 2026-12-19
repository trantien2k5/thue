(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { STATE, getRecord, saveState, resetProgress } = TAX_APP.Storage;
  const Engine = TAX_APP.Engine;
  const LEVEL_META = Engine.LEVEL_META;

  const MODE_LABELS = {
    smart: "Ôn thông minh",
    ladder: "Dễ → Khó",
    weak: "Câu hay sai",
    exam: "Thi thử 20 câu",
    browse: "Sổ tay tra cứu"
  };

  const CTA_LABELS = {
    smart: "Bắt đầu ôn thông minh →",
    ladder: "Bắt đầu lộ trình →",
    weak: "Luyện câu hay sai →",
    exam: "Bắt đầu thi thử →",
    browse: "Mở sổ tay tra cứu →"
  };

  const SESSION = {
    view: "home", // "home" | "scope" | "stats" | "practice"
    stack: ["home"],
    chapter: 0,
    mode: "smart",
    levelFilter: "auto",
    recentIds: [],
    recentQuestions: [],
    requeueQueue: [],
    wrongStreak: 0,
    currentCard: null,
    ladderIndex: 0,
    exam: null,
    browseSearch: ""
  };

  const SCREEN_IDS = {
    home: "homeView",
    scope: "scopeView",
    stats: "statsView",
    practice: "practiceView"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();
  }

  function getChapterById(id) {
    return TAX_APP.CHAPTERS.find(c => c.id === id) || { id, code: `Chương ${id}`, title: "", law: "" };
  }

  function syncThemeUI() {
    const isDark = STATE.theme === "dark";
    document.documentElement.setAttribute("data-theme", STATE.theme);
    const meta = document.getElementById("metaThemeColor");
    if (meta) meta.setAttribute("content", isDark ? "#080d1a" : "#4f46e5");
    const label = isDark ? "Sáng" : "Tối";
    const title = isDark ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối";
    document.querySelectorAll(".js-theme-toggle").forEach(btn => {
      btn.textContent = label;
      btn.title = title;
      btn.setAttribute("aria-label", title);
    });
  }

  function fmtTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  let _historyDepth = 0;
  let _ignoreNextPop = false;

  function safePushHistory(screenName) {
    try {
      if (global.history && typeof global.history.pushState === "function") {
        global.history.pushState({ screen: screenName, depth: SESSION.stack.length - 1 }, "");
        _historyDepth += 1;
      }
    } catch (err) {
      // Ignore history API restrictions on some file:// environments
    }
  }

  function safeReplaceHistory(screenName) {
    try {
      if (global.history && typeof global.history.replaceState === "function") {
        global.history.replaceState({ screen: screenName, depth: SESSION.stack.length - 1 }, "");
      }
    } catch (err) {
      // Ignore history API restrictions
    }
  }

  function safeHistoryBack() {
    if (_historyDepth <= 0) return;
    try {
      if (global.history && typeof global.history.back === "function") {
        _historyDepth -= 1;
        _ignoreNextPop = true;
        global.history.back();
      }
    } catch (err) {
      _ignoreNextPop = false;
    }
  }

  function showScreen(screenName, direction) {
    SESSION.view = screenName;
    Object.entries(SCREEN_IDS).forEach(([key, domId]) => {
      const el = document.getElementById(domId);
      if (!el) return;
      const active = key === screenName;
      el.hidden = !active;
      el.classList.remove("nav-enter-forward", "nav-enter-back");
      if (active && direction) {
        // Force reflow so push/pop animation replays cleanly
        void el.offsetWidth;
        el.classList.add(direction === "forward" ? "nav-enter-forward" : "nav-enter-back");
      }
    });
    if (global.scrollTo) {
      global.scrollTo(0, 0);
    }
    if (screenName === "home") {
      renderHomeStats();
    } else if (screenName === "scope") {
      renderScopeScreen();
    } else if (screenName === "stats") {
      renderStatsScreen();
    } else if (screenName === "practice") {
      renderPracticeStatus();
      syncBrowseChapterBar();
    }
  }

  function pushScreen(screenName) {
    if (SESSION.stack[SESSION.stack.length - 1] === screenName) {
      showScreen(screenName, null);
      return;
    }
    SESSION.stack.push(screenName);
    safePushHistory(screenName);
    showScreen(screenName, "forward");
  }

  function guardLeavePractice() {
    if (SESSION.view === "practice" && SESSION.mode === "exam" && SESSION.exam && !SESSION.exam.submitted) {
      if (!confirm("Bài thi thử đang chạy. Bạn muốn thoát về màn hình trước?")) return false;
      if (SESSION.exam.timerId) clearInterval(SESSION.exam.timerId);
      SESSION.exam = null;
    }
    return true;
  }

  function popScreen(fromPopState) {
    if (SESSION.stack.length <= 1) return;
    if (!guardLeavePractice()) {
      if (fromPopState) safePushHistory(SESSION.view);
      return;
    }
    SESSION.stack.pop();
    const target = SESSION.stack[SESSION.stack.length - 1] || "home";
    showScreen(target, "back");
    if (fromPopState) {
      _historyDepth = Math.max(0, _historyDepth - 1);
    } else {
      safeHistoryBack();
    }
  }

  function openMode(mode) {
    SESSION.mode = mode;
    if (mode === "browse") {
      SESSION.chapter = 0;
      SESSION.levelFilter = "auto";
      pushScreen("practice");
      renderWorkspace();
      return;
    }
    pushScreen("scope");
  }

  function openStats() {
    pushScreen("stats");
  }

  function startPractice() {
    pushScreen("practice");
    if (SESSION.mode === "exam") startExam();
    else if (SESSION.mode === "browse") renderWorkspace();
    else loadNextCard();
  }

  function renderPracticeStatus() {
    const box = document.getElementById("practiceStatus");
    if (!box) return;
    const chName = SESSION.chapter === 0 ? "Tất cả" : getChapterById(SESSION.chapter).code;
    const acc = STATE.totalAnswered ? Math.round((STATE.totalCorrect / STATE.totalAnswered) * 100) : 0;
    box.innerHTML = `<strong>${escapeHtml(chName)}</strong> • ${escapeHtml(MODE_LABELS[SESSION.mode] || "")} • ${acc}%`;
  }

  function syncBrowseChapterBar() {
    const bar = document.getElementById("browseChapterBar");
    if (!bar) return;
    const show = SESSION.view === "practice" && SESSION.mode === "browse";
    bar.hidden = !show;
    if (!show) return;

    const chapters = TAX_APP.CHAPTERS;
    let html = `<button type="button" class="ch-pill ${SESSION.chapter === 0 ? "active" : ""}" data-bch="0" aria-pressed="${SESSION.chapter === 0}">Tất cả</button>`;
    chapters.forEach(c => {
      const active = SESSION.chapter === c.id;
      html += `<button type="button" class="ch-pill ${active ? "active" : ""}" data-bch="${c.id}" aria-pressed="${active}">${escapeHtml(c.code)}</button>`;
    });
    bar.innerHTML = html;
    bar.querySelectorAll(".ch-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        SESSION.chapter = Number(btn.dataset.bch);
        syncBrowseChapterBar();
        renderPracticeStatus();
        updateBrowseResults();
      });
    });
  }

  function loadNextCard() {
    let picked = null;
    if (SESSION.mode === "smart") picked = Engine.pickNextSmartQuestion(SESSION);
    else if (SESSION.mode === "ladder") picked = Engine.pickNextLadderQuestion(SESSION);
    else if (SESSION.mode === "weak") picked = Engine.pickNextWeakQuestion(SESSION);

    if (!picked) {
      SESSION.currentCard = null;
      renderWorkspace();
      return;
    }

    SESSION.recentIds.push(picked.q.id);
    if (SESSION.recentIds.length > 40) SESSION.recentIds.shift();
    SESSION.recentQuestions.push(picked.q);
    if (SESSION.recentQuestions.length > 12) SESSION.recentQuestions.shift();

    const { shuffledOpts, correctIdx } = Engine.shuffleOptions(picked.q);
    SESSION.currentCard = {
      q: picked.q,
      shuffledOpts,
      correctIdx,
      reason: picked.reason,
      answered: false,
      chosenIdx: -1,
      startTime: Date.now()
    };
    renderWorkspace();
  }

  function startExam() {
    const items = Engine.buildExamItems(SESSION.chapter, 20).map(it => ({
      ...it,
      elapsedMs: 0
    }));
    if (SESSION.exam && SESSION.exam.timerId) clearInterval(SESSION.exam.timerId);

    SESSION.exam = {
      items,
      idx: 0,
      submitted: false,
      secondsLeft: items.length * 60,
      itemEnteredAt: Date.now(),
      timerId: null
    };

    SESSION.exam.timerId = setInterval(() => {
      if (!SESSION.exam || SESSION.exam.submitted) return;
      SESSION.exam.secondsLeft -= 1;
      const el = document.getElementById("examTimer");
      if (el) el.textContent = fmtTime(SESSION.exam.secondsLeft);
      if (SESSION.exam.secondsLeft <= 0) submitExam();
    }, 1000);

    renderWorkspace();
  }

  function flushExamItemTime() {
    const ex = SESSION.exam;
    if (!ex || ex.submitted || !ex.items[ex.idx]) return;
    const now = Date.now();
    if (ex.itemEnteredAt) {
      ex.items[ex.idx].elapsedMs = (ex.items[ex.idx].elapsedMs || 0) + Math.max(0, now - ex.itemEnteredAt);
    }
    ex.itemEnteredAt = now;
  }

  function submitExam() {
    if (!SESSION.exam || SESSION.exam.submitted) return;
    flushExamItemTime();
    SESSION.exam.submitted = true;
    if (SESSION.exam.timerId) clearInterval(SESSION.exam.timerId);

    SESSION.exam.items.forEach(item => {
      if (item.chosenIdx !== -1) {
        const ms = item.elapsedMs > 0 ? item.elapsedMs : Engine.EXPECTED_MS[item.q.level] || 25000;
        Engine.recordAnswer(item.q, item.chosenIdx === item.correctIdx, ms, null, null);
      }
    });

    renderHomeStats();
    renderPracticeStatus();
    renderWorkspace();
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

    const avgMastery = Math.round(sumMastery / questions.length);
    const acc = STATE.totalAnswered ? Math.round((STATE.totalCorrect / STATE.totalAnswered) * 100) : 0;

    const pctEl = document.getElementById("stMasteryPct");
    if (pctEl) pctEl.textContent = `${avgMastery}%`;
    const adaptEl = document.getElementById("progAdaptive");
    if (adaptEl) adaptEl.textContent = "Tầng thích ứng: " + Engine.getAdaptiveTargetLevel(0).label;
    const barEl = document.getElementById("progBar");
    if (barEl) barEl.style.width = `${avgMastery}%`;
    const mEl = document.getElementById("stMastered");
    const tEl = document.getElementById("stTotal");
    if (mEl) mEl.textContent = `${mastered}`;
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
  }

  function renderScopeScreen() {
    const titleEl = document.getElementById("scopeTitle");
    if (titleEl) titleEl.textContent = MODE_LABELS[SESSION.mode] || "Chọn phạm vi";

    const levelWrap = document.getElementById("levelWrap");
    if (levelWrap) levelWrap.hidden = SESSION.mode === "exam";

    const levelSel = document.getElementById("levelFilter");
    if (levelSel) levelSel.value = SESSION.levelFilter;

    const ctaBtn = document.getElementById("btnStartPractice");
    if (ctaBtn) ctaBtn.textContent = CTA_LABELS[SESSION.mode] || "Bắt đầu luyện tập →";

    renderChapterList();
  }

  function renderChapterList() {
    const bar = document.getElementById("chapterBar");
    if (!bar) return;
    const questions = TAX_APP.QUESTIONS;
    const chapters = TAX_APP.CHAPTERS;
    const allAvg = Math.round(questions.reduce((s, q) => s + getRecord(q.id).mastery, 0) / questions.length);

    let html = `
      <button type="button" class="ch-row ${SESSION.chapter === 0 ? "active" : ""}" data-ch="0" aria-pressed="${SESSION.chapter === 0}">
        <span class="ch-radio" aria-hidden="true"></span>
        <span class="ch-row-main">
          <span class="ch-row-top">
            <span class="ch-row-title">Tất cả (${chapters.length} chương)</span>
            <span class="ch-row-cnt">${questions.length} câu</span>
          </span>
          <span class="ch-row-law">Tổng hợp từ Cơ bản đến Vận dụng cao • Luật 2025–2026</span>
        </span>
        <span class="ch-row-pct">
          <span>${allAvg}%</span>
          <span class="ch-mini-bar"><span style="width:${allAvg}%"></span></span>
        </span>
      </button>`;

    chapters.forEach(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const avg = Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length);
      const active = SESSION.chapter === c.id;
      html += `
        <button type="button" class="ch-row ${active ? "active" : ""}" data-ch="${c.id}" aria-pressed="${active}">
          <span class="ch-radio" aria-hidden="true"></span>
          <span class="ch-row-main">
            <span class="ch-row-top">
              <span class="ch-row-title">${escapeHtml(c.code)}: ${escapeHtml(c.title)}</span>
              <span class="ch-row-cnt">${sub.length} câu</span>
            </span>
            <span class="ch-row-law">${escapeHtml(c.law)}</span>
          </span>
          <span class="ch-row-pct">
            <span>${avg}%</span>
            <span class="ch-mini-bar"><span style="width:${avg}%"></span></span>
          </span>
        </button>`;
    });

    bar.innerHTML = html;
    bar.querySelectorAll(".ch-row").forEach(btn => {
      btn.addEventListener("click", () => {
        SESSION.chapter = Number(btn.dataset.ch);
        SESSION.ladderIndex = 0;
        renderChapterList();
      });
    });
  }

  function chooseOption(idx) {
    const card = SESSION.currentCard;
    if (!card || card.answered) return;
    card.answered = true;
    card.chosenIdx = idx;
    const elapsed = Date.now() - card.startTime;
    Engine.recordAnswer(card.q, idx === card.correctIdx, elapsed, SESSION.requeueQueue, SESSION);
    renderHomeStats();
    renderPracticeStatus();
    renderPracticeCard();
  }

  function renderPracticeCard() {
    const ws = document.getElementById("workspace");
    const card = SESSION.currentCard;
    if (!card) {
      const msg =
        SESSION.mode === "weak"
          ? "Tuyệt vời! Bạn không có câu sai hoặc câu dưới ngưỡng thành thạo 70% trong phạm vi này."
          : "Không có câu hỏi phù hợp với bộ lọc hiện tại.";
      ws.innerHTML = `
        <div class="card" style="text-align:center;padding:34px 20px;">
          <p style="font-size:1.05rem;font-weight:650;margin:0 0 14px;">${msg}</p>
          <button class="btn-primary" id="btnBackSmart">Chuyển sang Ôn thông minh</button>
        </div>`;
      document.getElementById("btnBackSmart").onclick = () => {
        SESSION.mode = "smart";
        SESSION.levelFilter = "auto";
        renderPracticeStatus();
        loadNextCard();
      };
      return;
    }

    const { q, shuffledOpts, correctIdx, reason, answered, chosenIdx } = card;
    const ch = getChapterById(q.chapter);
    const lm = LEVEL_META[q.level];
    const keys = ["A", "B", "C", "D"];

    const optsHtml = shuffledOpts
      .map((opt, idx) => {
        let cls = "opt-btn";
        if (answered) {
          if (idx === correctIdx) cls += " correct";
          else if (idx === chosenIdx) cls += " wrong";
        }
        return `
          <button class="${cls}" data-idx="${idx}" ${answered ? "disabled" : ""}>
            <span class="opt-key">${keys[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
      })
      .join("");

    let explainClass = "is-hidden";
    let explainInner = "";
    if (answered) {
      const isRight = chosenIdx === correctIdx;
      explainClass = isRight ? "is-right" : "is-wrong";
      explainInner = `
        <div class="explain-head">
          <span>${isRight ? "Chính xác!" : `Sai — Đáp án đúng: ${keys[correctIdx]}`}</span>
          <span style="font-size:0.75rem;opacity:0.85;">Thuộc ${getRecord(q.id).mastery}%</span>
        </div>
        <div class="explain-body">${escapeHtml(q.explain)}</div>`;
    }

    ws.innerHTML = `
      <div class="card quiz-main-card">
        <div class="q-meta">
          <div class="badges">
            <span class="badge b-ch">${escapeHtml(ch.code)}</span>
            <span class="badge ${lm.cls}">Mức ${q.level}: ${lm.name}</span>
          </div>
          <span class="b-reason">${escapeHtml(reason)}</span>
        </div>
        <div class="q-topic">${escapeHtml(q.topic)}</div>
        <p class="q-text">${escapeHtml(q.q)}</p>
        <div class="options">${optsHtml}</div>
      </div>
      <div class="quiz-explain-zone ${explainClass}" aria-live="polite">${explainInner}</div>
      <div class="quiz-action-bar">
        <span class="hint-keys">${answered ? "Phím Enter / Space: câu tiếp" : "Phím 1–4: chọn đáp án"}</span>
        ${answered ? `<button class="btn-primary" id="btnNext">Câu tiếp theo →</button>` : ""}
      </div>`;

    ws.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => chooseOption(Number(btn.dataset.idx)));
    });
    const btnNext = document.getElementById("btnNext");
    if (btnNext) btnNext.onclick = () => loadNextCard();
  }

  function renderExamView() {
    const ws = document.getElementById("workspace");
    const ex = SESSION.exam;
    if (!ex) {
      startExam();
      return;
    }

    const keys = ["A", "B", "C", "D"];
    if (ex.submitted) {
      const total = ex.items.length;
      const rightCount = ex.items.filter(it => it.chosenIdx === it.correctIdx).length;
      const score10 = ((rightCount / total) * 10).toFixed(2);
      const reviewHtml = ex.items
        .map((it, i) => {
          const ok = it.chosenIdx === it.correctIdx;
          const lm = LEVEL_META[it.q.level];
          const userAns = it.chosenIdx === -1 ? "Chưa chọn" : `${keys[it.chosenIdx]}. ${it.shuffledOpts[it.chosenIdx]}`;
          const rightAns = `${keys[it.correctIdx]}. ${it.shuffledOpts[it.correctIdx]}`;
          return `
            <div class="study-item" style="border-color:${ok ? "var(--success-border)" : "var(--danger-border)"}">
              <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                <b>Câu ${i + 1} (${escapeHtml(getChapterById(it.q.chapter).code)} • ${lm.name})</b>
                <span style="font-weight:700;color:${ok ? "var(--success)" : "var(--danger)"}">${ok ? "Đúng" : "Sai"}</span>
              </div>
              <div style="margin-bottom:8px;font-weight:600;">${escapeHtml(it.q.q)}</div>
              <div style="font-size:0.86rem;color:var(--muted);">Bạn chọn: <b>${escapeHtml(userAns)}</b></div>
              ${!ok ? `<div style="font-size:0.86rem;color:var(--success);margin-top:2px;">Đáp án đúng: <b>${escapeHtml(rightAns)}</b></div>` : ""}
              <div style="font-size:0.85rem;margin-top:6px;padding-top:6px;border-top:1px dashed var(--border);">${escapeHtml(it.q.explain)}</div>
            </div>`;
        })
        .join("");

      ws.innerHTML = `
        <div class="card">
          <div class="exam-header">
            <h2 style="margin:0;font-size:1.1rem;">Kết quả bài thi thử</h2>
            <button class="btn-primary" id="btnRetake">Làm đề mới</button>
          </div>
          <div class="summary-grid">
            <div class="stat-box"><div class="val" style="color:var(--primary)">${score10}/10</div><div class="lbl">Điểm quy đổi</div></div>
            <div class="stat-box"><div class="val" style="color:var(--success)">${rightCount}/${total}</div><div class="lbl">Số câu đúng</div></div>
            <div class="stat-box"><div class="val">${Math.round((rightCount / total) * 100)}%</div><div class="lbl">Tỷ lệ chính xác</div></div>
          </div>
          <div>${reviewHtml}</div>
        </div>`;
      document.getElementById("btnRetake").onclick = () => startExam();
      return;
    }

    const item = ex.items[ex.idx];
    const lm = LEVEL_META[item.q.level];
    const answeredCount = ex.items.filter(x => x.chosenIdx !== -1).length;
    const dotsHtml = ex.items
      .map((it, i) => {
        let cls = "q-dot";
        if (i === ex.idx) cls += " current";
        else if (it.chosenIdx !== -1) cls += " answered";
        return `<button class="${cls}" data-i="${i}">${i + 1}</button>`;
      })
      .join("");

    const optsHtml = item.shuffledOpts
      .map((opt, idx) => {
        const cls = "opt-btn" + (item.chosenIdx === idx ? " selected" : "");
        return `
          <button class="${cls}" data-idx="${idx}">
            <span class="opt-key">${keys[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
      })
      .join("");

    ws.innerHTML = `
      <div class="card">
        <div class="exam-header">
          <div><strong>Câu ${ex.idx + 1}/${ex.items.length}</strong> • Đã làm ${answeredCount}/${ex.items.length}</div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="timer" id="examTimer">${fmtTime(ex.secondsLeft)}</span>
            <button class="btn-primary" id="btnSubmitExam">Nộp bài</button>
          </div>
        </div>
        <div class="q-dots">${dotsHtml}</div>
        <div class="q-meta">
          <div class="badges">
            <span class="badge b-ch">${escapeHtml(getChapterById(item.q.chapter).code)}</span>
            <span class="badge ${lm.cls}">Mức ${item.q.level}: ${lm.name}</span>
          </div>
          <span class="q-topic" style="margin:0">${escapeHtml(item.q.topic)}</span>
        </div>
        <p class="q-text">${escapeHtml(item.q.q)}</p>
        <div class="options">${optsHtml}</div>
        <div class="card-footer">
          <span class="hint-keys" style="margin-right:auto;">Phím 1–4: chọn • ← / →: chuyển câu</span>
          <button class="btn-secondary" id="btnPrevEx" ${ex.idx === 0 ? "disabled" : ""}>← Câu trước</button>
          <button class="btn-secondary" id="btnNextEx" ${ex.idx === ex.items.length - 1 ? "disabled" : ""}>Câu sau →</button>
        </div>
      </div>`;

    ws.querySelectorAll(".q-dot").forEach(d => {
      d.onclick = () => {
        flushExamItemTime();
        ex.idx = Number(d.dataset.i);
        renderExamView();
      };
    });
    ws.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => {
        item.chosenIdx = Number(btn.dataset.idx);
        renderExamView();
      };
    });
    document.getElementById("btnPrevEx").onclick = () => {
      if (ex.idx > 0) {
        flushExamItemTime();
        ex.idx--;
        renderExamView();
      }
    };
    document.getElementById("btnNextEx").onclick = () => {
      if (ex.idx < ex.items.length - 1) {
        flushExamItemTime();
        ex.idx++;
        renderExamView();
      }
    };
    document.getElementById("btnSubmitExam").onclick = () => {
      if (answeredCount < ex.items.length && !confirm(`Bạn mới làm ${answeredCount}/${ex.items.length} câu. Xác nhận nộp bài?`)) {
        return;
      }
      submitExam();
    };
  }

  let _browseDebounceId = null;

  function updateBrowseResults() {
    const countEl = document.getElementById("browseCount");
    const listEl = document.getElementById("browseList");
    if (!countEl || !listEl) return;

    let list = Engine.getScopedQuestions(SESSION.chapter, SESSION.mode, SESSION.levelFilter);
    const kw = normalizeText(SESSION.browseSearch);
    if (kw) {
      list = list.filter(q => {
        const hay = normalizeText(`${q.q} ${q.topic} ${q.explain} ${q.options.join(" ")}`);
        return hay.includes(kw);
      });
    }

    const itemsHtml = list
      .map((q, i) => {
        const lm = LEVEL_META[q.level];
        const ch = getChapterById(q.chapter);
        return `
          <details class="study-item">
            <summary>
              <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;flex-wrap:wrap;">
                <span class="badge b-ch">${escapeHtml(ch.code)}</span>
                <span class="badge ${lm.cls}">Mức ${q.level}: ${lm.name}</span>
                <span style="font-size:0.77rem;color:var(--muted);">${escapeHtml(q.topic)}</span>
              </div>
              <div>${i + 1}. ${escapeHtml(q.q)}</div>
            </summary>
            <div class="study-ans">
              <div style="color:var(--success);font-weight:700;margin-bottom:4px;">Đáp án đúng: ${escapeHtml(q.options[q.answer])}</div>
              <div style="color:var(--text);">${escapeHtml(q.explain)}</div>
            </div>
          </details>`;
      })
      .join("");

    countEl.textContent = `Hiển thị ${list.length} câu hỏi (bấm vào từng câu để xem đáp án & giải thích)`;
    listEl.innerHTML = itemsHtml || "<p>Không tìm thấy câu hỏi phù hợp.</p>";
  }

  function renderBrowseView() {
    const ws = document.getElementById("workspace");
    // Build container once so input element & Vietnamese IME composition stay intact
    ws.innerHTML = `
      <div class="card">
        <input type="search" class="search-input" id="browseSearchInput" placeholder="Tìm nhanh theo từ khóa, có hoặc không dấu (VD: 5 trieu, 1 ty, khu phi thue quan...)" value="${escapeHtml(SESSION.browseSearch)}" autocomplete="off">
        <div id="browseCount" style="font-size:0.82rem;color:var(--muted);margin-bottom:10px;"></div>
        <div id="browseList"></div>
      </div>`;

    const inp = document.getElementById("browseSearchInput");
    let composing = false;
    const scheduleUpdate = () => {
      if (_browseDebounceId) clearTimeout(_browseDebounceId);
      _browseDebounceId = setTimeout(() => {
        updateBrowseResults();
      }, 120);
    };

    inp.addEventListener("compositionstart", () => {
      composing = true;
    });
    inp.addEventListener("compositionend", e => {
      composing = false;
      SESSION.browseSearch = e.target.value;
      scheduleUpdate();
    });
    inp.addEventListener("input", e => {
      SESSION.browseSearch = e.target.value;
      if (!composing) scheduleUpdate();
    });

    updateBrowseResults();
  }

  function renderWorkspace() {
    syncBrowseChapterBar();
    if (SESSION.mode === "exam") renderExamView();
    else if (SESSION.mode === "browse") renderBrowseView();
    else renderPracticeCard();
  }

  function renderStatsScreen() {
    const body = document.getElementById("statsBody");
    if (!body) return;
    const questions = TAX_APP.QUESTIONS;
    let rows = TAX_APP.CHAPTERS.map(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const mastered = sub.filter(q => getRecord(q.id).mastery >= 70).length;
      const avg = Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length);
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

    rows += `
      <div style="margin-top:12px;font-size:0.84rem;background:var(--surface-2);padding:10px 12px;border-radius:10px;">
        <b>Độ thành thạo theo cấp độ (Toàn bộ):</b>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:4px;">
          <span>Mức 1 (Cơ bản): <b>${lm[1]}%</b></span>
          <span>Mức 2 (Trung bình): <b>${lm[2]}%</b></span>
          <span>Mức 3 (Nâng cao): <b>${lm[3]}%</b></span>
          <span>Mức 4 (Khó): <b>${lm[4]}%</b></span>
        </div>
      </div>${weakHtml}`;

    body.innerHTML = rows;
  }

  function bindEvents() {
    // Home menu rows -> push sub-screens
    document.querySelectorAll("[data-open-mode]").forEach(btn => {
      btn.addEventListener("click", () => openMode(btn.dataset.openMode));
    });

    const btnOpenStats = document.getElementById("btnOpenStats");
    if (btnOpenStats) btnOpenStats.addEventListener("click", openStats);

    // All Back buttons pop the navigation stack
    document.querySelectorAll("[data-nav-back]").forEach(btn => {
      btn.addEventListener("click", () => popScreen(false));
    });

    // Browser / Android hardware / iOS swipe back support
    global.addEventListener("popstate", () => {
      if (_ignoreNextPop) {
        _ignoreNextPop = false;
        return;
      }
      if (SESSION.stack.length > 1) {
        popScreen(true);
      }
    });

    const levelSel = document.getElementById("levelFilter");
    if (levelSel) {
      levelSel.addEventListener("change", e => {
        SESSION.levelFilter = e.target.value;
      });
    }

    const btnStart = document.getElementById("btnStartPractice");
    if (btnStart) btnStart.addEventListener("click", startPractice);

    function toggleTheme() {
      STATE.theme = STATE.theme === "dark" ? "light" : "dark";
      syncThemeUI();
      saveState();
    }

    document.querySelectorAll(".js-theme-toggle").forEach(btn => {
      btn.addEventListener("click", toggleTheme);
    });

    const btnExport = document.getElementById("btnExportProgress");
    if (btnExport) {
      btnExport.addEventListener("click", () => {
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
        reader.onload = () => {
          try {
            TAX_APP.Storage.importProgress(String(reader.result || ""));
            syncThemeUI();
            SESSION.recentIds = [];
            SESSION.recentQuestions = [];
            SESSION.requeueQueue = [];
            SESSION.wrongStreak = 0;
            renderHomeStats();
            renderStatsScreen();
            alert("Đã nhập sao lưu tiến độ thành công!");
          } catch (err) {
            alert("Không thể nhập tệp sao lưu: " + (err.message || "dữ liệu không hợp lệ."));
          }
          importInput.value = "";
        };
        reader.readAsText(file);
      });
    }

    const btnReset = document.getElementById("btnResetProgress");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        if (!confirm("Xóa toàn bộ tiến độ ôn tập đã lưu trên trình duyệt?")) return;
        resetProgress();
        SESSION.recentIds = [];
        SESSION.recentQuestions = [];
        SESSION.requeueQueue = [];
        SESSION.wrongStreak = 0;
        renderHomeStats();
        renderStatsScreen();
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && SESSION.view !== "home") {
        popScreen(false);
        return;
      }
      if (SESSION.view !== "practice") return;
      if (SESSION.mode === "browse") return;

      if (SESSION.mode === "exam") {
        const ex = SESSION.exam;
        if (!ex || ex.submitted) return;
        const item = ex.items[ex.idx];
        if (!item) return;
        if (["1", "2", "3", "4"].includes(e.key)) {
          item.chosenIdx = Number(e.key) - 1;
          renderExamView();
        } else if (e.key === "ArrowLeft" && ex.idx > 0) {
          flushExamItemTime();
          ex.idx--;
          renderExamView();
        } else if (e.key === "ArrowRight" && ex.idx < ex.items.length - 1) {
          flushExamItemTime();
          ex.idx++;
          renderExamView();
        }
        return;
      }

      const card = SESSION.currentCard;
      if (!card) return;
      if (!card.answered && ["1", "2", "3", "4"].includes(e.key)) {
        chooseOption(Number(e.key) - 1);
      } else if (card.answered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        loadNextCard();
      }
    });
  }

  function init() {
    syncThemeUI();
    const totalEl = document.getElementById("subtitleTotal");
    if (totalEl) totalEl.textContent = `${TAX_APP.QUESTIONS.length} câu • ${TAX_APP.CHAPTERS.length} chương • Chuẩn luật mới nhất`;
    bindEvents();
    SESSION.stack = ["home"];
    safeReplaceHistory("home");
    showScreen("home", null);
  }

  TAX_APP.App = {
    SESSION,
    init,
    openMode,
    openStats,
    pushScreen,
    popScreen,
    startPractice,
    startExam,
    submitExam,
    loadNextCard
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
