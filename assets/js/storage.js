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
      ease: 2.5,
      intervalHours: 0,
      nextDueAt: 0,
      dueTurn: 0,
      gapTurns: 0,
      mastery: 0,
      lastResult: null,
      lastAnsweredAt: 0,
      lastAnsweredTurn: 0
    };
    return STATE.records[id] ? Object.assign(base, STATE.records[id]) : base;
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
    resetProgress
  };
})(window);
