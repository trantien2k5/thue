(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { getRecord } = TAX_APP.Storage;
  const { MODE_LABELS, escapeHtml, getChapterById, haptic } = TAX_APP.Utils;
  const { SESSION } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;
  const LEVEL_META = Engine.LEVEL_META;

  function renderPracticeStatus() {
    const box = document.getElementById("practiceStatus");
    if (!box) return;
    const modeName = MODE_LABELS[SESSION.mode] || "";
    const chSuffix = SESSION.chapter === 0 ? "" : ` · ${getChapterById(SESSION.chapter).code}`;
    box.innerHTML = `<strong>${escapeHtml(modeName)}</strong>${escapeHtml(chSuffix)}`;
  }

  function syncExplainNavBtn() {
    const btn = document.getElementById("btnToggleExplain");
    if (!btn) return;
    const card = SESSION.currentCard;
    const canShow =
      SESSION.view === "practice" &&
      SESSION.mode !== "exam" &&
      SESSION.mode !== "browse" &&
      Boolean(card && card.answered);
    btn.hidden = !canShow;
    if (canShow) {
      const open = Boolean(card.showExplain);
      btn.classList.toggle("is-active", open);
      btn.setAttribute("aria-pressed", String(open));
      btn.title = open ? "Ẩn giải thích" : "Xem giải thích";
    }
  }

  function toggleExplain() {
    const card = SESSION.currentCard;
    if (!card || !card.answered) return;
    card.showExplain = !card.showExplain;
    haptic(6);
    syncExplainNavBtn();
    renderPracticeCard();
    if (card.showExplain) {
      const expEl = document.querySelector(".quiz-explain-zone");
      if (expEl && typeof expEl.scrollIntoView === "function") {
        expEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function loadNextCard() {
    let picked = null;
    if (SESSION.mode === "smart") picked = Engine.pickNextSmartQuestion(SESSION);
    else if (SESSION.mode === "ladder") picked = Engine.pickNextLadderQuestion(SESSION);
    else if (SESSION.mode === "weak") picked = Engine.pickNextWeakQuestion(SESSION);

    if (!picked) {
      SESSION.currentCard = null;
      renderPracticeCard();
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
      answered: false,
      showExplain: false,
      chosenIdx: -1,
      startTime: Date.now()
    };
    renderPracticeCard();
  }

  function chooseOption(idx) {
    const card = SESSION.currentCard;
    if (!card || card.answered) return;
    card.answered = true;
    card.chosenIdx = idx;
    const isRight = idx === card.correctIdx;
    haptic(isRight ? 12 : [20, 40, 20]);
    const elapsed = Date.now() - card.startTime;
    Engine.recordAnswer(card.q, isRight, elapsed, SESSION.requeueQueue, SESSION);
    TAX_APP.HomeView.renderHomeStats();
    renderPracticeStatus();
    renderPracticeCard();
  }

  function renderPracticeCard() {
    const ws = document.getElementById("workspace");
    if (!ws) return;
    const card = SESSION.currentCard;
    syncExplainNavBtn();

    if (!card) {
      const msg =
        SESSION.mode === "weak"
          ? "Tuyệt vời! Bạn không còn câu sai hoặc câu dưới ngưỡng thành thạo 70% trong phạm vi này."
          : "Không có câu hỏi phù hợp với bộ lọc hiện tại.";
      ws.innerHTML = `
        <div class="card" style="text-align:center;padding:34px 20px;">
          <p style="font-size:1rem;font-weight:650;margin:0 0 14px;">${escapeHtml(msg)}</p>
          <button type="button" class="btn-primary" id="btnBackSmart">Chuyển sang Ôn thông minh</button>
        </div>`;
      const backBtn = document.getElementById("btnBackSmart");
      if (backBtn) {
        backBtn.onclick = () => {
          SESSION.mode = "smart";
          SESSION.levelFilter = "auto";
          renderPracticeStatus();
          loadNextCard();
        };
      }
      return;
    }

    const { q, shuffledOpts, correctIdx, answered, chosenIdx, showExplain } = card;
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
          <button type="button" class="${cls}" data-idx="${idx}" ${answered ? "disabled" : ""}>
            <span class="opt-key">${keys[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
      })
      .join("");

    let explainHtml = "";
    if (answered && showExplain) {
      const isRight = chosenIdx === correctIdx;
      explainHtml = `
        <div class="quiz-explain-zone ${isRight ? "is-right" : "is-wrong"}" aria-live="polite">
          <div class="explain-head">
            <span>${isRight ? "Chính xác!" : `Sai — Đáp án đúng: ${keys[correctIdx]}`}</span>
            <span style="font-size:0.75rem;opacity:0.85;">Thuộc ${getRecord(q.id).mastery}%</span>
          </div>
          <div class="explain-body">${escapeHtml(q.explain)}</div>
        </div>`;
    }

    const actionHtml = answered
      ? `<div class="quiz-action-bar">
           <span class="hint-keys">Enter / Space: tiếp • E: giải thích</span>
           <button type="button" class="btn-primary" id="btnNext">Câu tiếp theo →</button>
         </div>`
      : "";

    ws.innerHTML = `
      <div class="card quiz-main-card">
        <div class="q-meta">
          <div class="badges">
            <span class="badge b-ch">${escapeHtml(ch.code)}</span>
            <span class="badge ${lm.cls}">${lm.name}</span>
          </div>
        </div>
        <p class="q-text">${escapeHtml(q.q)}</p>
        <div class="options">${optsHtml}</div>
        ${actionHtml}
      </div>
      ${explainHtml}`;

    ws.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => chooseOption(Number(btn.dataset.idx)));
    });
    const btnNext = document.getElementById("btnNext");
    if (btnNext) btnNext.onclick = () => loadNextCard();
  }

  TAX_APP.PracticeView = {
    renderPracticeStatus,
    syncExplainNavBtn,
    toggleExplain,
    loadNextCard,
    chooseOption,
    renderPracticeCard
  };
})(window);
