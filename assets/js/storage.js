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
      conceptWeakness: {} // conceptTag -> weakness score >= 0
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: parsed.theme || "light",
          records: parsed.records || {},
          totalAnswered: parsed.totalAnswered || 0,
          totalCorrect: parsed.totalCorrect || 0,
          turnCount: parsed.turnCount || 0,
          theta: parsed.theta || {},
          conceptWeakness: parsed.conceptWeakness || {}
        };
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
    } catch (err) {
      // Ignore storage write errors
    }
  }

  function getRecord(id) {
    const base = {
      attempts: 0,
      correct: 0,
      streak: 0,
      dueTurn: 0,
      gapTurns: 0,
      mastery: 0,
      lastResult: null,
      lastAnsweredAt: 0,
      lastAnsweredTurn: 0
    };
    const saved = STATE.records[id];
    if (!saved) return base;
    return {
      attempts: saved.attempts || 0,
      correct: saved.correct || 0,
      streak: saved.streak || 0,
      dueTurn: saved.dueTurn || 0,
      gapTurns: saved.gapTurns || 0,
      mastery: saved.mastery || 0,
      lastResult: saved.lastResult !== undefined ? saved.lastResult : null,
      lastAnsweredAt: saved.lastAnsweredAt || 0,
      lastAnsweredTurn: saved.lastAnsweredTurn || 0
    };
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

  function importProgress(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    const src = parsed && parsed.state && typeof parsed.state === "object" ? parsed.state : parsed;
    if (!src || typeof src !== "object" || typeof src.records !== "object" || src.records === null) {
      throw new Error("Tệp sao lưu không đúng định dạng.");
    }
    const cleanRecords = {};
    for (const [k, v] of Object.entries(src.records)) {
      if (!v || typeof v !== "object") continue;
      cleanRecords[k] = {
        attempts: Number(v.attempts) || 0,
        correct: Number(v.correct) || 0,
        streak: Number(v.streak) || 0,
        dueTurn: Number(v.dueTurn) || 0,
        gapTurns: Number(v.gapTurns) || 0,
        mastery: Math.max(0, Math.min(100, Number(v.mastery) || 0)),
        lastResult: typeof v.lastResult === "boolean" ? v.lastResult : null,
        lastAnsweredAt: Number(v.lastAnsweredAt) || 0,
        lastAnsweredTurn: Number(v.lastAnsweredTurn) || 0
      };
    }
    const cleanTheta = {};
    if (src.theta && typeof src.theta === "object") {
      for (const [k, v] of Object.entries(src.theta)) {
        if (typeof v === "number" && !Number.isNaN(v)) {
          cleanTheta[k] = Math.max(1.0, Math.min(4.2, +v.toFixed(3)));
        }
      }
    }
    const cleanWeakness = {};
    if (src.conceptWeakness && typeof src.conceptWeakness === "object") {
      for (const [k, v] of Object.entries(src.conceptWeakness)) {
        if (typeof v === "number" && v > 0 && !Number.isNaN(v)) {
          cleanWeakness[k] = Math.min(5, +v.toFixed(2));
        }
      }
    }

    STATE.theme = src.theme === "dark" ? "dark" : "light";
    STATE.records = cleanRecords;
    STATE.totalAnswered = Math.max(0, Number(src.totalAnswered) || 0);
    STATE.totalCorrect = Math.max(0, Math.min(STATE.totalAnswered, Number(src.totalCorrect) || 0));
    STATE.turnCount = Math.max(0, Number(src.turnCount) || 0);
    STATE.theta = cleanTheta;
    STATE.conceptWeakness = cleanWeakness;
    saveState();
  }

  function getTheta(chapterId) {
    const key = String(chapterId || 0);
    const val = STATE.theta[key];
    return typeof val === "number" && !Number.isNaN(val) ? val : 1.6;
  }

  function setTheta(chapterId, value) {
    const key = String(chapterId || 0);
    STATE.theta[key] = Math.max(1.0, Math.min(4.2, +value.toFixed(3)));
  }

  function resetProgress() {
    STATE.records = {};
    STATE.totalAnswered = 0;
    STATE.totalCorrect = 0;
    STATE.turnCount = 0;
    STATE.theta = {};
    STATE.conceptWeakness = {};
    saveState();
  }

  TAX_APP.Storage = {
    STORAGE_KEY,
    STATE,
    saveState,
    getRecord,
    getTheta,
    setTheta,
    resetProgress,
    exportProgress,
    importProgress
  };
})(window);
