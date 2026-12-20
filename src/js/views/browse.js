(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { getRecord, isBookmarked, toggleBookmark } = TAX_APP.Storage;
  const { escapeHtml, normalizeText, highlightText, getChapterById, haptic } = TAX_APP.Utils;
  const { SESSION } = TAX_APP.Router;
  const Engine = TAX_APP.Engine;
  const LEVEL_META = Engine.LEVEL_META;

  let _browseDebounceId = null;

  const STAR_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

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
        haptic(5);
        syncBrowseChapterBar();
        TAX_APP.PracticeView.renderPracticeStatus();
        updateBrowseResults();
      });
    });
  }

  function applyBrowseSubFilter(list, filterKey) {
    if (filterKey === "star") return list.filter(q => isBookmarked(q.id));
    if (filterKey === "weak") {
      return list.filter(q => {
        const r = getRecord(q.id);
        return r.attempts > 0 && (r.lastResult === false || r.mastery < 70);
      });
    }
    if (["1", "2", "3", "4"].includes(filterKey)) {
      const lv = Number(filterKey);
      return list.filter(q => q.level === lv);
    }
    return list;
  }

  function updateBrowseResults() {
    const countEl = document.getElementById("browseCount");
    const listEl = document.getElementById("browseList");
    if (!countEl || !listEl) return;

    let list = Engine.getScopedQuestions(SESSION.chapter, SESSION.mode, SESSION.levelFilter);
    list = applyBrowseSubFilter(list, SESSION.browseFilter || "all");

    const rawKw = SESSION.browseSearch || "";
    const kw = normalizeText(rawKw);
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
        const starred = isBookmarked(q.id);
        return `
          <details class="study-item">
            <summary>
              <div class="study-meta-row">
                <span class="badge b-ch">${escapeHtml(ch.code)}</span>
                <span class="badge ${lm.cls}">${lm.name}</span>
                <span class="study-topic">${highlightText(q.topic, rawKw)}</span>
                <button type="button" class="study-star-btn${starred ? " is-starred" : ""}" data-star-id="${escapeHtml(q.id)}" aria-label="${starred ? "Bỏ gắn sao" : "Gắn sao câu này"}" aria-pressed="${starred}">${STAR_SVG}</button>
              </div>
              <div>${i + 1}. ${highlightText(q.q, rawKw)}</div>
            </summary>
            <div class="study-ans">
              <div class="study-ans-title">Đáp án đúng: ${highlightText(q.options[q.answer], rawKw)}</div>
              <div>${highlightText(q.explain, rawKw)}</div>
            </div>
          </details>`;
      })
      .join("");

    const clearBtn = document.querySelector(".search-clear-btn");
    if (clearBtn) clearBtn.hidden = !rawKw;

    countEl.textContent = `Hiển thị ${list.length} câu hỏi (bấm từng câu để xem đáp án & giải thích)`;
    if (itemsHtml) {
      listEl.innerHTML = itemsHtml;
      listEl.querySelectorAll("[data-star-id]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.preventDefault();
          e.stopPropagation();
          const qId = btn.dataset.starId;
          const next = toggleBookmark(qId);
          btn.classList.toggle("is-starred", next);
          btn.setAttribute("aria-pressed", String(next));
          haptic(6);
          TAX_APP.UI.toast(next ? "Đã gắn sao câu hỏi." : "Đã bỏ gắn sao.");
          if (SESSION.browseFilter === "star" && !next) updateBrowseResults();
        });
      });
    } else {
      const emptyMsg = rawKw
        ? `Không tìm thấy câu hỏi phù hợp với "${escapeHtml(rawKw)}".`
        : SESSION.browseFilter === "star"
          ? "Chưa có câu hỏi nào được gắn sao."
          : SESSION.browseFilter === "weak"
            ? "Chưa có câu nào sai hoặc dưới 70% trong phạm vi này."
            : "Không có câu hỏi phù hợp bộ lọc hiện tại.";
      listEl.innerHTML = `
        <div class="card empty-state-card">
          <p class="empty-state-msg">${emptyMsg}</p>
          <button type="button" class="btn-secondary" id="btnClearBrowseSearch">Đặt lại bộ lọc</button>
        </div>`;
      const clr = document.getElementById("btnClearBrowseSearch");
      if (clr) {
        clr.onclick = () => {
          SESSION.browseSearch = "";
          SESSION.browseFilter = "all";
          const inp = document.getElementById("browseSearchInput");
          if (inp) inp.value = "";
          const ws = document.getElementById("workspace");
          if (ws && typeof ws.querySelectorAll === "function") {
            ws.querySelectorAll("[data-bf]").forEach(c => c.classList.toggle("active", c.dataset.bf === "all"));
          }
          updateBrowseResults();
        };
      }
    }
  }

  function renderBrowseView() {
    const ws = document.getElementById("workspace");
    if (!ws) return;
    const bf = SESSION.browseFilter || "all";
    const filterChips = [
      ["all", "Tất cả"],
      ["star", "★ Đã lưu"],
      ["weak", "Hay sai"],
      ["1", "Mức 1"],
      ["2", "Mức 2"],
      ["3", "Mức 3"],
      ["4", "Mức 4"]
    ]
      .map(([k, lbl]) => `<button type="button" class="ch-pill ${bf === k ? "active" : ""}" data-bf="${k}">${lbl}</button>`)
      .join("");

    ws.innerHTML = `
      <div class="browse-search-sticky">
        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" class="search-input" id="browseSearchInput" placeholder="Tìm nhanh có hoặc không dấu (VD: 5 trieu, 1 ty...)" value="${escapeHtml(SESSION.browseSearch)}" autocomplete="off">
          <button type="button" class="search-clear-btn" aria-label="Xóa từ khóa tìm kiếm" ${SESSION.browseSearch ? "" : "hidden"}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div class="browse-filter-strip" role="group" aria-label="Lọc câu hỏi">${filterChips}</div>
        <div class="browse-count" id="browseCount"></div>
      </div>
      <div id="browseList"></div>`;

    const inp = document.getElementById("browseSearchInput");
    const clearBtn = typeof ws.querySelector === "function" ? ws.querySelector(".search-clear-btn") : null;
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        SESSION.browseSearch = "";
        if (inp) {
          inp.value = "";
          inp.focus();
        }
        updateBrowseResults();
      });
    }

    if (typeof ws.querySelectorAll === "function") {
      ws.querySelectorAll("[data-bf]").forEach(btn => {
        btn.addEventListener("click", () => {
          SESSION.browseFilter = btn.dataset.bf;
          haptic(5);
          ws.querySelectorAll("[data-bf]").forEach(c => c.classList.toggle("active", c === btn));
          updateBrowseResults();
        });
      });
    }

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
