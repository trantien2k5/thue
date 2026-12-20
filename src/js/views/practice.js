(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { STATE, getRecord, isBookmarked, toggleBookmark } = TAX_APP.Storage;
  const { MODE_LABELS, escapeHtml, getChapterById, playFeedbackSound, haptic } = TAX_APP.Utils;
  const { SESSION } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;
  const LEVEL_META = Engine.LEVEL_META;

  function renderPracticeStatus() {
    const box = document.getElementById("practiceStatus");
    if (!box) return;
    if (SESSION.mode === "smart" && Array.isArray(SESSION.retryIds) && SESSION.retryIds.length > 0) {
      box.innerHTML = `<strong>Ôn câu sai thi thử</strong> · còn ${SESSION.retryIds.length}`;
      return;
    }
    const modeName = MODE_LABELS[SESSION.mode] || "";
    const chSuffix = SESSION.chapter === 0 ? "" : ` · ${getChapterById(SESSION.chapter).code}`;
    box.innerHTML = `<strong>${escapeHtml(modeName)}</strong>${escapeHtml(chSuffix)}`;
  }

  function getActiveQuestionId() {
    if (SESSION.view !== "practice" || SESSION.mode === "browse") return null;
    if (SESSION.mode === "exam") {
      const ex = SESSION.exam;
      if (!ex || ex.submitted || !ex.items[ex.idx]) return null;
      return ex.items[ex.idx].q.id;
    }
    return SESSION.currentCard ? SESSION.currentCard.q.id : null;
  }

  function syncBookmarkNavBtn() {
    const btn = document.getElementById("btnToggleBookmark");
    if (!btn) return;
    const qId = getActiveQuestionId();
    btn.hidden = !qId;
    if (!qId) return;
    const starred = isBookmarked(qId);
    btn.classList.toggle("is-starred", starred);
    btn.setAttribute("aria-pressed", String(starred));
    btn.title = starred ? "Bỏ gắn sao" : "Gắn sao câu này";
  }

  function toggleCurrentBookmark() {
    const qId = getActiveQuestionId();
    if (!qId) return;
    const starred = toggleBookmark(qId);
    haptic(6);
    syncBookmarkNavBtn();
    TAX_APP.UI.toast(starred ? "Đã gắn sao câu hỏi." : "Đã bỏ gắn sao.");
  }

  function syncExplainNavBtn() {
    const btn = document.getElementById("btnToggleExplain");
    const footer = document.getElementById("practiceFooter");
    const card = SESSION.currentCard;
    const canShow =
      SESSION.view === "practice" &&
      SESSION.mode !== "exam" &&
      SESSION.mode !== "browse" &&
      Boolean(card && card.answered);
    if (footer) footer.hidden = !canShow;
    syncBookmarkNavBtn();
    if (!btn) return;
    btn.hidden = !canShow;
    if (canShow) {
      const open = Boolean(card.showExplain);
      btn.classList.toggle("is-active", open);
      btn.setAttribute("aria-pressed", String(open));
      btn.title = open ? "Ẩn giải thích" : "Xem giải thích";
    }
  }

  function buildFeedbackHtml(card) {
    if (!card || !card.answered || !card.feedback) return "";
    const fb = card.feedback;
    const isRight = card.chosenIdx === card.correctIdx;
    let cls = "is-wrong";
    let text = "";
    if (isRight) {
      cls = "is-right";
      const delta = fb.masteryDelta > 0 ? ` +${fb.masteryDelta}% ·` : "";
      const tag = fb.isGuess ? "Hên xui?" : fb.isSlow ? "Chậm chút" : "Chắc tay";
      text = `✓ ${tag} ·${delta} gặp lại sau ${fb.gapTurns} lượt`;
    } else if (fb.isSlip) {
      cls = "is-slip";
      text = `⚠ Có vẻ bấm vội · hỏi lại sau ${fb.gapTurns} lượt`;
    } else {
      const leech = fb.lapses >= 2 ? `Hay quên (${fb.lapses}×)` : "Đã lưu củng cố";
      text = `✕ ${leech} · hỏi lại sau ${fb.gapTurns} lượt`;
    }
    return `<div class="smart-feedback-chip ${cls}" role="status">${escapeHtml(text)}</div>`;
  }

  function buildExplainHtml(card) {
    if (!card || !card.answered || !card.showExplain) return "";
    const keys = ["A", "B", "C", "D"];
    const isRight = card.chosenIdx === card.correctIdx;
    return `
      <div class="quiz-explain-zone ${isRight ? "is-right" : "is-wrong"}" aria-live="polite">
        <div class="explain-head">
          <span>${isRight ? "Chính xác!" : `Sai — Đáp án đúng: ${keys[card.correctIdx]}`}</span>
          <span class="explain-pill">Thuộc ${getRecord(card.q.id).mastery}%</span>
        </div>
        <div class="explain-body">${escapeHtml(card.q.explain)}</div>
      </div>`;
  }

  function toggleExplain() {
    const card = SESSION.currentCard;
    if (!card || !card.answered) return;
    card.showExplain = !card.showExplain;
    haptic(6);
    syncExplainNavBtn();

    const ws = document.getElementById("workspace");
    const hasLiveCard = ws && typeof ws.querySelector === "function" && Boolean(ws.querySelector(".quiz-main-card"));
    if (hasLiveCard) {
      const existing = ws.querySelector(".quiz-explain-zone");
      if (card.showExplain) {
        if (!existing && typeof ws.insertAdjacentHTML === "function") {
          ws.insertAdjacentHTML("beforeend", buildExplainHtml(card));
        }
        const expEl = ws.querySelector(".quiz-explain-zone");
        if (expEl && typeof expEl.scrollIntoView === "function") {
          expEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      } else if (existing && typeof existing.remove === "function") {
        existing.remove();
      }
      return;
    }

    renderPracticeCard(false);
  }

  function loadNextCard() {
    let picked = null;
    if (SESSION.mode === "smart" && Array.isArray(SESSION.retryIds) && SESSION.retryIds.length > 0) {
      const nextId = SESSION.retryIds.shift();
      const q = TAX_APP.QUESTIONS.find(x => x.id === nextId);
      if (q) picked = { q };
      if (!SESSION.retryIds.length && q) {
        TAX_APP.UI.toast("Đây là câu cuối trong nhóm ôn sai thi thử.");
      }
    }
    if (!picked) {
      if (SESSION.mode === "smart") picked = Engine.pickNextSmartQuestion(SESSION);
      else if (SESSION.mode === "ladder") picked = Engine.pickNextLadderQuestion(SESSION);
      else if (SESSION.mode === "weak") picked = Engine.pickNextWeakQuestion(SESSION);
    }

    if (!picked) {
      SESSION.currentCard = null;
      renderPracticeCard(false);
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
      feedback: null,
      startTime: Date.now()
    };
    renderPracticeStatus();
    renderPracticeCard(true);
  }

  function chooseOption(idx) {
    const card = SESSION.currentCard;
    if (!card || card.answered) return;
    card.answered = true;
    card.chosenIdx = idx;
    const isRight = idx === card.correctIdx;
    haptic(isRight ? 12 : [20, 40, 20]);
    playFeedbackSound(isRight ? "right" : "wrong");
    const elapsed = Date.now() - card.startTime;
    card.feedback = Engine.recordAnswer(card.q, isRight, elapsed, SESSION.requeueQueue, SESSION);

    if (card.feedback && card.feedback.dailyInfo && card.feedback.dailyInfo.reachedGoalNow) {
      TAX_APP.UI.toast(`Hoàn thành mục tiêu ${card.feedback.dailyInfo.goal} câu hôm nay!`);
    }

    // Optional auto-open explanation on wrong answers
    const autoExplainWrong = Boolean(STATE.prefs && STATE.prefs.autoExplainWrong);
    if (!isRight && autoExplainWrong) {
      card.showExplain = true;
    }

    TAX_APP.HomeView.renderHomeStats();
    renderPracticeStatus();
    syncExplainNavBtn();

    const ws = document.getElementById("workspace");
    const optBtns = ws && typeof ws.querySelectorAll === "function" ? ws.querySelectorAll(".opt-btn") : [];
    if (optBtns && optBtns.length === card.shuffledOpts.length) {
      optBtns.forEach((btn, i) => {
        btn.disabled = true;
        if (i === card.correctIdx) btn.classList.add("correct");
        else if (i === idx) btn.classList.add("wrong");
      });
      const qCard = typeof ws.querySelector === "function" ? ws.querySelector(".quiz-main-card") : null;
      if (qCard && typeof qCard.insertAdjacentHTML === "function") {
        qCard.insertAdjacentHTML("beforeend", buildFeedbackHtml(card));
      }
      if (card.showExplain && typeof ws.insertAdjacentHTML === "function") {
        ws.insertAdjacentHTML("beforeend", buildExplainHtml(card));
      }
      return;
    }

    renderPracticeCard(false);
  }

  function renderPracticeCard(isNew) {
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
        <div class="card empty-state-card">
          <p class="empty-state-msg">${escapeHtml(msg)}</p>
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

    const { q, shuffledOpts, correctIdx, answered, chosenIdx } = card;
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

    const explainHtml = buildExplainHtml(card);
    const feedbackHtml = buildFeedbackHtml(card);

    ws.innerHTML = `
      <div class="quiz-main-card${isNew ? " is-entering" : ""}">
        <div class="q-meta">
          <div class="badges">
            <span class="badge b-ch">${escapeHtml(ch.code)}</span>
            <span class="badge ${lm.cls}">${lm.name}</span>
          </div>
        </div>
        <p class="q-text">${escapeHtml(q.q)}</p>
        <div class="options">${optsHtml}</div>
        ${feedbackHtml}
      </div>
      ${explainHtml}`;

    ws.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => chooseOption(Number(btn.dataset.idx)));
    });
  }

  TAX_APP.PracticeView = {
    renderPracticeStatus,
    syncBookmarkNavBtn,
    toggleCurrentBookmark,
    syncExplainNavBtn,
    toggleExplain,
    loadNextCard,
    chooseOption,
    renderPracticeCard
  };
})(window);
