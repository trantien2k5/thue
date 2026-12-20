(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { escapeHtml, getChapterById, fmtTime, haptic } = TAX_APP.Utils;
  const { SESSION } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;
  const LEVEL_META = Engine.LEVEL_META;

  function flushExamItemTime() {
    const ex = SESSION.exam;
    if (!ex || ex.submitted || !ex.items[ex.idx]) return;
    const now = Date.now();
    if (ex.itemEnteredAt) {
      ex.items[ex.idx].elapsedMs = (ex.items[ex.idx].elapsedMs || 0) + Math.max(0, now - ex.itemEnteredAt);
    }
    ex.itemEnteredAt = now;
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
      if (el) {
        el.textContent = fmtTime(SESSION.exam.secondsLeft);
        el.classList.toggle("is-low", SESSION.exam.secondsLeft <= 120);
      }
      if (SESSION.exam.secondsLeft <= 0) {
        submitExam();
        TAX_APP.UI.toast("Hết giờ — hệ thống đã tự nộp bài.");
      }
    }, 1000);

    renderExamView("enter");
  }

  function selectExamOption(idx) {
    const ex = SESSION.exam;
    if (!ex || ex.submitted) return;
    const item = ex.items[ex.idx];
    if (!item) return;
    item.chosenIdx = idx;
    haptic(6);

    const ws = document.getElementById("workspace");
    const optBtns = ws && typeof ws.querySelectorAll === "function" ? ws.querySelectorAll(".opt-btn") : [];
    if (optBtns && optBtns.length === item.shuffledOpts.length) {
      optBtns.forEach((btn, i) => btn.classList.toggle("selected", i === idx));
      const answeredCount = ex.items.filter(x => x.chosenIdx !== -1).length;
      const progressPct = Math.round((answeredCount / ex.items.length) * 100);
      const dots = ws.querySelectorAll(".q-dot");
      if (dots && dots[ex.idx]) dots[ex.idx].classList.add("answered");
      const metaLine = ws.querySelector(".exam-meta-line");
      if (metaLine) {
        metaLine.innerHTML = `<strong>Câu ${ex.idx + 1}/${ex.items.length}</strong> • Đã làm ${answeredCount}/${ex.items.length}`;
      }
      const barFill = ws.querySelector(".bar-fill");
      if (barFill && barFill.style) barFill.style.width = `${progressPct}%`;
      return;
    }

    renderExamView("");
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

    TAX_APP.HomeView.renderHomeStats();
    TAX_APP.PracticeView.renderPracticeStatus();
    renderExamView("enter");
  }

  function renderExamView(animDir) {
    const ws = document.getElementById("workspace");
    if (!ws) return;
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
            <div class="study-item ${ok ? "review-ok" : "review-bad"}">
              <div class="review-head">
                <b>Câu ${i + 1} (${escapeHtml(getChapterById(it.q.chapter).code)} • ${lm.name})</b>
                <span class="review-status">${ok ? "Đúng" : "Sai"}</span>
              </div>
              <div class="review-q">${escapeHtml(it.q.q)}</div>
              <div class="review-choice">Bạn chọn: <b>${escapeHtml(userAns)}</b></div>
              ${!ok ? `<div class="review-right">Đáp án đúng: <b>${escapeHtml(rightAns)}</b></div>` : ""}
              <div class="review-explain">${escapeHtml(it.q.explain)}</div>
            </div>`;
        })
        .join("");

      ws.innerHTML = `
        <div class="card exam-summary-card">
          <div class="exam-header">
            <h2 class="exam-summary-title">Kết quả bài thi thử</h2>
            <button type="button" class="btn-primary" id="btnRetake">Làm đề mới</button>
          </div>
          <div class="summary-grid">
            <div class="stat-box stat-box-score"><div class="val">${score10}/10</div><div class="lbl">Điểm quy đổi</div></div>
            <div class="stat-box stat-box-right"><div class="val">${rightCount}/${total}</div><div class="lbl">Số câu đúng</div></div>
            <div class="stat-box stat-box-acc"><div class="val">${Math.round((rightCount / total) * 100)}%</div><div class="lbl">Tỷ lệ chính xác</div></div>
          </div>
        </div>
        <div class="review-list">${reviewHtml}</div>`;
      const retakeBtn = document.getElementById("btnRetake");
      if (retakeBtn) {
        retakeBtn.onclick = async () => {
          const ok = await TAX_APP.UI.confirm({
            title: "Làm đề thi mới?",
            message: "Kết quả bài thi vừa xem sẽ được thay bằng một đề 20 câu mới.",
            confirmText: "Bắt đầu đề mới",
            cancelText: "Ở lại"
          });
          if (ok) startExam();
        };
      }
      return;
    }

    const item = ex.items[ex.idx];
    const lm = LEVEL_META[item.q.level];
    const answeredCount = ex.items.filter(x => x.chosenIdx !== -1).length;
    const progressPct = Math.round((answeredCount / ex.items.length) * 100);
    const dotsHtml = ex.items
      .map((it, i) => {
        let cls = "q-dot";
        if (i === ex.idx) cls += " current";
        else if (it.chosenIdx !== -1) cls += " answered";
        return `<button type="button" class="${cls}" data-i="${i}">${i + 1}</button>`;
      })
      .join("");

    const optsHtml = item.shuffledOpts
      .map((opt, idx) => {
        const cls = "opt-btn" + (item.chosenIdx === idx ? " selected" : "");
        return `
          <button type="button" class="${cls}" data-idx="${idx}">
            <span class="opt-key">${keys[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
      })
      .join("");

    const animCls =
      animDir === "next"
        ? " swipe-next"
        : animDir === "prev"
          ? " swipe-prev"
          : animDir === "enter"
            ? " is-entering"
            : "";

    ws.innerHTML = `
      <div class="card exam-top-card">
        <div class="exam-header">
          <div class="exam-meta-line"><strong>Câu ${ex.idx + 1}/${ex.items.length}</strong> • Đã làm ${answeredCount}/${ex.items.length}</div>
          <div class="exam-header-actions">
            <span class="timer ${ex.secondsLeft <= 120 ? "is-low" : ""}" id="examTimer">${fmtTime(ex.secondsLeft)}</span>
            <button type="button" class="btn-primary" id="btnSubmitExam">Nộp bài</button>
          </div>
        </div>
        <div class="bar-track exam-progress-bar"><div class="bar-fill" style="width:${progressPct}%"></div></div>
        <div class="q-dots">${dotsHtml}</div>
      </div>
      <div class="quiz-main-card${animCls}">
        <div class="q-meta">
          <div class="badges">
            <span class="badge b-ch">${escapeHtml(getChapterById(item.q.chapter).code)}</span>
            <span class="badge ${lm.cls}">${lm.name}</span>
          </div>
        </div>
        <p class="q-text">${escapeHtml(item.q.q)}</p>
        <div class="options">${optsHtml}</div>
        <div class="card-footer">
          <span class="hint-keys exam-hint-keys">1–4: chọn • ← / → hoặc vuốt: chuyển câu</span>
          <button type="button" class="btn-secondary" id="btnPrevEx" ${ex.idx === 0 ? "disabled" : ""}>← Câu trước</button>
          <button type="button" class="btn-secondary" id="btnNextEx" ${ex.idx === ex.items.length - 1 ? "disabled" : ""}>Câu sau →</button>
        </div>
      </div>`;

    ws.querySelectorAll(".q-dot").forEach(d => {
      d.onclick = () => {
        const target = Number(d.dataset.i);
        if (target === ex.idx) return;
        const dir = target > ex.idx ? "next" : "prev";
        flushExamItemTime();
        ex.idx = target;
        renderExamView(dir);
      };
    });
    ws.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => selectExamOption(Number(btn.dataset.idx));
    });
    const prevBtn = document.getElementById("btnPrevEx");
    if (prevBtn) {
      prevBtn.onclick = () => {
        if (ex.idx > 0) {
          flushExamItemTime();
          ex.idx--;
          renderExamView("prev");
        }
      };
    }
    const nextBtn = document.getElementById("btnNextEx");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (ex.idx < ex.items.length - 1) {
          flushExamItemTime();
          ex.idx++;
          renderExamView("next");
        }
      };
    }

    const qCard = typeof ws.querySelector === "function" ? ws.querySelector(".quiz-main-card") : null;
    if (qCard && typeof qCard.addEventListener === "function") {
      let sx = 0;
      let sy = 0;
      let active = false;
      qCard.addEventListener("touchstart", e => {
        const t = e.touches && e.touches[0];
        if (!t || t.clientX <= 28) {
          active = false;
          return;
        }
        sx = t.clientX;
        sy = t.clientY;
        active = true;
      }, { passive: true });
      qCard.addEventListener("touchend", e => {
        if (!active) return;
        active = false;
        const t = e.changedTouches && e.changedTouches[0];
        if (!t) return;
        const dx = t.clientX - sx;
        const dy = Math.abs(t.clientY - sy);
        if (Math.abs(dx) >= 64 && dy < 42) {
          if (dx < 0 && ex.idx < ex.items.length - 1) {
            flushExamItemTime();
            ex.idx++;
            haptic(5);
            renderExamView("next");
          } else if (dx > 0 && ex.idx > 0) {
            flushExamItemTime();
            ex.idx--;
            haptic(5);
            renderExamView("prev");
          }
        }
      }, { passive: true });
    }
    const submitBtn = document.getElementById("btnSubmitExam");
    if (submitBtn) {
      submitBtn.onclick = async () => {
        const remaining = ex.items.length - answeredCount;
        const ok = await TAX_APP.UI.confirm({
          title: "Nộp bài thi thử?",
          message:
            remaining > 0
              ? `Bạn còn ${remaining} câu chưa chọn đáp án (${answeredCount}/${ex.items.length} đã làm). Xác nhận nộp bài ngay?`
              : `Bạn đã trả lời đủ ${ex.items.length}/${ex.items.length} câu. Xác nhận nộp bài và chấm điểm?`,
          confirmText: "Nộp bài",
          cancelText: "Kiểm tra lại",
          danger: remaining > 0
        });
        if (ok) submitExam();
      };
    }
  }

  TAX_APP.ExamView = {
    flushExamItemTime,
    startExam,
    submitExam,
    selectExamOption,
    renderExamView
  };
})(window);
