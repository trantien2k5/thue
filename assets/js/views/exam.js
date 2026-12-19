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

    renderExamView();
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
    renderExamView();
  }

  function renderExamView() {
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
            <button type="button" class="btn-primary" id="btnRetake">Làm đề mới</button>
          </div>
          <div class="summary-grid">
            <div class="stat-box"><div class="val" style="color:var(--primary)">${score10}/10</div><div class="lbl">Điểm quy đổi</div></div>
            <div class="stat-box"><div class="val" style="color:var(--success)">${rightCount}/${total}</div><div class="lbl">Số câu đúng</div></div>
            <div class="stat-box"><div class="val">${Math.round((rightCount / total) * 100)}%</div><div class="lbl">Tỷ lệ chính xác</div></div>
          </div>
          <div>${reviewHtml}</div>
        </div>`;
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

    ws.innerHTML = `
      <div class="card">
        <div class="exam-header">
          <div><strong>Câu ${ex.idx + 1}/${ex.items.length}</strong> • Đã làm ${answeredCount}/${ex.items.length}</div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="timer ${ex.secondsLeft <= 120 ? "is-low" : ""}" id="examTimer">${fmtTime(ex.secondsLeft)}</span>
            <button type="button" class="btn-primary" id="btnSubmitExam">Nộp bài</button>
          </div>
        </div>
        <div class="bar-track" style="margin-bottom:12px;"><div class="bar-fill" style="width:${progressPct}%"></div></div>
        <div class="q-dots">${dotsHtml}</div>
        <div class="q-meta">
          <div class="badges">
            <span class="badge b-ch">${escapeHtml(getChapterById(item.q.chapter).code)}</span>
            <span class="badge ${lm.cls}">${lm.name}</span>
          </div>
        </div>
        <p class="q-text">${escapeHtml(item.q.q)}</p>
        <div class="options">${optsHtml}</div>
        <div class="card-footer">
          <span class="hint-keys" style="margin-right:auto;">1–4: chọn • ← / →: chuyển câu</span>
          <button type="button" class="btn-secondary" id="btnPrevEx" ${ex.idx === 0 ? "disabled" : ""}>← Câu trước</button>
          <button type="button" class="btn-secondary" id="btnNextEx" ${ex.idx === ex.items.length - 1 ? "disabled" : ""}>Câu sau →</button>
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
        haptic(6);
        renderExamView();
      };
    });
    const prevBtn = document.getElementById("btnPrevEx");
    if (prevBtn) {
      prevBtn.onclick = () => {
        if (ex.idx > 0) {
          flushExamItemTime();
          ex.idx--;
          renderExamView();
        }
      };
    }
    const nextBtn = document.getElementById("btnNextEx");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (ex.idx < ex.items.length - 1) {
          flushExamItemTime();
          ex.idx++;
          renderExamView();
        }
      };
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
    renderExamView
  };
})(window);
