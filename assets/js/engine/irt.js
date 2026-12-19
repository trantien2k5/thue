(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;

  const LEVEL_META = {
    1: { name: "Cơ bản", cls: "b-lvl-1" },
    2: { name: "Trung bình", cls: "b-lvl-2" },
    3: { name: "Nâng cao", cls: "b-lvl-3" },
    4: { name: "Khó", cls: "b-lvl-4" }
  };

  // Expected thinking/calculation time (ms) per difficulty level
  const EXPECTED_MS = {
    1: 15000,
    2: 25000,
    3: 50000,
    4: 90000
  };

  // 3PL-style IRT probability accounting for 4-choice random guessing floor (c = 0.25)
  const GUESS_FLOOR = 0.25;
  const IRT_SLOPE = 1.35;

  function logisticProb(theta, beta) {
    return GUESS_FLOOR + (1 - GUESS_FLOOR) / (1 + Math.exp(-IRT_SLOPE * (theta - beta)));
  }

  function getChapterAttemptCount(chapterId) {
    const { STATE } = TAX_APP.Storage;
    const qs = TAX_APP.QUESTIONS;
    let total = 0;
    for (let i = 0; i < qs.length; i++) {
      if (chapterId === 0 || qs[i].chapter === chapterId) {
        const rec = STATE.records[qs[i].id];
        if (rec) total += rec.attempts || 0;
      }
    }
    return total;
  }

  // Adaptive K-factor: calibrates quickly early on, stabilizes as evidence accumulates
  function getAdaptiveK(attemptCount, isCorrect, isGuess, isSlow) {
    const uncertainty = 0.18 + 0.20 / Math.sqrt(1 + attemptCount * 0.15);
    if (isCorrect && isGuess) return uncertainty * 0.38;
    if (isCorrect && isSlow) return uncertainty * 0.72;
    return uncertainty;
  }

  // Blended chapter theta (shrinks toward global theta when chapter has few answers)
  function getEffectiveTheta(chapterId) {
    const { getTheta } = TAX_APP.Storage;
    if (chapterId === 0) return getTheta(0);
    const chTh = getTheta(chapterId);
    const gTh = getTheta(0);
    const n = getChapterAttemptCount(chapterId);
    const weight = n / (n + 6);
    return chTh * weight + gTh * (1 - weight);
  }

  // Target item difficulty beta tailored slightly above current ability for productive challenge
  function thetaToTargetBeta(theta) {
    return Math.max(1.0, Math.min(4.0, theta + 0.2));
  }

  function updateElo(chapterId, level, isCorrect, isGuess, isSlow) {
    const { getTheta, setTheta } = TAX_APP.Storage;
    const actual = isCorrect ? 1 : 0;
    [0, chapterId].forEach(scopeId => {
      const th = getTheta(scopeId);
      const n = getChapterAttemptCount(scopeId);
      const k = getAdaptiveK(n, isCorrect, isGuess, isSlow);
      const p = logisticProb(th, level);
      setTheta(scopeId, th + k * (actual - p));
    });
  }

  // Ebbinghaus-inspired retrievability combining turn-based spacing and real-time elapsed decay
  function getRetrievability(r, turn, nowMs) {
    if (!r.attempts) return 0;
    const gap = Math.max(3, r.gapTurns || 12);
    const turnsSince = Math.max(0, turn - (r.lastAnsweredTurn || 0));
    const turnDecay = Math.exp(-turnsSince / (gap * 1.15));

    const hoursSince = r.lastAnsweredAt > 0 ? Math.max(0, (nowMs - r.lastAnsweredAt) / 3600000) : 0;
    const stabilityHours = Math.max(
      4,
      (6 + gap * 1.1) * (0.65 + r.mastery / 140) / (1 + (r.lapses || 0) * 0.25)
    );
    const timeDecay = Math.exp(-hoursSince / stabilityHours);
    return Math.min(turnDecay, timeDecay);
  }

  function getAdaptiveTargetLevel(chapterId) {
    const theta = TAX_APP.Storage.getTheta(chapterId);
    const tStr = theta.toFixed(1);
    if (theta < 1.85) return { theta, targetBeta: 1.5, label: `Nền tảng (θ=${tStr})` };
    if (theta < 2.55) return { theta, targetBeta: 2.3, label: `Thông hiểu (θ=${tStr})` };
    if (theta < 3.25) return { theta, targetBeta: 3.1, label: `Vận dụng (θ=${tStr})` };
    return { theta, targetBeta: 3.7, label: `Chuyên sâu (θ=${tStr})` };
  }

  TAX_APP.IRT = {
    LEVEL_META,
    EXPECTED_MS,
    getEffectiveTheta,
    thetaToTargetBeta,
    updateElo,
    getRetrievability,
    getAdaptiveTargetLevel
  };
})(window);
