(function (global) {
  "use strict";

  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  const STORAGE_KEY = "tax_vn_2026_smart_v1";
  const BACKUP_CORRUPT_KEY = "tax_vn_2026_smart_v1_corrupt";
  const IDB_NAME = "tax_vn_2026_idb_v1";
  const IDB_STORE = "kv";
  let _lastLoadError = null;
  let _lastSaveError = null;
  let _localQuotaFull = false;
  let _idbAvailable = null;
  let _idbPromise = null;
  let _saveWarnShown = false;

  function createDefaultState() {
    return {
      theme: "light",
      records: {},
      totalAnswered: 0,
      totalCorrect: 0,
      turnCount: 0,
      theta: {}, // chapterId (0 = overall) -> skill rating 1.0..4.2
      conceptWeakness: {}, // conceptTag -> weakness score >= 0
      rtRatioEma: 1.0, // personalized reading-speed factor relative to EXPECTED_MS
      bookmarks: {}, // questionId -> true
      streak: { count: 0, lastDate: "" },
      daily: { date: "", count: 0, goal: 20 },
      examHistory: [], // latest 5 exams: { at, chapter, right, total, score10 }
      examDraft: null, // active exam draft snapshot
      prefs: { autoExplainWrong: false, sound: true }
    };
  }

  function sanitizePrefs(p) {
    const src = p && typeof p === "object" ? p : {};
    return {
      autoExplainWrong: Boolean(src.autoExplainWrong),
      sound: src.sound !== false
    };
  }

  function sanitizeStreak(s) {
    const src = s && typeof s === "object" ? s : {};
    return {
      count: Math.max(0, Math.floor(Number(src.count) || 0)),
      lastDate: typeof src.lastDate === "string" ? src.lastDate : ""
    };
  }

  function sanitizeDaily(d) {
    const src = d && typeof d === "object" ? d : {};
    return {
      date: typeof src.date === "string" ? src.date : "",
      count: Math.max(0, Math.floor(Number(src.count) || 0)),
      goal: Math.max(5, Math.min(100, Math.floor(Number(src.goal) || 20)))
    };
  }

  function sanitizeExamHistory(arr) {
    if (!Array.isArray(arr)) return [];
    return arr
      .filter(x => x && typeof x === "object" && Number(x.total) > 0)
      .slice(0, 5)
      .map(x => ({
        at: Math.max(0, Number(x.at) || 0),
        chapter: Math.max(0, Math.floor(Number(x.chapter) || 0)),
        right: Math.max(0, Math.floor(Number(x.right) || 0)),
        total: Math.max(1, Math.floor(Number(x.total) || 20)),
        score10: typeof x.score10 === "string" ? x.score10 : "0.00"
      }));
  }

  function sanitizeBookmarks(bm) {
    const out = {};
    if (bm && typeof bm === "object") {
      for (const [k, v] of Object.entries(bm)) {
        if (v) out[k] = true;
      }
    }
    return out;
  }

  function openIDB() {
    if (_idbPromise) return _idbPromise;
    if (!global.indexedDB || typeof global.indexedDB.open !== "function") {
      _idbAvailable = false;
      _idbPromise = Promise.resolve(null);
      return _idbPromise;
    }
    _idbPromise = new Promise(resolve => {
      try {
        const req = global.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => {
          _idbAvailable = true;
          resolve(req.result);
        };
        req.onerror = () => {
          _idbAvailable = false;
          resolve(null);
        };
      } catch (err) {
        _idbAvailable = false;
        resolve(null);
      }
    });
    return _idbPromise;
  }

  function idbSetState(snapshot) {
    return openIDB().then(db => {
      if (!db) return false;
      return new Promise(resolve => {
        try {
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put(snapshot, STORAGE_KEY);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
          tx.onabort = () => resolve(false);
        } catch (err) {
          resolve(false);
        }
      });
    });
  }

  function idbGetState() {
    return openIDB().then(db => {
      if (!db) return null;
      return new Promise(resolve => {
        try {
          const tx = db.transaction(IDB_STORE, "readonly");
          const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (err) {
          resolve(null);
        }
      });
    });
  }

  function normalizeStateObject(parsed) {
    return {
      theme: parsed.theme === "dark" ? "dark" : "light",
      records: parsed.records && typeof parsed.records === "object" ? parsed.records : {},
      totalAnswered: Number(parsed.totalAnswered) || 0,
      totalCorrect: Number(parsed.totalCorrect) || 0,
      turnCount: Number(parsed.turnCount) || 0,
      theta: parsed.theta && typeof parsed.theta === "object" ? parsed.theta : {},
      conceptWeakness:
        parsed.conceptWeakness && typeof parsed.conceptWeakness === "object"
          ? parsed.conceptWeakness
          : {},
      rtRatioEma:
        typeof parsed.rtRatioEma === "number" && Number.isFinite(parsed.rtRatioEma)
          ? Math.max(0.45, Math.min(2.2, parsed.rtRatioEma))
          : 1.0,
      bookmarks: sanitizeBookmarks(parsed.bookmarks),
      streak: sanitizeStreak(parsed.streak),
      daily: sanitizeDaily(parsed.daily),
      examHistory: sanitizeExamHistory(parsed.examHistory),
      examDraft: parsed.examDraft && typeof parsed.examDraft === "object" ? parsed.examDraft : null,
      prefs: sanitizePrefs(parsed.prefs)
    };
  }

  function applyStateInPlace(next) {
    STATE.theme = next.theme;
    STATE.records = next.records;
    STATE.totalAnswered = next.totalAnswered;
    STATE.totalCorrect = next.totalCorrect;
    STATE.turnCount = next.turnCount;
    STATE.theta = next.theta;
    STATE.conceptWeakness = next.conceptWeakness;
    STATE.rtRatioEma = next.rtRatioEma;
    STATE.bookmarks = next.bookmarks;
    STATE.streak = next.streak;
    STATE.daily = next.daily;
    STATE.examHistory = next.examHistory;
    STATE.examDraft = next.examDraft;
    STATE.prefs = next.prefs;
  }

  function loadState() {
    try {
      if (!global.localStorage) {
        _lastLoadError = "localStorage không tồn tại trên trình duyệt này.";
        return createDefaultState();
      }
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        let parsed = null;
        try {
          parsed = JSON.parse(raw);
        } catch (parseErr) {
          _lastLoadError = `Dữ liệu lưu bị lỗi JSON: ${parseErr && parseErr.message ? parseErr.message : parseErr}`;
          try {
            global.localStorage.setItem(BACKUP_CORRUPT_KEY, raw);
          } catch (e) {}
          return createDefaultState();
        }
        if (parsed && typeof parsed === "object") {
          return normalizeStateObject(parsed);
        }
      }
    } catch (err) {
      _lastLoadError = err && err.message ? err.message : String(err);
    }
    return createDefaultState();
  }

  const STATE = loadState();

  function reportStorageIssue(kind, err, fatal) {
    const msg = err && err.message ? err.message : String(err || "Storage error");
    _lastSaveError = msg;
    if (TAX_APP.Diagnostics && typeof TAX_APP.Diagnostics.logEvent === "function") {
      TAX_APP.Diagnostics.logEvent("storage", `[${kind}] ${msg}`, "");
    }
    if (fatal && !_saveWarnShown && TAX_APP.UI && typeof TAX_APP.UI.toast === "function") {
      _saveWarnShown = true;
      TAX_APP.UI.toast("Không thể lưu tiến độ trên trình duyệt này (bộ nhớ đầy hoặc bị chặn).", "error");
    }
  }

  function isQuotaError(err) {
    if (!err) return false;
    const name = err.name || "";
    const msg = err.message || String(err);
    return name === "QuotaExceededError" || name === "NS_ERROR_DOM_QUOTA_REACHED" || /quota/i.test(msg);
  }

  function saveState() {
    let serialized = "";
    try {
      serialized = JSON.stringify(STATE);
    } catch (serErr) {
      reportStorageIssue("serialize", serErr, true);
      return false;
    }

    let localOk = false;
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, serialized);
        localOk = true;
        _localQuotaFull = false;
        _lastSaveError = null;
      }
    } catch (err) {
      if (isQuotaError(err)) _localQuotaFull = true;
      _lastSaveError = err && err.message ? err.message : String(err);
    }

    // Mirror asynchronously to IndexedDB (vastly larger quota, survives shared GitHub Pages localStorage quota)
    if (global.indexedDB) {
      let clone = null;
      try {
        clone = JSON.parse(serialized);
      } catch (e) {}
      if (clone) {
        idbSetState(clone).then(idbOk => {
          if (!localOk && !idbOk) {
            reportStorageIssue("save", _lastSaveError || "localStorage & IndexedDB failed", true);
          }
        });
      }
    } else if (!localOk) {
      reportStorageIssue("save", _lastSaveError || "localStorage unavailable", true);
    }

    return localOk || Boolean(global.indexedDB && _idbAvailable !== false);
  }

  /**
   * Restores state from IndexedDB when localStorage was cleared/blocked/full
   * or when IndexedDB holds newer progress (more answered questions / turns).
   */
  function hydrateFromIDB() {
    if (!global.indexedDB) return Promise.resolve({ hydrated: false, idbOk: false });
    return idbGetState().then(saved => {
      const idbOk = _idbAvailable === true;
      if (!saved || typeof saved !== "object") {
        // Seed IndexedDB with current localStorage state if any
        if (STATE.totalAnswered > 0 || STATE.examDraft || Object.keys(STATE.bookmarks || {}).length > 0) {
          saveState();
        }
        return { hydrated: false, idbOk };
      }
      const next = normalizeStateObject(saved);
      const idbScore = (next.turnCount || 0) * 10 + (next.totalAnswered || 0) * 10 + (next.examDraft ? 5 : 0) + Object.keys(next.bookmarks || {}).length;
      const curScore = (STATE.turnCount || 0) * 10 + (STATE.totalAnswered || 0) * 10 + (STATE.examDraft ? 5 : 0) + Object.keys(STATE.bookmarks || {}).length;
      const idbNewer =
        idbScore > curScore ||
        (curScore === 0 && (next.theme !== STATE.theme || next.daily.goal !== STATE.daily.goal || next.prefs.autoExplainWrong !== STATE.prefs.autoExplainWrong || next.prefs.sound !== STATE.prefs.sound));

      if (idbNewer) {
        applyStateInPlace(next);
        // Try syncing back to localStorage opportunistically (no error if full)
        try {
          if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
        } catch (e) {}
        return { hydrated: true, idbOk };
      }
      return { hydrated: false, idbOk };
    });
  }

  function probeStorage() {
    let localOk = false;
    let localErr = _lastLoadError;
    try {
      if (!global.localStorage) {
        localErr = localErr || "localStorage unavailable";
      } else {
        const testKey = `${STORAGE_KEY}_probe`;
        global.localStorage.setItem(testKey, "1");
        const val = global.localStorage.getItem(testKey);
        if (typeof global.localStorage.removeItem === "function") {
          global.localStorage.removeItem(testKey);
        }
        localOk = val === "1";
        if (!localOk) localErr = localErr || "localStorage không giữ được dữ liệu.";
      }
    } catch (err) {
      if (isQuotaError(err)) _localQuotaFull = true;
      localErr = localErr || (err && err.message ? err.message : String(err));
    }
    const idbFallback = Boolean(global.indexedDB && _idbAvailable !== false);
    if (localOk && !_lastLoadError) return { ok: true, mode: "localStorage", error: null };
    if (idbFallback) return { ok: true, mode: "indexedDB", error: localErr };
    return { ok: false, mode: "none", error: localErr };
  }

  function getLastStorageError() {
    return _lastSaveError || _lastLoadError;
  }

  function isLocalQuotaFull() {
    return _localQuotaFull;
  }

  function sanitizeRecord(v) {
    if (!v || typeof v !== "object") return null;
    const attempts = Math.max(0, Number(v.attempts) || 0);
    const correct = Math.max(0, Math.min(attempts, Number(v.correct) || 0));
    return {
      attempts,
      correct,
      streak: Math.max(0, Number(v.streak) || 0),
      lapses: Math.max(0, Number(v.lapses) || 0),
      stabilityHours: Number.isFinite(Number(v.stabilityHours))
        ? Math.max(0, Math.min(4320, +Number(v.stabilityHours).toFixed(2)))
        : 0,
      diffBias: Number.isFinite(Number(v.diffBias))
        ? Math.max(-0.8, Math.min(1.2, +Number(v.diffBias).toFixed(3)))
        : 0,
      dueTurn: Math.max(0, Number(v.dueTurn) || 0),
      gapTurns: Math.max(0, Number(v.gapTurns) || 0),
      mastery: Math.max(0, Math.min(100, Number(v.mastery) || 0)),
      lastResult: typeof v.lastResult === "boolean" ? v.lastResult : null,
      lastAnsweredAt: Math.max(0, Number(v.lastAnsweredAt) || 0),
      lastAnsweredTurn: Math.max(0, Number(v.lastAnsweredTurn) || 0)
    };
  }

  function getRecord(id) {
    const saved = STATE.records[id];
    if (!saved) {
      return {
        attempts: 0,
        correct: 0,
        streak: 0,
        lapses: 0,
        stabilityHours: 0,
        diffBias: 0,
        dueTurn: 0,
        gapTurns: 0,
        mastery: 0,
        lastResult: null,
        lastAnsweredAt: 0,
        lastAnsweredTurn: 0
      };
    }
    return sanitizeRecord(saved);
  }

  function exportProgress() {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        state: STATE
      },
      null,
      2
    );
  }

  function parseBackupPayload(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    const src = parsed && parsed.state && typeof parsed.state === "object" ? parsed.state : parsed;
    if (!src || typeof src !== "object" || typeof src.records !== "object" || src.records === null) {
      throw new Error("Tệp sao lưu không đúng định dạng.");
    }
    const cleanRecords = {};
    for (const [k, v] of Object.entries(src.records)) {
      const clean = sanitizeRecord(v);
      if (clean) cleanRecords[k] = clean;
    }
    const cleanTheta = {};
    if (src.theta && typeof src.theta === "object") {
      for (const [k, v] of Object.entries(src.theta)) {
        if (typeof v === "number" && Number.isFinite(v)) {
          cleanTheta[k] = Math.max(1.0, Math.min(4.2, +v.toFixed(3)));
        }
      }
    }
    const cleanWeakness = {};
    if (src.conceptWeakness && typeof src.conceptWeakness === "object") {
      for (const [k, v] of Object.entries(src.conceptWeakness)) {
        if (typeof v === "number" && Number.isFinite(v) && v > 0) {
          cleanWeakness[k] = Math.min(5, +v.toFixed(2));
        }
      }
    }
    const totalAnswered = Math.max(0, Number(src.totalAnswered) || 0);
    const rtRatio =
      typeof src.rtRatioEma === "number" && Number.isFinite(src.rtRatioEma)
        ? Math.max(0.45, Math.min(2.2, +src.rtRatioEma.toFixed(3)))
        : 1.0;
    return {
      theme: src.theme === "dark" ? "dark" : "light",
      records: cleanRecords,
      totalAnswered,
      totalCorrect: Math.max(0, Math.min(totalAnswered, Number(src.totalCorrect) || 0)),
      turnCount: Math.max(0, Number(src.turnCount) || 0),
      theta: cleanTheta,
      conceptWeakness: cleanWeakness,
      rtRatioEma: rtRatio,
      bookmarks: sanitizeBookmarks(src.bookmarks),
      streak: sanitizeStreak(src.streak),
      daily: sanitizeDaily(src.daily),
      examHistory: sanitizeExamHistory(src.examHistory),
      prefs: sanitizePrefs(src.prefs),
      recordCount: Object.keys(cleanRecords).length
    };
  }

  function importProgress(jsonStr) {
    const data = parseBackupPayload(jsonStr);
    STATE.theme = data.theme;
    STATE.records = data.records;
    STATE.totalAnswered = data.totalAnswered;
    STATE.totalCorrect = data.totalCorrect;
    STATE.turnCount = data.turnCount;
    STATE.theta = data.theta;
    STATE.conceptWeakness = data.conceptWeakness;
    STATE.rtRatioEma = data.rtRatioEma;
    STATE.bookmarks = data.bookmarks;
    STATE.streak = data.streak;
    STATE.daily = data.daily;
    STATE.examHistory = data.examHistory;
    STATE.examDraft = null;
    STATE.prefs = data.prefs;
    saveState();
    return data;
  }

  function isBookmarked(id) {
    return Boolean(STATE.bookmarks && STATE.bookmarks[id]);
  }

  function toggleBookmark(id) {
    if (!STATE.bookmarks || typeof STATE.bookmarks !== "object") STATE.bookmarks = {};
    const next = !STATE.bookmarks[id];
    if (next) STATE.bookmarks[id] = true;
    else delete STATE.bookmarks[id];
    saveState();
    return next;
  }

  function recordDailyActivity(todayKey, yesterdayKey) {
    if (!STATE.daily || typeof STATE.daily !== "object") STATE.daily = { date: "", count: 0, goal: 20 };
    if (!STATE.streak || typeof STATE.streak !== "object") STATE.streak = { count: 0, lastDate: "" };

    const prevCount = STATE.daily.date === todayKey ? STATE.daily.count : 0;
    const goal = Math.max(5, Number(STATE.daily.goal) || 20);
    STATE.daily.date = todayKey;
    STATE.daily.count = prevCount + 1;
    STATE.daily.goal = goal;

    if (STATE.streak.lastDate !== todayKey) {
      STATE.streak.count = STATE.streak.lastDate === yesterdayKey ? (STATE.streak.count || 0) + 1 : 1;
      STATE.streak.lastDate = todayKey;
    }

    return {
      dailyCount: STATE.daily.count,
      goal,
      streakCount: STATE.streak.count,
      reachedGoalNow: prevCount < goal && STATE.daily.count >= goal
    };
  }

  function addExamHistory(entry) {
    const clean = sanitizeExamHistory([entry, ...(Array.isArray(STATE.examHistory) ? STATE.examHistory : [])]);
    STATE.examHistory = clean;
    saveState();
  }

  function saveExamDraft(draft) {
    STATE.examDraft = draft;
    saveState();
  }

  function clearExamDraft() {
    if (!STATE.examDraft) return;
    STATE.examDraft = null;
    saveState();
  }

  function getTheta(chapterId) {
    const key = String(chapterId || 0);
    const val = STATE.theta[key];
    return typeof val === "number" && Number.isFinite(val) ? val : 1.6;
  }

  function setTheta(chapterId, value) {
    const key = String(chapterId || 0);
    const safe = Number.isFinite(value) ? value : 1.6;
    STATE.theta[key] = Math.max(1.0, Math.min(4.2, +safe.toFixed(3)));
  }

  function resetProgress() {
    STATE.records = {};
    STATE.totalAnswered = 0;
    STATE.totalCorrect = 0;
    STATE.turnCount = 0;
    STATE.theta = {};
    STATE.conceptWeakness = {};
    STATE.rtRatioEma = 1.0;
    STATE.bookmarks = {};
    STATE.streak = { count: 0, lastDate: "" };
    STATE.daily = { date: "", count: 0, goal: STATE.daily && STATE.daily.goal ? STATE.daily.goal : 20 };
    STATE.examHistory = [];
    STATE.examDraft = null;
    saveState();
  }

  TAX_APP.Storage = {
    STATE,
    saveState,
    hydrateFromIDB,
    probeStorage,
    getLastStorageError,
    isLocalQuotaFull,
    sanitizeRecord,
    getRecord,
    getTheta,
    setTheta,
    isBookmarked,
    toggleBookmark,
    recordDailyActivity,
    addExamHistory,
    saveExamDraft,
    clearExamDraft,
    resetProgress,
    exportProgress,
    parseBackupPayload,
    importProgress
  };
})(window);
