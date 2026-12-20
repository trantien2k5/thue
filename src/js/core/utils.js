(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;

  const MODE_LABELS = {
    smart: "Ôn thông minh",
    ladder: "Dễ → Khó",
    weak: "Câu hay sai",
    exam: "Thi thử 20 câu",
    browse: "Sổ tay tra cứu"
  };

  const LEVEL_SHORT = {
    auto: "Tự động",
    "0": "Mọi mức",
    "1": "Mức 1",
    "2": "Mức 2",
    "3": "Mức 3",
    "4": "Mức 4"
  };

  const ICON_SUN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const ICON_MOON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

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

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function getTodayKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getTodayKey(d);
  }

  function formatRelativeDay(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const key = getTodayKey(d);
    if (key === getTodayKey()) return "Hôm nay";
    if (key === getYesterdayKey()) return "Hôm qua";
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
  }

  function highlightText(text, rawQuery) {
    const str = String(text || "");
    const kw = normalizeText(rawQuery);
    if (!kw) return escapeHtml(str);

    // Map each normalized character back to original string index range
    let norm = "";
    const mapStart = [];
    const mapEnd = [];
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      const n = ch
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
      if (!n) continue;
      for (let j = 0; j < n.length; j++) {
        norm += n[j];
        mapStart.push(i);
        mapEnd.push(i + 1);
      }
    }

    const ranges = [];
    let pos = 0;
    while (pos < norm.length) {
      const hit = norm.indexOf(kw, pos);
      if (hit === -1) break;
      const start = mapStart[hit];
      const end = mapEnd[hit + kw.length - 1];
      if (!ranges.length || start >= ranges[ranges.length - 1][1]) {
        ranges.push([start, end]);
      }
      pos = hit + kw.length;
    }

    if (!ranges.length) return escapeHtml(str);
    let out = "";
    let cursor = 0;
    for (const [s, e] of ranges) {
      if (s > cursor) out += escapeHtml(str.slice(cursor, s));
      out += `<mark class="kw-mark">${escapeHtml(str.slice(s, e))}</mark>`;
      cursor = e;
    }
    if (cursor < str.length) out += escapeHtml(str.slice(cursor));
    return out;
  }

  let _audioCtx = null;
  function playFeedbackSound(kind) {
    try {
      const { STATE } = TAX_APP.Storage;
      if (STATE && STATE.prefs && STATE.prefs.sound === false) return;
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!_audioCtx) _audioCtx = new AC();
      if (_audioCtx.state === "suspended" && typeof _audioCtx.resume === "function") {
        _audioCtx.resume();
      }
      const now = _audioCtx.currentTime;
      if (kind === "right") {
        [587.33, 880].forEach((freq, i) => {
          const osc = _audioCtx.createOscillator();
          const gain = _audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.065);
          gain.gain.setValueAtTime(0.0001, now + i * 0.065);
          gain.gain.exponentialRampToValueAtTime(0.065, now + i * 0.065 + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.16);
          osc.connect(gain);
          gain.connect(_audioCtx.destination);
          osc.start(now + i * 0.065);
          osc.stop(now + i * 0.065 + 0.18);
        });
      } else if (kind === "wrong") {
        const osc = _audioCtx.createOscillator();
        const gain = _audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.14);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.07, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        osc.connect(gain);
        gain.connect(_audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      }
    } catch (err) {
      // Ignore Web Audio restrictions
    }
  }

  function haptic(pattern) {
    try {
      if (global.navigator && typeof global.navigator.vibrate === "function") {
        global.navigator.vibrate(pattern);
      }
    } catch (err) {
      // Ignore unsupported vibration APIs
    }
  }

  function syncThemeUI() {
    const { STATE } = TAX_APP.Storage;
    const isDark = STATE.theme === "dark";
    document.documentElement.setAttribute("data-theme", STATE.theme);
    const meta = document.getElementById("metaThemeColor");
    if (meta) meta.setAttribute("content", isDark ? "#070a12" : "#f2f2f7");
    const sb = document.getElementById("metaStatusBarStyle");
    if (sb) sb.setAttribute("content", isDark ? "black-translucent" : "default");
    const title = isDark ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối";
    document.querySelectorAll(".js-theme-toggle").forEach(btn => {
      btn.innerHTML = isDark ? ICON_SUN : ICON_MOON;
      btn.title = title;
      btn.setAttribute("aria-label", title);
    });
    const darkSw = document.getElementById("toggleDarkMode");
    if (darkSw) darkSw.setAttribute("aria-checked", String(isDark));
  }

  function toggleTheme() {
    const { STATE, saveState } = TAX_APP.Storage;
    STATE.theme = STATE.theme === "dark" ? "light" : "dark";
    syncThemeUI();
    saveState();
    haptic(8);
  }

  TAX_APP.Utils = {
    MODE_LABELS,
    LEVEL_SHORT,
    escapeHtml,
    normalizeText,
    highlightText,
    getChapterById,
    fmtTime,
    getTodayKey,
    getYesterdayKey,
    formatRelativeDay,
    shuffleArray,
    playFeedbackSound,
    haptic,
    syncThemeUI,
    toggleTheme
  };
})(window);
