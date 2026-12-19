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

  function recordAnswer(q, isCorrect, elapsedMs, requeueQueue, sessionState) {
    const { STATE, getRecord, saveState } = TAX_APP.Storage;
    const r = getRecord(q.id);
    const now = Date.now();
    STATE.turnCount = (STATE.turnCount || 0) + 1;
    const turn = STATE.turnCount;

    const expMs = IRT.EXPECTED_MS[q.level] || 30000;
    const isGuess = elapsedMs > 0 && elapsedMs < 2000;
    const isSlow = elapsedMs > expMs * 1.8;

    r.attempts += 1;
    STATE.totalAnswered += 1;

    if (isCorrect) {
      r.correct += 1;
      r.streak += 1;
      STATE.totalCorrect += 1;

      const fluencyBonus = isGuess ? 0 : elapsedMs <= expMs ? 8 : isSlow ? 2 : 5;
      const gain = (isGuess ? 14 : 26) + fluencyBonus + (r.streak > 1 ? 10 : 0);
      r.mastery = Math.min(100, Math.max(r.mastery + gain, isGuess ? 35 : 56));

      const leechFactor = 1 / (1 + Math.min(3, r.lapses || 0) * 0.22);
      const prevGap = r.gapTurns || 0;
      let nextGap = 36;
      if (prevGap === 0) nextGap = isGuess ? 10 : isSlow ? 18 : 36;
      else if (prevGap < 40) nextGap = isSlow ? 45 : 72;
      else if (prevGap < 80) nextGap = Math.round(prevGap * (isSlow ? 1.7 : 2.0));
      else nextGap = Math.min(220, Math.round(prevGap * 1.8));

      nextGap = Math.max(8, Math.round(nextGap * leechFactor));
      r.gapTurns = nextGap;
      r.dueTurn = turn + nextGap;
      r.lastResult = true;
      if (sessionState) sessionState.wrongStreak = 0;
    } else {
      const wasKnown = r.mastery >= 55 || r.streak >= 1;
      if (wasKnown) r.lapses = (r.lapses || 0) + 1;
      r.streak = 0;
      r.mastery = Math.max(0, r.mastery - 30);

      const wrongCount = r.attempts - r.correct;
      const retryGap = wrongCount >= 2 ? 5 : 3;
      r.gapTurns = retryGap;
      r.dueTurn = turn + retryGap;
      r.lastResult = false;
      if (sessionState) sessionState.wrongStreak = (sessionState.wrongStreak || 0) + 1;

      if (Array.isArray(requeueQueue)) {
        const exists = requeueQueue.find(x => x.id === q.id);
        const dueTurn = turn + retryGap;
        if (!exists) requeueQueue.push({ id: q.id, dueTurn });
        else exists.dueTurn = dueTurn;
      }
    }

    IRT.updateElo(q.chapter, q.level, isCorrect, isGuess, isSlow);
    Concepts.updateConceptWeakness(q, isCorrect);

    r.lastAnsweredAt = now;
    r.lastAnsweredTurn = turn;
    STATE.records[q.id] = r;
    saveState();
  }

  function pickNextSmartQuestion(session) {
    const pool = getScopedQuestions(session.chapter, session.mode, session.levelFilter);
    if (!pool.length) return null;

    const { STATE, getRecord } = TAX_APP.Storage;
    const turn = STATE.turnCount || 0;
    const nowMs = Date.now();
    const poolIds = new Set(pool.map(q => q.id));

    // 1. Flow Shield (anti-tilt): after >= 2 consecutive mistakes, serve 1 confidence-builder Mức 1-2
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
      let score = 0;

      const weakConcept = Concepts.getTopWeakConcept(q);
      const conceptBoost = weakConcept.weight > 0 ? Math.min(36, weakConcept.weight * 13) : 0;

      const targetBeta = IRT.thetaToTargetBeta(chTheta[q.chapter] ?? IRT.getEffectiveTheta(session.chapter));
      const eloScore = Math.max(0, 28 - Math.abs(q.level - targetBeta) * 10);
      const coverageBonus = session.chapter === 0 ? (1 - (chSeenRatio[q.chapter] || 0)) * 10 : 0;
      const leechBoost = Math.min(18, (r.lapses || 0) * 6);

      let diversityPenalty = 0;
      if (session.chapter === 0 && lastQ && q.chapter === lastQ.chapter) diversityPenalty += 14;
      if (lastQ && prevQ && q.level === lastQ.level && q.level === prevQ.level) diversityPenalty += 8;
      if (lastConcepts && Concepts.getQuestionConcepts(q).some(t => lastConcepts.has(t))) diversityPenalty += 7;

      const retrievability = IRT.getRetrievability(r, turn, nowMs);
      const forgettingUrgency = r.attempts > 0 ? (1 - retrievability) * 42 : 0;

      if (r.attempts === 0) {
        score = 96 + (session.levelFilter === "auto" ? eloScore * 0.78 : 16) + conceptBoost + coverageBonus;
      } else if (r.lastResult === false && turn >= r.dueTurn) {
        const turnsSince = Math.max(1, turn - (r.lastAnsweredTurn || 0));
        score = 120 + (55 - r.mastery) + Math.min(22, turnsSince * 1.2) + leechBoost + conceptBoost * 0.4;
      } else if ((r.dueTurn > 0 && turn >= r.dueTurn) || retrievability < 0.45) {
        const overdueTurns = Math.min(45, Math.max(0, turn - r.dueTurn));
        if (r.mastery >= 85 && retrievability >= 0.45) {
          score = 54 + overdueTurns * 0.45 + forgettingUrgency * 0.35 + conceptBoost * 0.25;
        } else {
          score = 72 + Math.min(22, overdueTurns * 0.45) + (85 - r.mastery) * 0.22 + forgettingUrgency * 0.65 + leechBoost + conceptBoost * 0.25;
        }
      } else if (r.lastResult === false) {
        score = 26 + leechBoost * 0.5 + conceptBoost * 0.2;
      } else {
        score = Math.max(4, 34 - r.mastery * 0.3) + eloScore * 0.28 + forgettingUrgency * 0.4 + conceptBoost * 0.35;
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
    const { getRecord } = TAX_APP.Storage;
    const weak = pool.filter(q => {
      const r = getRecord(q.id);
      return r.attempts > 0 && (r.lastResult === false || r.mastery < 70);
    });
    if (!weak.length) return null;

    const recentSet = new Set(session.recentIds.slice(-Math.max(1, weak.length - 1)));
    let candidates = weak.filter(q => !recentSet.has(q.id));
    if (!candidates.length) candidates = weak;
    candidates.sort((a, b) => getRecord(a.id).mastery - getRecord(b.id).mastery);
    return { q: candidates[0] };
  }

  function buildExamItems(chapterId, totalCount) {
    const questions = TAX_APP.QUESTIONS;
    const scope = chapterId === 0 ? questions : questions.filter(q => q.chapter === chapterId);
    const count = Math.min(totalCount || 20, scope.length);
    const byLv = { 1: [], 2: [], 3: [], 4: [] };

    scope.forEach(q => byLv[q.level].push(q));
    [1, 2, 3, 4].forEach(lv => {
      byLv[lv] = shuffleArray(byLv[lv]);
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

  // Keep TAX_APP.Engine facade clean and familiar
  TAX_APP.Engine = {
    LEVEL_META: IRT.LEVEL_META,
    EXPECTED_MS: IRT.EXPECTED_MS,
    getScopedQuestions,
    getLevelMastery,
    getAdaptiveTargetLevel: IRT.getAdaptiveTargetLevel,
    shuffleOptions,
    recordAnswer,
    pickNextSmartQuestion,
    pickNextLadderQuestion,
    pickNextWeakQuestion,
    buildExamItems
  };
})(window);
