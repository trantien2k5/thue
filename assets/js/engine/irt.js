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

  // 3PL IRT parameters for 4-choice MCQ (guessing floor c = 0.25)
  const GUESS_FLOOR = 0.25;
  const IRT_SLOPE = 1.35;
  const MAX_STABILITY_HOURS = 4320; // 180 days

  function logisticProb(theta, beta) {
    return GUESS_FLOOR + (1 - GUESS_FLOOR) / (1 + Math.exp(-IRT_SLOPE * (theta - beta)));
  }

  // Exact 3PL IRT Fisher Information: I(θ, β) = a² * ((P - c)/(1 - c))² * ((1 - P)/P)
  function fisherInformation(theta, beta) {
    const p = logisticProb(theta, beta);
    if (p <= GUESS_FLOOR || p >= 1) return 0;
    const ratio = (p - GUESS_FLOOR) / (1 - GUESS_FLOOR);
    return IRT_SLOPE * IRT_SLOPE * ratio * ratio * ((1 - p) / p);
  }

  // Personalized effective item difficulty (base level + learner-specific bias)
  function getEffectiveBeta(level, r) {
    const bias = r && Number.isFinite(r.diffBias) ? r.diffBias : 0;
    return Math.max(0.8, Math.min(4.4, level + bias));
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

  // True Bayesian-style standard error SE(θ) = 1 / sqrt(prior + sum(attempts * I(θ, β)))
  function getThetaSE(chapterId) {
    const { STATE, getTheta } = TAX_APP.Storage;
    const theta = getTheta(chapterId);
    const qs = TAX_APP.QUESTIONS;
    let infoSum = 1.0; // N(1.6, 1.0²) weak prior precision
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i];
      if (chapterId !== 0 && q.chapter !== chapterId) continue;
      const rec = STATE.records[q.id];
      if (!rec || !rec.attempts) continue;
      const beta = getEffectiveBeta(q.level, rec);
      infoSum += Math.min(4, rec.attempts) * fisherInformation(theta, beta);
    }
    return +(1 / Math.sqrt(infoSum)).toFixed(3);
  }

  // Personalized expected time (ms) blending base level expectation with learner reading speed EMA
  function getPersonalExpectedMs(level) {
    const base = EXPECTED_MS[level] || 30000;
    const ratio = TAX_APP.Storage.STATE.rtRatioEma;
    const factor = typeof ratio === "number" && Number.isFinite(ratio)
      ? Math.max(0.45, Math.min(2.2, ratio))
      : 1.0;
    return base * factor;
  }

  function updateReadingSpeed(level, elapsedMs, isCorrect, isGuess) {
    if (!isCorrect || isGuess || !elapsedMs || elapsedMs <= 0) return;
    const base = EXPECTED_MS[level] || 30000;
    const obsRatio = Math.max(0.35, Math.min(2.5, elapsedMs / base));
    const st = TAX_APP.Storage.STATE;
    const cur = typeof st.rtRatioEma === "number" && Number.isFinite(st.rtRatioEma) ? st.rtRatioEma : 1.0;
    // Gentle EMA (alpha = 0.14) adapts smoothly to user's natural pace without wild swings
    st.rtRatioEma = Math.max(0.45, Math.min(2.2, +(cur * 0.86 + obsRatio * 0.14).toFixed(3)));
  }

  // Adaptive K-factor powered directly by posterior SE(θ)
  function getAdaptiveK(se, isCorrect, isGuess, isSlow, isSlip) {
    const baseK = Math.max(0.16, Math.min(0.48, se * 0.44));
    if (!isCorrect && isSlip) return baseK * 0.30;
    if (isCorrect && isGuess) return baseK * 0.38;
    if (isCorrect && isSlow) return baseK * 0.72;
    return baseK;
  }

  // Blended chapter theta (shrinks toward global theta based on posterior precision)
  function getEffectiveTheta(chapterId) {
    const { getTheta } = TAX_APP.Storage;
    if (chapterId === 0) return getTheta(0);
    const chTh = getTheta(chapterId);
    const gTh = getTheta(0);
    const n = getChapterAttemptCount(chapterId);
    const weight = n / (n + 6);
    return chTh * weight + gTh * (1 - weight);
  }

  function updateElo(chapterId, effectiveBeta, isCorrect, isGuess, isSlow, isSlip) {
    const { getTheta, setTheta } = TAX_APP.Storage;
    const actual = isCorrect ? 1 : 0;
    [0, chapterId].forEach(scopeId => {
      const th = getTheta(scopeId);
      const se = getThetaSE(scopeId);
      const k = getAdaptiveK(se, isCorrect, isGuess, isSlow, isSlip);
      const p = logisticProb(th, effectiveBeta);
      setTheta(scopeId, th + k * (actual - p));
    });
  }

  // Ebbinghaus / FSRS-lite retrievability blending turn-based spacing & persisted stabilityHours
  function getRetrievability(r, turn, nowMs) {
    if (!r.attempts) return 0;
    const gap = Math.max(3, r.gapTurns || 12);
    const turnsSince = Math.max(0, turn - (r.lastAnsweredTurn || 0));
    const turnDecay = Math.exp(-turnsSince / (gap * 1.15));

    const hoursSince = r.lastAnsweredAt > 0 ? Math.max(0, (nowMs - r.lastAnsweredAt) / 3600000) : 0;
    const stabilityHours =
      r.stabilityHours > 0
        ? r.stabilityHours
        : Math.max(4, (6 + gap * 1.1) * (0.65 + r.mastery / 140) / (1 + (r.lapses || 0) * 0.25));
    const timeDecay = Math.exp(-hoursSince / Math.max(1, stabilityHours));
    return Math.min(turnDecay, timeDecay);
  }

  // FSRS-lite desirable-difficulty stability update (hours)
  function updateStability(r, isCorrect, retrievability, isGuess, isSlow, isSlip) {
    const prev = r.stabilityHours > 0 ? r.stabilityHours : 0;
    if (isCorrect) {
      if (prev === 0) {
        return isGuess ? 4 : isSlow ? 8 : 16;
      }
      // Desirable difficulty: recall when R is ~0.40..0.85 boosts stability most; R near 1.0 barely moves it
      const rClamped = Math.max(0.05, Math.min(0.99, retrievability || 0.85));
      const difficultyMult = 1 + 1.45 * (1 - rClamped);
      const fluencyMult = isGuess ? 0.65 : isSlow ? 0.85 : 1.12;
      const leechDamp = 1 / (1 + Math.min(4, r.lapses || 0) * 0.14);
      const growth = Math.max(1.06, difficultyMult * fluencyMult * leechDamp);
      return Math.min(MAX_STABILITY_HOURS, +(prev * growth).toFixed(2));
    }
    if (isSlip) {
      // Accidental hasty tap on well-known item retains most memory stability
      return Math.max(4, +(prev * 0.75).toFixed(2));
    }
    const lapseDamp = 1 + Math.min(4, r.lapses || 0) * 0.15;
    return Math.max(2, +((prev || 6) * 0.35 / lapseDamp).toFixed(2));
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
    logisticProb,
    fisherInformation,
    getEffectiveBeta,
    getThetaSE,
    getPersonalExpectedMs,
    updateReadingSpeed,
    getEffectiveTheta,
    updateElo,
    getRetrievability,
    updateStability,
    getAdaptiveTargetLevel
  };
})(window);
