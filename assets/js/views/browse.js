(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { escapeHtml, normalizeText, getChapterById } = TAX_APP.Utils;
  const { SESSION } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;
  const LEVEL_META = Engine.LEVEL_META;

  let _browseDebounceId = null;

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
        TAX_APP.PracticeView.renderPracticeStatus();
        updateBrowseResults();
      });
    });
  }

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
                <span class="badge ${lm.cls}">${lm.name}</span>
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

    countEl.textContent = `Hiển thị ${list.length} câu hỏi (bấm từng câu để xem đáp án & giải thích)`;
    if (itemsHtml) {
      listEl.innerHTML = itemsHtml;
    } else {
      listEl.innerHTML = `
        <div style="text-align:center;padding:24px 10px;color:var(--muted);">
          <p style="margin:0 0 10px;">Không tìm thấy câu hỏi phù hợp với "${escapeHtml(SESSION.browseSearch)}".</p>
          <button type="button" class="btn-secondary" id="btnClearBrowseSearch">Xóa từ khóa</button>
        </div>`;
      const clr = document.getElementById("btnClearBrowseSearch");
      if (clr) {
        clr.onclick = () => {
          SESSION.browseSearch = "";
          const inp = document.getElementById("browseSearchInput");
          if (inp) {
            inp.value = "";
            inp.focus();
          }
          updateBrowseResults();
        };
      }
    }
  }

  function renderBrowseView() {
    const ws = document.getElementById("workspace");
    if (!ws) return;
    ws.innerHTML = `
      <div class="card">
        <input type="search" class="search-input" id="browseSearchInput" placeholder="Tìm nhanh có hoặc không dấu (VD: 5 trieu, 1 ty, khu phi thue quan...)" value="${escapeHtml(SESSION.browseSearch)}" autocomplete="off">
        <div id="browseCount" style="font-size:0.82rem;color:var(--muted);margin-bottom:10px;"></div>
        <div id="browseList"></div>
      </div>`;

    const inp = document.getElementById("browseSearchInput");
    let composing = false;
    const scheduleUpdate = () => {
      if (_browseDebounceId) clearTimeout(_browseDebounceId);
      _browseDebounceId = setTimeout(updateBrowseResults, 120);
    };

    if (inp) {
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
    }

    updateBrowseResults();
  }

  TAX_APP.BrowseView = {
    syncBrowseChapterBar,
    updateBrowseResults,
    renderBrowseView
  };
})(window);
