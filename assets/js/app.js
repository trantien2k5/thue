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
    exam: "Thi thử",
    browse: "Tra cứu"
  };

  const CTA_LABELS = {
    smart: "Luyện tập ngay →",
    ladder: "Luyện tập ngay →",
    weak: "Luyện tập ngay →",
    exam: "Bắt đầu thi thử →",
    browse: "Mở sổ tay tra cứu →"
  };

  const SESSION = {
    view: "home", // "home" | "practice"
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function syncLayoutLock() {
    const appEl = document.querySelector ? document.querySelector(".app") : null;
    if (!appEl || !appEl.classList) return;
    const isQuiz =
      SESSION.view === "practice" &&
      SESSION.mode !== "exam" &&
      SESSION.mode !== "browse" &&
      Boolean(SESSION.currentCard);
    appEl.classList.toggle("is-quiz-locked", isQuiz);
  }

  function setView(viewName) {
    SESSION.view = viewName;
    const topEl = document.getElementById("mainTopbar");
    const homeEl = document.getElementById("homeView");
    const pracEl = document.getElementById("practiceView");
    if (topEl) topEl.hidden = viewName !== "home";
    if (homeEl) homeEl.hidden = viewName !== "home";
    if (pracEl) pracEl.hidden = viewName !== "practice";
    syncLayoutLock();
    renderPracticeStatus();
  }

  function startPractice() {
    setView("practice");
    if (SESSION.mode === "exam") startExam();
    else if (SESSION.mode === "browse") renderWorkspace();
    else loadNextCard();
  }

  function backToHome() {
    if (SESSION.mode === "exam" && SESSION.exam && !SESSION.exam.submitted) {
      if (!confirm("Bài thi thử đang chạy. Bạn muốn thoát về màn hình chính?")) return;
      if (SESSION.exam.timerId) clearInterval(SESSION.exam.timerId);
      SESSION.exam = null;
    }
    setView("home");
    renderChapterBar();
    renderHeaderStats();
    renderFocusInfo();
  }

  function renderPracticeStatus() {
    const box = document.getElementById("practiceStatus");
    if (!box) return;
    const chObj = TAX_APP.CHAPTERS.find(c => c.id === SESSION.chapter);
    const chName = chObj ? chObj.code : "Tất cả";
    const acc = STATE.totalAnswered ? Math.round((STATE.totalCorrect / STATE.totalAnswered) * 100) : 0;
    box.innerHTML = `<strong>${chName}</strong> • ${MODE_LABELS[SESSION.mode]} • ${acc}%`;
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
    const items = Engine.buildExamItems(SESSION.chapter, 20);
    if (SESSION.exam && SESSION.exam.timerId) clearInterval(SESSION.exam.timerId);

    SESSION.exam = {
      items,
      idx: 0,
      submitted: false,
      secondsLeft: items.length * 60,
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

  function submitExam() {
    if (!SESSION.exam || SESSION.exam.submitted) return;
    SESSION.exam.submitted = true;
    if (SESSION.exam.timerId) clearInterval(SESSION.exam.timerId);

    SESSION.exam.items.forEach(item => {
      if (item.chosenIdx !== -1) {
        Engine.recordAnswer(item.q, item.chosenIdx === item.correctIdx, 25000, null, null);
      }
    });

    renderHeaderStats();
    renderChapterBar();
    renderPracticeStatus();
    renderWorkspace();
  }

  function renderHeaderStats() {
    const questions = TAX_APP.QUESTIONS;
    const chapters = TAX_APP.CHAPTERS;
    const scope = SESSION.chapter === 0 ? questions : questions.filter(q => q.chapter === SESSION.chapter);
    const mastered = scope.filter(q => getRecord(q.id).mastery >= 70).length;
    const avgMastery = Math.round(scope.reduce((s, q) => s + getRecord(q.id).mastery, 0) / scope.length);
    const turn = STATE.turnCount || 0;
    const due = scope.filter(q => {
      const r = getRecord(q.id);
      return r.attempts > 0 && (r.lastResult === false || r.mastery < 50 || (r.dueTurn > 0 && turn >= r.dueTurn));
    }).length;
    const acc = STATE.totalAnswered ? Math.round((STATE.totalCorrect / STATE.totalAnswered) * 100) : 0;

    const chObj = chapters.find(c => c.id === SESSION.chapter);
    const pctEl = document.getElementById("stMasteryPct");
    if (pctEl) pctEl.textContent = `${avgMastery}%`;
    document.getElementById("progTitle").textContent = chObj
      ? `Tiến độ ${chObj.code}`
      : "Tiến độ toàn bộ";
    document.getElementById("progAdaptive").textContent =
      "Tầng thích ứng: " + Engine.getAdaptiveTargetLevel(SESSION.chapter).label;
    document.getElementById("progBar").style.width = `${avgMastery}%`;
    document.getElementById("stMasteredWrap").innerHTML = `<b id="stMastered">${mastered}</b>/${scope.length}`;
    document.getElementById("stAcc").textContent = `${acc}%`;
    document.getElementById("stDue").textContent = `${due}`;
    renderPracticeStatus();
  }

  function renderChapterBar() {
    const bar = document.getElementById("chapterBar");
    const questions = TAX_APP.QUESTIONS;
    const chapters = TAX_APP.CHAPTERS;
    const allAvg = Math.round(questions.reduce((s, q) => s + getRecord(q.id).mastery, 0) / questions.length);

    let html = `<button class="ch-pill ${SESSION.chapter === 0 ? "active" : ""}" data-ch="0">Tất cả (6 chương) <span class="mini-pct">${allAvg}%</span></button>`;
    chapters.forEach(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const avg = Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length);
      html += `<button class="ch-pill ${SESSION.chapter === c.id ? "active" : ""}" data-ch="${c.id}">${c.code} <span class="mini-pct">${avg}%</span></button>`;
    });

    bar.innerHTML = html;
    bar.querySelectorAll(".ch-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        SESSION.chapter = Number(btn.dataset.ch);
        SESSION.ladderIndex = 0;
        renderChapterBar();
        renderHeaderStats();
        renderFocusInfo();
      });
    });
  }

  function renderFocusInfo() {
    const box = document.getElementById("focusInfo");
    const chObj = TAX_APP.CHAPTERS.find(c => c.id === SESSION.chapter);
    if (chObj) {
      const cnt = TAX_APP.QUESTIONS.filter(q => q.chapter === chObj.id).length;
      box.innerHTML = `<span><strong>${chObj.code}: ${chObj.title}</strong> (${cnt} câu)</span><span>${chObj.law}</span>`;
    } else {
      box.innerHTML = `<span><strong>Toàn bộ chương trình (6 chương)</strong> — Từ Cơ bản đến Vận dụng cao</span><span>Luật 2025–2026</span>`;
    }
  }

  function chooseOption(idx) {
    const card = SESSION.currentCard;
    if (!card || card.answered) return;
    card.answered = true;
    card.chosenIdx = idx;
    const elapsed = Date.now() - card.startTime;
    Engine.recordAnswer(card.q, idx === card.correctIdx, elapsed, SESSION.requeueQueue, SESSION);
    renderHeaderStats();
    renderChapterBar();
    renderPracticeCard();
  }

  function renderPracticeCard() {
    const ws = document.getElementById("workspace");
    const card = SESSION.currentCard;
    syncLayoutLock();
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
        selectMode("smart");
        startPractice();
      };
      return;
    }

    const { q, shuffledOpts, correctIdx, reason, answered, chosenIdx } = card;
    const ch = TAX_APP.CHAPTERS.find(c => c.id === q.chapter);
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
            <span class="badge b-ch">${ch.code}</span>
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
                <b>Câu ${i + 1} (${TAX_APP.CHAPTERS[it.q.chapter - 1].code} • ${lm.name})</b>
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
            <span class="badge b-ch">${TAX_APP.CHAPTERS[item.q.chapter - 1].code}</span>
            <span class="badge ${lm.cls}">Mức ${item.q.level}: ${lm.name}</span>
          </div>
          <span class="q-topic" style="margin:0">${escapeHtml(item.q.topic)}</span>
        </div>
        <p class="q-text">${escapeHtml(item.q.q)}</p>
        <div class="options">${optsHtml}</div>
        <div class="card-footer">
          <button class="btn-secondary" id="btnPrevEx" ${ex.idx === 0 ? "disabled" : ""}>← Câu trước</button>
          <button class="btn-secondary" id="btnNextEx" ${ex.idx === ex.items.length - 1 ? "disabled" : ""}>Câu sau →</button>
        </div>
      </div>`;

    ws.querySelectorAll(".q-dot").forEach(d => {
      d.onclick = () => {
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
        ex.idx--;
        renderExamView();
      }
    };
    document.getElementById("btnNextEx").onclick = () => {
      if (ex.idx < ex.items.length - 1) {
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

  function renderBrowseView() {
    const ws = document.getElementById("workspace");
    let list = Engine.getScopedQuestions(SESSION.chapter, SESSION.mode, SESSION.levelFilter);
    const kw = SESSION.browseSearch.trim().toLowerCase();
    if (kw) {
      list = list.filter(
        q =>
          q.q.toLowerCase().includes(kw) ||
          q.topic.toLowerCase().includes(kw) ||
          q.explain.toLowerCase().includes(kw)
      );
    }

    const itemsHtml = list
      .map((q, i) => {
        const lm = LEVEL_META[q.level];
        const ch = TAX_APP.CHAPTERS[q.chapter - 1];
        return `
          <details class="study-item">
            <summary>
              <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;flex-wrap:wrap;">
                <span class="badge b-ch">${ch.code}</span>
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

    ws.innerHTML = `
      <div class="card">
        <input type="search" class="search-input" id="browseSearchInput" placeholder="Tìm nhanh theo từ khóa (VD: 5 triệu, 1 tỷ, khu phi thuế quan, 109/2025...)" value="${escapeHtml(SESSION.browseSearch)}">
        <div style="font-size:0.82rem;color:var(--muted);margin-bottom:10px;">Hiển thị ${list.length} câu hỏi (bấm vào từng câu để xem đáp án &amp; giải thích)</div>
        <div>${itemsHtml || "<p>Không tìm thấy câu hỏi phù hợp.</p>"}</div>
      </div>`;

    const inp = document.getElementById("browseSearchInput");
    inp.addEventListener("input", e => {
      SESSION.browseSearch = e.target.value;
      const pos = inp.selectionStart;
      renderBrowseView();
      const newInp = document.getElementById("browseSearchInput");
      newInp.focus();
      newInp.setSelectionRange(pos, pos);
    });
  }

  function renderWorkspace() {
    syncLayoutLock();
    if (SESSION.mode === "exam") renderExamView();
    else if (SESSION.mode === "browse") renderBrowseView();
    else renderPracticeCard();
  }

  function selectMode(newMode) {
    SESSION.mode = newMode;
    document.querySelectorAll(".mode-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.mode === newMode);
    });
    const levelWrap = document.getElementById("levelFilter").closest(".level-wrap");
    if (levelWrap) levelWrap.style.display = newMode === "exam" ? "none" : "flex";
    const ctaBtn = document.getElementById("btnStartPractice");
    if (ctaBtn) ctaBtn.textContent = CTA_LABELS[newMode] || "Luyện tập ngay →";
  }

  function openStatsModal() {
    const body = document.getElementById("modalBody");
    const questions = TAX_APP.QUESTIONS;
    let rows = TAX_APP.CHAPTERS.map(c => {
      const sub = questions.filter(q => q.chapter === c.id);
      const mastered = sub.filter(q => getRecord(q.id).mastery >= 70).length;
      const avg = Math.round(sub.reduce((s, q) => s + getRecord(q.id).mastery, 0) / sub.length);
      const th = TAX_APP.Storage.getTheta(c.id).toFixed(1);
      return `
        <div class="ch-breakdown-row">
          <div>
            <strong>${c.code}: ${c.title}</strong>
            <div style="font-size:0.76rem;color:var(--muted);">${c.law}</div>
          </div>
          <div style="text-align:right;white-space:nowrap;">
            <b>${avg}%</b> <span style="color:var(--muted);">(${mastered}/${sub.length} • θ=${th})</span>
          </div>
        </div>`;
    }).join("");

    const lm = Engine.getLevelMastery(SESSION.chapter);
    const weakTags = Object.entries(STATE.conceptWeakness || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    const weakHtml = weakTags.length
      ? `<div style="margin-top:10px;font-size:0.83rem;background:var(--danger-bg);padding:9px 12px;border-radius:10px;">
           <b style="color:var(--danger);">Cụm kiến thức cần chú ý:</b>
           <div style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap;">
             ${weakTags.map(([t]) => `<span class="badge b-ch">${escapeHtml(t)}</span>`).join("")}
           </div>
         </div>`
      : "";

    rows += `
      <div style="margin-top:12px;font-size:0.84rem;background:var(--surface-2);padding:10px 12px;border-radius:10px;">
        <b>Độ thành thạo theo cấp độ (${SESSION.chapter === 0 ? "Toàn bộ" : "Chương " + SESSION.chapter}):</b>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:4px;">
          <span>Mức 1 (Cơ bản): <b>${lm[1]}%</b></span>
          <span>Mức 2 (Trung bình): <b>${lm[2]}%</b></span>
          <span>Mức 3 (Nâng cao): <b>${lm[3]}%</b></span>
          <span>Mức 4 (Khó): <b>${lm[4]}%</b></span>
        </div>
      </div>${weakHtml}`;

    body.innerHTML = rows;
    document.getElementById("statsModal").classList.add("open");
  }

  function bindEvents() {
    document.querySelectorAll(".mode-tab").forEach(btn => {
      btn.addEventListener("click", () => selectMode(btn.dataset.mode));
    });

    document.getElementById("levelFilter").addEventListener("change", e => {
      SESSION.levelFilter = e.target.value;
    });

    document.getElementById("btnStartPractice").addEventListener("click", startPractice);
    document.getElementById("btnBackHome").addEventListener("click", backToHome);

    function toggleTheme() {
      STATE.theme = STATE.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", STATE.theme);
      saveState();
    }

    document.getElementById("btnTheme").addEventListener("click", toggleTheme);
    const btnThemePractice = document.getElementById("btnThemePractice");
    if (btnThemePractice) btnThemePractice.addEventListener("click", toggleTheme);

    document.getElementById("btnStats").addEventListener("click", openStatsModal);
    document.getElementById("closeModal").addEventListener("click", () => {
      document.getElementById("statsModal").classList.remove("open");
    });
    document.getElementById("statsModal").addEventListener("click", e => {
      if (e.target.id === "statsModal") e.target.classList.remove("open");
    });

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ tiến độ ôn tập đã lưu trên trình duyệt?")) return;
      resetProgress();
      SESSION.recentIds = [];
      SESSION.recentQuestions = [];
      SESSION.requeueQueue = [];
      SESSION.wrongStreak = 0;
      document.getElementById("statsModal").classList.remove("open");
      renderChapterBar();
      renderHeaderStats();
      if (SESSION.view === "practice") {
        if (SESSION.mode === "exam") startExam();
        else if (SESSION.mode === "browse") renderWorkspace();
        else loadNextCard();
      }
    });

    document.addEventListener("keydown", e => {
      if (SESSION.view !== "practice") return;
      if (document.getElementById("statsModal").classList.contains("open")) return;
      if (SESSION.mode === "browse" || SESSION.mode === "exam") return;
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
    document.documentElement.setAttribute("data-theme", STATE.theme);
    const totalEl = document.getElementById("subtitleTotal");
    if (totalEl) totalEl.textContent = `${TAX_APP.QUESTIONS.length} câu • 6 chương • Chuẩn luật mới nhất`;
    bindEvents();
    setView("home");
    renderChapterBar();
    renderHeaderStats();
    renderFocusInfo();
  }

  TAX_APP.App = {
    SESSION,
    init,
    selectMode,
    startPractice,
    backToHome,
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
