(function (global) {
  "use strict";

  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  const STORAGE_KEY = "tax_vn_2026_smart_v1";

  function createDefaultState() {
    return {
      theme: "light",
      records: {},
      totalAnswered: 0,
      totalCorrect: 0,
      turnCount: 0,
      theta: {}, // chapterId (0 = overall) -> skill rating 1.0..4.2
      conceptWeakness: {}, // conceptTag -> weakness score >= 0
      rtRatioEma: 1.0 // personalized reading-speed factor relative to EXPECTED_MS
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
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
                : 1.0
          };
        }
      }
    } catch (err) {
      // Ignore storage read errors in restricted environments
    }
    return createDefaultState();
  }

  const STATE = loadState();

  function saveState() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
      return true;
    } catch (err) {
      return false;
    }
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
    saveState();
    return data;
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
    saveState();
  }

  TAX_APP.Storage = {
    STATE,
    saveState,
    sanitizeRecord,
    getRecord,
    getTheta,
    setTheta,
    resetProgress,
    exportProgress,
    parseBackupPayload,
    importProgress
  };
})(window);
