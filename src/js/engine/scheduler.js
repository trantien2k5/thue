(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;
  const { shuffleArray } = TAX_APP.Utils;
  const Concepts = TAX_APP.Concepts;
  const IRT = TAX_APP.IRT;

  function getScopedQuestions(chapterId, mode, levelFilter) {
    const questions = TAX_APP.QUESTIONS;
    let list = chapterId === 0 ? questions : questions.filter(q => q.chapter === chapterId);
    if (mode !== "exam" && levelFilter !== "auto" && levelFilter !== "0") {
      const lv = Number(levelFilter);
      list = list.filter(q => q.level === lv);
    }
    return list;
  }

  function getLevelMastery(chapterId) {
    const questions = TAX_APP.QUESTIONS;
    const scope = chapterId === 0 ? questions : questions.filter(q => q.chapter === chapterId);
    const res = {};
    for (let lv = 1; lv <= 4; lv++) {
      const sub = scope.filter(q => q.level === lv);
      if (!sub.length) {
        res[lv] = 100;
        continue;
      }
      const avg = sub.reduce((sum, q) => sum + TAX_APP.Storage.getRecord(q.id).mastery, 0) / sub.length;
      res[lv] = Math.round(avg);
    }
    return res;
  }

  function shuffleOptions(q) {
    const indexed = shuffleArray(q.options.map((text, idx) => ({ text, isRight: idx === q.answer })));
    return {
      shuffledOpts: indexed.map(x => x.text),
      correctIdx: indexed.findIndex(x => x.isRight)
    };
  }

  const MAX_REQUEUE = 12;

  function enqueueRetry(requeueQueue, id, dueTurn) {
    if (!Array.isArray(requeueQueue)) return;
    const exists = requeueQueue.find(x => x.id === id);
    if (exists) {
      exists.dueTurn = dueTurn;
      return;
    }
    if (requeueQueue.length >= MAX_REQUEUE) {
      requeueQueue.shift();
    }
    requeueQueue.push({ id, dueTurn });
  }

  const HISTORY_TRIVIA_RE = /lịch sử|phong kiến|triều đại|nhà trần|nhà lý|đấu giá quyền thu|cm tháng 8|tháng 8\/1945|1945[-–]1990|1975[-–]1980|giai đoạn thứ nhất|giai đoạn 1980|từ năm 1990/i;
  const HIGH_YIELD_RE = /thuế suất|không chịu thuế|miễn thuế|khấu trừ|giảm trừ|chi phí được trừ|chi phí không được trừ|giá tính thuế|hoàn thuế|lũy tiến|khu phi thuế quan|cá nhân cư trú|không cư trú|5 triệu|1 tỷ|15,5|6,2|108\/2025|48\/2024|67\/2025|109\/2025|66\/2025|90\/2025/i;
  const CH_YIELD_SCORE = {
    1: 7,
    2: 12,
    3: 13,
    4: 18, // GTGT
    5: 17, // TNDN
    6: 18  // TNCN
  };
  const LV_YIELD_SCORE = {
    1: 14, // Cơ bản — dễ lấy điểm nhất
    2: 12, // Trung bình — hay ra nhất
    3: 4,
    4: 0
  };

  function getExamYieldScore(q) {
    const chScore = CH_YIELD_SCORE[q.chapter] || 8;
    const lvScore = LV_YIELD_SCORE[q.level] || 0;
    const hay = `${q.topic || ""} ${q.q || ""}`;
    if (q.chapter === 1 && HISTORY_TRIVIA_RE.test(hay)) {
      return -22; // Push feudal/history trivia to the very end (still available, never deleted)
    }
    const topicBoost = HIGH_YIELD_RE.test(hay) ? 8 : 0;
    return chScore + lvScore + topicBoost;
  }

  function recordAnswer(q, isCorrect, elapsedMs, requeueQueue, sessionState) {
    const { STATE, getRecord, saveState } = TAX_APP.Storage;
    const r = getRecord(q.id);
    const prevMastery = r.mastery;
    const now = Date.now();
    const prevTurn = STATE.turnCount || 0;
    const prevRetrievability = r.attempts > 0 ? IRT.getRetrievability(r, prevTurn, now) : 0;

    STATE.turnCount = prevTurn + 1;
    const turn = STATE.turnCount;

    const expMs = IRT.getPersonalExpectedMs(q.level);
    const isGuess = elapsedMs > 0 && elapsedMs < 2000;
    const isSlow = elapsedMs > expMs * 1.8;
    // Fast confident mastery signal: quick, non-guess response with no prior lapse
    const isFluent = isCorrect && !isGuess && elapsedMs <= expMs * 0.85 && (r.lapses || 0) === 0;
    // Slip detection: accidental hasty tap on a previously mastered question
    const isSlip = !isCorrect && isGuess && (r.mastery >= 70 || r.streak >= 2);
    const effectiveBeta = IRT.getEffectiveBeta(q.level, r);

    r.attempts += 1;
    STATE.totalAnswered += 1;

    if (isCorrect) {
      r.correct += 1;
      r.streak += 1;
      STATE.totalCorrect += 1;

      const fluencyBonus = isGuess ? 0 : isFluent ? 11 : elapsedMs <= expMs ? 8 : isSlow ? 2 : 5;
      const gain = (isGuess ? 14 : 26) + fluencyBonus + (r.streak > 1 ? 10 : 0);
      r.mastery = Math.min(100, Math.max(r.mastery + gain, isGuess ? 35 : isFluent ? 64 : 56));

      r.stabilityHours = IRT.updateStability(r, true, prevRetrievability, isGuess, isSlow, false, isFluent);
      // Desirable-difficulty boost on turn spacing when answered right near forgetting threshold
      const rBoost = prevRetrievability > 0 && prevRetrievability < 0.85 ? 1.15 : 1.0;
      const leechFactor = 1 / (1 + Math.min(3, r.lapses || 0) * 0.22);
      const prevGap = r.gapTurns || 0;
      let nextGap = 36;
      if (prevGap === 0) nextGap = isGuess ? 10 : isSlow ? 18 : isFluent ? 64 : 36;
      else if (prevGap < 40) nextGap = isSlow ? 45 : isFluent ? 110 : 72;
      else if (prevGap < 80) nextGap = Math.round(prevGap * (isSlow ? 1.7 : isFluent ? 2.25 : 2.0));
      else nextGap = Math.min(280, Math.round(prevGap * (isFluent ? 2.0 : 1.8)));

      nextGap = Math.max(8, Math.min(280, Math.round(nextGap * rBoost * leechFactor)));
      r.gapTurns = nextGap;
      r.dueTurn = turn + nextGap;
      r.diffBias = Math.max(-0.8, +(r.diffBias - (isGuess ? 0.02 : isFluent ? 0.14 : 0.08)).toFixed(3));
      r.lastResult = true;
      if (sessionState) sessionState.wrongStreak = 0;
    } else if (isSlip) {
      // Gentle penalty for accidental slip: no lapse increment, short verification retry
      r.streak = Math.max(0, r.streak - 1);
      r.mastery = Math.max(0, r.mastery - 10);
      r.stabilityHours = IRT.updateStability(r, false, prevRetrievability, isGuess, isSlow, true);
      r.gapTurns = 2;
      r.dueTurn = turn + 2;
      r.lastResult = false;
      enqueueRetry(requeueQueue, q.id, turn + 2);
    } else {
      const wasKnown = r.mastery >= 55 || r.streak >= 1;
      if (wasKnown) r.lapses = (r.lapses || 0) + 1;
      r.streak = 0;
      r.mastery = Math.max(0, r.mastery - 30);
      r.stabilityHours = IRT.updateStability(r, false, prevRetrievability, isGuess, isSlow, false);
      r.diffBias = Math.min(1.2, +(r.diffBias + 0.22).toFixed(3));

      const wrongCount = r.attempts - r.correct;
      const retryGap = wrongCount >= 2 ? 5 : 3;
      r.gapTurns = retryGap;
      r.dueTurn = turn + retryGap;
      r.lastResult = false;
      if (sessionState) sessionState.wrongStreak = (sessionState.wrongStreak || 0) + 1;

      enqueueRetry(requeueQueue, q.id, turn + retryGap);
    }

    IRT.updateElo(q.chapter, effectiveBeta, isCorrect, isGuess, isSlow, isSlip);
    IRT.updateReadingSpeed(q.level, elapsedMs, isCorrect, isGuess);
    if (!isSlip) Concepts.updateConceptWeakness(q, isCorrect);

    r.lastAnsweredAt = now;
    r.lastAnsweredTurn = turn;
    STATE.records[q.id] = r;
    const dailyInfo =
      typeof TAX_APP.Storage.recordDailyActivity === "function"
        ? TAX_APP.Storage.recordDailyActivity(TAX_APP.Utils.getTodayKey(), TAX_APP.Utils.getYesterdayKey())
        : { dailyCount: 0, goal: 20, streakCount: 0, reachedGoalNow: false };
    saveState();
    return {
      isSlip,
      isGuess,
      isSlow,
      gapTurns: r.gapTurns,
      lapses: r.lapses || 0,
      mastery: r.mastery,
      masteryDelta: r.mastery - prevMastery,
      effectiveBeta,
      stabilityHours: r.stabilityHours,
      dailyInfo
    };
  }

  function pickNextSmartQuestion(session) {
    const pool = getScopedQuestions(session.chapter, session.mode, session.levelFilter);
    if (!pool.length) return null;

    const { STATE, getRecord } = TAX_APP.Storage;
    const turn = STATE.turnCount || 0;
    const nowMs = Date.now();
    const poolIds = new Set(pool.map(q => q.id));

    // 1. Flow Shield (anti-tilt): after >= 2 consecutive real mistakes, serve 1 confidence-builder Mức 1-2
    if ((session.wrongStreak || 0) >= 2 && session.levelFilter === "auto") {
      const recentSet = new Set(session.recentIds.slice(-6));
      const easyPool = pool.filter(q => q.level <= 2 && !recentSet.has(q.id));
      if (easyPool.length) {
        easyPool.sort((a, b) => {
          const ra = getRecord(a.id);
          const rb = getRecord(b.id);
          if ((ra.attempts === 0) !== (rb.attempts === 0)) return ra.attempts === 0 ? -1 : 1;
          return rb.mastery - ra.mastery;
        });
        session.wrongStreak = 0;
        return { q: easyPool[0] };
      }
    }

    // 2. Short-term mistake reinforcement (turn-based, persisted via dueTurn)
    const dueRequeue = session.requeueQueue.find(item => turn >= item.dueTurn && poolIds.has(item.id));
    if (dueRequeue) {
      session.requeueQueue = session.requeueQueue.filter(x => x.id !== dueRequeue.id);
      const q = pool.find(x => x.id === dueRequeue.id);
      if (q) return { q };
    }

    const recentLimit = pool.length <= 12
      ? Math.max(1, Math.floor(pool.length * 0.55))
      : Math.min(10, pool.length - 1);
    const recentSet = new Set(session.recentIds.slice(-recentLimit));
    let candidates = pool.filter(q => !recentSet.has(q.id));
    if (!candidates.length) candidates = pool;

    const lastQ = session.recentQuestions ? session.recentQuestions[session.recentQuestions.length - 1] : null;
    const prevQ = session.recentQuestions && session.recentQuestions.length >= 2
      ? session.recentQuestions[session.recentQuestions.length - 2]
      : null;
    const lastConcepts = lastQ ? new Set(Concepts.getQuestionConcepts(lastQ)) : null;

    // Session pacing wave: after 3 consecutive high-effort items (Mức 3-4), gently boost a quick warm-up recall
    const recent3 = session.recentQuestions ? session.recentQuestions.slice(-3) : [];
    const needsBreather =
      session.levelFilter === "auto" &&
      recent3.length === 3 &&
      recent3.every(item => item.level >= 3);

    const chTheta = {};
    const chSeenRatio = {};
    const chTotals = {};
    const chSeen = {};
    if (session.chapter === 0) {
      TAX_APP.QUESTIONS.forEach(item => {
        chTotals[item.chapter] = (chTotals[item.chapter] || 0) + 1;
        if (STATE.records[item.id] && STATE.records[item.id].attempts > 0) {
          chSeen[item.chapter] = (chSeen[item.chapter] || 0) + 1;
        }
      });
    }
    TAX_APP.CHAPTERS.forEach(c => {
      chTheta[c.id] = IRT.getEffectiveTheta(c.id);
      chSeenRatio[c.id] = chTotals[c.id] ? (chSeen[c.id] || 0) / chTotals[c.id] : 0;
    });

    const scored = candidates.map(q => {
      const r = getRecord(q.id);
      const theta = chTheta[q.chapter] ?? IRT.getEffectiveTheta(session.chapter);
      const effectiveBeta = IRT.getEffectiveBeta(q.level, r);

      // CAT-grade Fisher Information score (peaks where item yields maximum info about θ)
      const fisherInfo = IRT.fisherInformation(theta, effectiveBeta);
      const infoScore = Math.min(30, fisherInfo * 52);

      // Cross-chapter Concept Transfer boost for weak shared tax rules
      const conceptBoost = Concepts.getTransferBonus(q, lastQ);
      const coverageBonus = session.chapter === 0 ? (1 - (chSeenRatio[q.chapter] || 0)) * 3 : 0;
      const yieldScore = getExamYieldScore(q);
      const leechBoost = Math.min(18, (r.lapses || 0) * 6);

      let diversityPenalty = 0;
      if (session.chapter === 0 && lastQ && q.chapter === lastQ.chapter) diversityPenalty += 10;
      if (lastQ && prevQ && q.level === lastQ.level && q.level === prevQ.level) diversityPenalty += 6;
      // Only cool down same-chapter concept repetition so cross-chapter transfer still fires!
      if (lastQ && q.chapter === lastQ.chapter && lastConcepts && Concepts.getQuestionConcepts(q).some(t => lastConcepts.has(t))) {
        diversityPenalty += 8;
      }
      // Subtle pacing boost for Mức 1-2 after 3 consecutive heavy items
      const pacingBonus = needsBreather && q.level <= 2 ? 16 : 0;

      const retrievability = IRT.getRetrievability(r, turn, nowMs);
      const forgettingUrgency = r.attempts > 0 ? (1 - retrievability) * 42 : 0;

      let score = 0;
      if (r.attempts === 0) {
        // High-yield first: GTGT/TNDN/TNCN/TTĐB/XNK + Mức 1–2 easy-to-score core rules sweep first;
        // Ch1 history trivia (negative yieldScore) drops cleanly to the very end
        score = 115 + yieldScore + (session.levelFilter === "auto" ? infoScore * 0.3 : 8) + conceptBoost * 0.6 + coverageBonus + pacingBonus;
      } else if (r.lastResult === false && turn >= r.dueTurn) {
        const turnsSince = Math.max(1, turn - (r.lastAnsweredTurn || 0));
        score = 148 + (55 - r.mastery) + Math.min(22, turnsSince * 1.2) + leechBoost + conceptBoost * 0.4 + pacingBonus * 0.5;
      } else if ((r.dueTurn > 0 && turn >= r.dueTurn) || retrievability < 0.45) {
        const overdueTurns = Math.min(45, Math.max(0, turn - r.dueTurn));
        if (r.mastery >= 85 && retrievability >= 0.45) {
          score = 44 + overdueTurns * 0.4 + forgettingUrgency * 0.35 + conceptBoost * 0.25 + pacingBonus;
        } else {
          // Pure turn-based review of previously-correct items stays below unseen sweep
          score = 58 + Math.min(18, overdueTurns * 0.35) + (85 - r.mastery) * 0.18 + forgettingUrgency * 0.45 + leechBoost + conceptBoost * 0.25 + pacingBonus;
        }
      } else if (r.lastResult === false) {
        score = 26 + leechBoost * 0.5 + conceptBoost * 0.2;
      } else {
        // Heavily suppress already-mastered fresh items so learner speeds through weaker/unseen ones
        const masteredSuppress = r.streak >= 2 && r.mastery >= 85 && retrievability >= 0.55 ? 24 : 0;
        score = Math.max(2, 30 - r.mastery * 0.32) + infoScore * 0.22 + forgettingUrgency * 0.35 + conceptBoost * 0.3 + pacingBonus - masteredSuppress;
      }

      score = score - diversityPenalty + Math.random() * 6;
      return { q, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return { q: scored[0].q };
  }

  function pickNextLadderQuestion(session) {
    const pool = [...getScopedQuestions(session.chapter, session.mode, session.levelFilter)].sort((a, b) => {
      if (a.level !== b.level) return a.level - b.level;
      if (a.chapter !== b.chapter) return a.chapter - b.chapter;
      return a.id.localeCompare(b.id);
    });
    if (!pool.length) return null;

    const { getRecord } = TAX_APP.Storage;
    const recentWindow = Math.min(4, Math.max(1, pool.length - 1));
    const recentSlice = session.recentIds.slice(-recentWindow);
    let idx = pool.findIndex(q => getRecord(q.id).mastery < 70 && !recentSlice.includes(q.id));
    if (idx === -1) {
      const lastId = session.recentIds[session.recentIds.length - 1];
      idx = pool.findIndex(q => getRecord(q.id).mastery < 70 && q.id !== lastId);
    }
    if (idx === -1) idx = pool.findIndex(q => getRecord(q.id).mastery < 70);
    if (idx === -1) {
      idx = session.ladderIndex % pool.length;
      session.ladderIndex += 1;
    }
    return { q: pool[idx] };
  }

  function pickNextWeakQuestion(session) {
    const pool = getScopedQuestions(session.chapter, session.mode, session.levelFilter);
    const { STATE, getRecord } = TAX_APP.Storage;
    const turn = STATE.turnCount || 0;
    const weak = pool.filter(q => {
      const r = getRecord(q.id);
      return r.attempts > 0 && (r.lastResult === false || r.mastery < 70);
    });
    if (!weak.length) return null;

    const recentSet = new Set(session.recentIds.slice(-Math.max(1, Math.min(6, weak.length - 1))));
    let candidates = weak.filter(q => !recentSet.has(q.id));
    if (!candidates.length) candidates = weak;

    const lastQ = session.recentQuestions ? session.recentQuestions[session.recentQuestions.length - 1] : null;
    const lastConcepts = lastQ ? new Set(Concepts.getQuestionConcepts(lastQ)) : null;

    const scored = candidates.map(q => {
      const r = getRecord(q.id);
      const turnsSince = Math.max(0, turn - (r.lastAnsweredTurn || 0));
      const leechBoost = Math.min(24, (r.lapses || 0) * 8);
      const staleness = Math.min(22, turnsSince * 0.9);
      const conceptBoost = Concepts.getTransferBonus(q, lastQ) * 0.35;
      const samePenalty = lastQ && q.chapter === lastQ.chapter && lastConcepts && Concepts.getQuestionConcepts(q).some(t => lastConcepts.has(t)) ? 10 : 0;
      const score = (100 - r.mastery) + leechBoost + staleness + conceptBoost - samePenalty + Math.random() * 6;
      return { q, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return { q: scored[0].q };
  }

  function scoreExamCandidate(q, turn, nowMs) {
    const r = TAX_APP.Storage.getRecord(q.id);
    const yieldTie = getExamYieldScore(q) * 0.2;
    if (r.attempts === 0) return 32 + yieldTie + Math.random() * 14; // unseen high-yield priority
    const retrievability = IRT.getRetrievability(r, turn, nowMs);
    const staleBonus = (1 - retrievability) * 28;
    const lapseBonus = Math.min(20, (r.lapses || 0) * 7);
    const weakBonus = r.lastResult === false ? 18 : Math.max(0, (70 - r.mastery) * 0.25);
    return staleBonus + lapseBonus + weakBonus + yieldTie + Math.random() * 12;
  }

  function buildExamItems(chapterId, totalCount) {
    const questions = TAX_APP.QUESTIONS;
    const scope = chapterId === 0 ? questions : questions.filter(q => q.chapter === chapterId);
    const count = Math.min(totalCount || 20, scope.length);
    const { STATE } = TAX_APP.Storage;
    const turn = STATE.turnCount || 0;
    const nowMs = Date.now();
    const byLv = { 1: [], 2: [], 3: [], 4: [] };

    scope.forEach(q => byLv[q.level].push(q));
    [1, 2, 3, 4].forEach(lv => {
      // Weighted ordering: prefer unseen/stale/lapsed items while keeping randomness
      byLv[lv] = byLv[lv]
        .map(q => ({ q, w: scoreExamCandidate(q, turn, nowMs) }))
        .sort((a, b) => b.w - a.w)
        .map(x => x.q);
    });

    const selected = [];
    const chCounts = {};
    const chCap = chapterId === 0 ? Math.ceil(count / TAX_APP.CHAPTERS.length) : count;
    const targets = {
      1: Math.round(count * 0.25),
      2: Math.round(count * 0.3),
      3: Math.round(count * 0.25),
      4: count
    };

    for (let lv = 1; lv <= 4; lv++) {
      let added = 0;
      while (selected.length < count && byLv[lv].length && added < targets[lv]) {
        if (chapterId === 0) {
          byLv[lv].sort((a, b) => (chCounts[a.chapter] || 0) - (chCounts[b.chapter] || 0));
        }
        const candidate = byLv[lv].shift();
        if (chapterId === 0 && (chCounts[candidate.chapter] || 0) >= chCap) break;
        selected.push(candidate);
        chCounts[candidate.chapter] = (chCounts[candidate.chapter] || 0) + 1;
        added += 1;
      }
    }

    const rest = shuffleArray([...byLv[1], ...byLv[2], ...byLv[3], ...byLv[4]]);
    while (selected.length < count && rest.length) {
      rest.sort((a, b) => (chCounts[a.chapter] || 0) - (chCounts[b.chapter] || 0));
      const next = rest.shift();
      selected.push(next);
      chCounts[next.chapter] = (chCounts[next.chapter] || 0) + 1;
    }
    selected.sort((a, b) => a.level - b.level);

    return selected.map(q => {
      const { shuffledOpts, correctIdx } = shuffleOptions(q);
      return { q, shuffledOpts, correctIdx, chosenIdx: -1 };
    });
  }

  // Realistic Exam Readiness % weighted by item difficulty & answer stability (no artificial sweep/time crash)
  function getExamReadiness(chapterId) {
    const qs = chapterId === 0 ? TAX_APP.QUESTIONS : TAX_APP.QUESTIONS.filter(q => q.chapter === chapterId);
    if (!qs.length) return { readiness: 0, thetaSE: 1.0, speedFactor: 1.0 };
    const { STATE, getRecord } = TAX_APP.Storage;
    let weightedSum = 0;
    let totalWeight = 0;

    for (let i = 0; i < qs.length; i++) {
      const q = qs[i];
      const r = getRecord(q.id);
      const lvWeight = q.level === 2 ? 1.15 : q.level === 3 ? 1.1 : 1.0;
      let effectiveMastery = 0;
      if (r.attempts > 0) {
        if (r.lastResult === false) effectiveMastery = r.mastery * 0.55;
        else if (r.streak >= 2) effectiveMastery = r.mastery;
        else effectiveMastery = r.mastery * 0.90;
      }
      weightedSum += lvWeight * effectiveMastery;
      totalWeight += lvWeight;
    }

    return {
      readiness: Math.round(weightedSum / totalWeight),
      thetaSE: IRT.getThetaSE(chapterId),
      speedFactor: +(STATE.rtRatioEma || 1.0).toFixed(2)
    };
  }

  TAX_APP.Engine = {
    LEVEL_META: IRT.LEVEL_META,
    EXPECTED_MS: IRT.EXPECTED_MS,
    getScopedQuestions,
    getLevelMastery,
    getExamReadiness,
    getExamYieldScore,
    getAdaptiveTargetLevel: IRT.getAdaptiveTargetLevel,
    shuffleOptions,
    recordAnswer,
    pickNextSmartQuestion,
    pickNextLadderQuestion,
    pickNextWeakQuestion,
    buildExamItems
  };
})(window);
