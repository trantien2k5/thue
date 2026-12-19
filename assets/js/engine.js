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

  // Cross-chapter Vietnamese tax concept patterns for Concept Graph linking
  const CONCEPT_RULES = [
    { tag: "lịch sử & bản chất thuế", re: /lịch sử|phong kiến|thuế thân|thuế điền|1975|1990|đặc tính|đặc điểm|tính chất|khái niệm|không tương thích|trực thu|gián thu|chức năng|vai trò|cơ sở thuế|thẩm quyền|yếu tố của một luật|bản chất/i },
    { tag: "quản lý & xử phạt thuế", re: /cục thuế|quản lý thuế|hóa đơn điện tử|chứng từ điện tử|quyền của người nộp|nguyên tắc quản lý|quản lý rủi ro|giao dịch độc lập|thuế tối thiểu|cưỡng chế|trốn thuế|thời hạn nộp|doanh nghiệp ưu tiên|chuyển phát nhanh|tạm hoãn xuất cảnh|kê khai/i },
    { tag: "khu phi thuế quan", re: /khu phi thuế quan|doanh nghiệp chế xuất|dncx|khu chế xuất/i },
    { tag: "ngưỡng 5 triệu không tiền mặt", re: /5 triệu|5\.000\.000|không dùng tiền mặt|chuyển khoản|tiền mặt/i },
    { tag: "ngưỡng 1 tỷ đồng", re: /1 tỷ|01 tỷ/i },
    { tag: "ngưỡng 100 triệu đồng", re: /100 triệu|100\.000\.000/i },
    { tag: "giá FOB / CIF", re: /\bfob\b|\bcif\b|cửa khẩu/i },
    { tag: "khấu trừ & hoàn thuế", re: /khấu trừ|hoàn thuế|300 triệu/i },
    { tag: "miễn giảm & không chịu thuế", re: /không chịu thuế|miễn thuế|giảm thuế|thiên tai|hỏa hoạn|tổn thất|bệnh hiểm nghèo/i },
    { tag: "chuyển lỗ 5 năm", re: /chuyển lỗ|kết chuyển lỗ|lỗ lũy kế/i },
    { tag: "giảm trừ gia cảnh & phụ thuộc", re: /giảm trừ|15,5|15\.500|6,2|6\.200|phụ thuộc|y tế|giáo dục/i },
    { tag: "biểu thuế lũy tiến", re: /lũy tiến|5 bậc|từng phần/i },
    { tag: "xe ô tô & vận tải", re: /ô tô|1,6 tỷ|24 chỗ|15 chỗ|mô tô/i },
    { tag: "xuất khẩu & tái nhập/tái xuất", re: /xuất khẩu|tái nhập|tái xuất|tạm nhập/i },
    { tag: "TMĐT & nền tảng số", re: /thương mại điện tử|nền tảng số|tài sản số|vàng miếng/i },
    { tag: "hàng hóa & dịch vụ TTĐB đặc thù", re: /điều hòa|nước giải khát|rượu|bia|thuốc lá|dịch vụ chịu thuế|chịu ttđb|người nộp thuế ttđb/i },
    { tag: "giá tính thuế & thời điểm", re: /giá tính thuế|thời điểm xác định|thời điểm ghi nhận|thời điểm tính|trả góp|trả chậm|khuyến mại|biếu tặng|nội bộ|gia công|đã bao gồm thuế|hợp tác kinh doanh|tỷ lệ %/i },
    { tag: "chi phí được trừ & khấu hao", re: /không được trừ|được trừ|khấu hao|tscđ|khoa học và công nghệ|kh&cn|dự phòng|tiền lương|tiền thưởng|phúc lợi/i },
    { tag: "thu nhập chịu thuế & tính thuế", re: /thu nhập chịu thuế|thu nhập tính thuế|thu nhập khác|trúng thưởng|vé số|lợi tức|chủ dntn|dầu khí|tài nguyên quý/i },
    { tag: "chuyển nhượng BĐS & vốn", re: /chuyển nhượng|đầu tư vốn|chứng khoán|vốn góp|đồng sở hữu|cá nhân cư trú|cơ sở thường trú/i },
    { tag: "phương pháp tính & thuế suất", re: /phương pháp tính|thuế suất|3 loại thuế suất|mức thuế|phân bón/i }
  ];

  const _tagCache = {};

  function getQuestionConcepts(q) {
    if (_tagCache[q.id]) return _tagCache[q.id];
    // Match against topic + question text to avoid linking unrelated questions by shared law citations in explain
    const hay = `${q.topic} ${q.q}`;
    const tags = [];
    for (const rule of CONCEPT_RULES) {
      if (rule.re.test(hay)) tags.push(rule.tag);
    }
    if (!tags.length) tags.push(`ch${q.chapter}_core`);
    _tagCache[q.id] = tags;
    return tags;
  }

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

  // Dynamic Elo-based difficulty descriptor for UI & adaptive scoring
  function getAdaptiveTargetLevel(chapterId) {
    const theta = TAX_APP.Storage.getTheta(chapterId);
    const tStr = theta.toFixed(1);
    if (theta < 1.85) return { theta, targetBeta: 1.5, label: `Nền tảng (θ=${tStr})` };
    if (theta < 2.55) return { theta, targetBeta: 2.3, label: `Thông hiểu (θ=${tStr})` };
    if (theta < 3.25) return { theta, targetBeta: 3.1, label: `Vận dụng (θ=${tStr})` };
    return { theta, targetBeta: 3.7, label: `Chuyên sâu (θ=${tStr})` };
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function shuffleOptions(q) {
    const indexed = shuffleArray(q.options.map((text, idx) => ({ text, isRight: idx === q.answer })));
    return {
      shuffledOpts: indexed.map(x => x.text),
      correctIdx: indexed.findIndex(x => x.isRight)
    };
  }

  function logisticProb(theta, beta) {
    return 1 / (1 + Math.exp(-1.15 * (theta - beta)));
  }

  function updateElo(chapterId, level, isCorrect, isGuess) {
    const { getTheta, setTheta } = TAX_APP.Storage;
    const actual = isCorrect ? 1 : 0;
    const kBase = isGuess && isCorrect ? 0.14 : 0.36;

    [0, chapterId].forEach(scopeId => {
      const th = getTheta(scopeId);
      const p = logisticProb(th, level);
      setTheta(scopeId, th + kBase * (actual - p));
    });
  }

  function updateConceptWeakness(q, isCorrect) {
    const { STATE } = TAX_APP.Storage;
    const tags = getQuestionConcepts(q);
    tags.forEach(tag => {
      const cur = STATE.conceptWeakness[tag] || 0;
      if (isCorrect) {
        const next = Math.max(0, +(cur * 0.62 - 0.15).toFixed(2));
        if (next === 0) delete STATE.conceptWeakness[tag];
        else STATE.conceptWeakness[tag] = next;
      } else {
        STATE.conceptWeakness[tag] = Math.min(5, +(cur + 1.2).toFixed(2));
      }
    });
  }

  function getTopWeakConcept(q) {
    const { STATE } = TAX_APP.Storage;
    const tags = getQuestionConcepts(q);
    let bestTag = null;
    let bestScore = 0;
    for (const tag of tags) {
      const w = STATE.conceptWeakness[tag] || 0;
      if (w > bestScore) {
        bestScore = w;
        bestTag = tag;
      }
    }
    return { tag: bestTag, weight: bestScore };
  }

  function recordAnswer(q, isCorrect, elapsedMs, requeueQueue, sessionState) {
    const { STATE, getRecord, saveState } = TAX_APP.Storage;
    const r = getRecord(q.id);
    const now = Date.now();
    STATE.turnCount = (STATE.turnCount || 0) + 1;
    const turn = STATE.turnCount;

    const expMs = EXPECTED_MS[q.level] || 30000;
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

      // Turn-based spacing for continuous grinding (36 -> 72 -> 144 -> 220 turns)
      const prevGap = r.gapTurns || 0;
      let nextGap = 36;
      if (prevGap === 0) nextGap = isGuess ? 10 : isSlow ? 18 : 36;
      else if (prevGap < 40) nextGap = isSlow ? 45 : 72;
      else if (prevGap < 80) nextGap = Math.round(prevGap * (isSlow ? 1.7 : 2.0));
      else nextGap = Math.min(220, Math.round(prevGap * 1.8));

      r.gapTurns = nextGap;
      r.dueTurn = turn + nextGap;
      r.lastResult = true;

      if (sessionState) sessionState.wrongStreak = 0;
    } else {
      r.streak = 0;
      r.mastery = Math.max(0, r.mastery - 30);
      r.gapTurns = 3;
      r.dueTurn = turn + 3;
      r.lastResult = false;

      if (sessionState) sessionState.wrongStreak = (sessionState.wrongStreak || 0) + 1;

      if (Array.isArray(requeueQueue)) {
        const exists = requeueQueue.find(x => x.id === q.id);
        const wrongCount = r.attempts - r.correct;
        // Back off slightly (3 -> 5 turns) only after repeated mistakes on this question
        const nextDelay = wrongCount >= 2 ? 5 : 3;
        const dueTurn = turn + nextDelay;
        if (!exists) requeueQueue.push({ id: q.id, dueTurn });
        else exists.dueTurn = dueTurn;
      }
    }

    updateElo(q.chapter, q.level, isCorrect, isGuess);
    updateConceptWeakness(q, isCorrect);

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
    const poolIds = new Set(pool.map(q => q.id));

    // 1. Flow Shield (anti-tilt): after >= 2 consecutive mistakes, serve 1 confidence-builder Mức 1-2
    // Prefer unseen Mức 1-2 first so Flow Shield both restores confidence AND advances syllabus coverage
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
        return { q: easyPool[0], reason: "Nhịp lấy lại tự tin" };
      }
    }

    // 2. Short-term mistake reinforcement (turn-based so switching tabs/views never eats countdown)
    const dueRequeue = session.requeueQueue.find(item => turn >= item.dueTurn && poolIds.has(item.id));
    if (dueRequeue) {
      session.requeueQueue = session.requeueQueue.filter(x => x.id !== dueRequeue.id);
      const q = pool.find(x => x.id === dueRequeue.id);
      if (q) return { q, reason: "Nhắc lại câu vừa sai" };
    }

    const recentLimit = pool.length <= 12
      ? Math.max(1, Math.floor(pool.length * 0.55))
      : Math.min(10, pool.length - 1);
    const recentSet = new Set(session.recentIds.slice(-recentLimit));
    let candidates = pool.filter(q => !recentSet.has(q.id));
    if (!candidates.length) candidates = pool;

    const adaptive = getAdaptiveTargetLevel(session.chapter);
    const targetBeta = adaptive.targetBeta;
    const lastQ = session.recentQuestions ? session.recentQuestions[session.recentQuestions.length - 1] : null;
    const prevQ = session.recentQuestions && session.recentQuestions.length >= 2
      ? session.recentQuestions[session.recentQuestions.length - 2]
      : null;

    const scored = candidates.map(q => {
      const r = getRecord(q.id);
      let score = 0;
      let reason = "Kiến thức mới";

      // Concept-Graph boost: prioritize other questions sharing a weak concept tag
      const weakConcept = getTopWeakConcept(q);
      const conceptBoost = weakConcept.weight > 0 ? Math.min(38, weakConcept.weight * 14) : 0;

      // Elo Flow Match: closer to targetBeta gets higher score (always leaves baseline room for unseen coverage)
      const eloDist = Math.abs(q.level - targetBeta);
      const eloScore = Math.max(0, 26 - eloDist * 9);

      // Interleaving diversity penalty when studying across all chapters
      let diversityPenalty = 0;
      if (session.chapter === 0 && lastQ && q.chapter === lastQ.chapter) {
        diversityPenalty += 14;
      }
      if (lastQ && prevQ && q.level === lastQ.level && q.level === prevQ.level) {
        diversityPenalty += 8;
      }

      if (r.attempts === 0) {
        score = 96 + (session.levelFilter === "auto" ? eloScore * 0.75 : 16) + conceptBoost;
        if (weakConcept.weight >= 1.0) {
          reason = `Luyện cùng bẫy: ${weakConcept.tag}`;
        } else if (q.level >= 3) {
          reason = `Thử thách Mức ${q.level} (θ=${adaptive.theta.toFixed(1)})`;
        } else {
          reason = `Vùng năng lực (θ=${adaptive.theta.toFixed(1)})`;
        }
      } else if (r.lastResult === false || (r.mastery < 50 && turn >= r.dueTurn)) {
        const turnsSince = Math.max(1, turn - (r.lastAnsweredTurn || 0));
        score = 118 + (55 - r.mastery) + Math.min(20, turnsSince * 1.2) + conceptBoost * 0.4;
        reason = "Củng cố câu yếu";
      } else if (r.dueTurn > 0 && turn >= r.dueTurn) {
        const overdueTurns = Math.min(45, turn - r.dueTurn);
        if (r.mastery >= 85) {
          // Already well-mastered: low review urgency so unseen syllabus questions keep advancing
          score = 52 + overdueTurns * 0.45 + conceptBoost * 0.3;
          reason = `Ôn giữ nhớ (${r.gapTurns} câu trước)`;
        } else {
          // Still consolidating (50..84%): smoothly interleaves reviews without starving unseen syllabus questions
          score = 70 + Math.min(22, overdueTurns * 0.45) + (85 - r.mastery) * 0.22 + conceptBoost * 0.25;
          reason = `Đến lượt ôn lại (${r.gapTurns} câu trước)`;
        }
      } else {
        score = Math.max(4, 38 - r.mastery * 0.32) + eloScore * 0.3 + conceptBoost * 0.4;
        reason = weakConcept.weight >= 1.0 ? `Củng cố: ${weakConcept.tag}` : "Ôn mở rộng";
      }

      score = score - diversityPenalty + Math.random() * 8;
      return { q, score, reason };
    });

    scored.sort((a, b) => b.score - a.score);
    return { q: scored[0].q, reason: scored[0].reason };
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
    if (idx === -1) {
      idx = pool.findIndex(q => getRecord(q.id).mastery < 70);
    }
    if (idx === -1) {
      idx = session.ladderIndex % pool.length;
      session.ladderIndex += 1;
    }
    const q = pool[idx];
    return { q, reason: `Lộ trình Dễ → Khó (Mức ${q.level}: ${LEVEL_META[q.level].name})` };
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
    const q = candidates[0];
    const r = getRecord(q.id);
    return { q, reason: `Thành thạo ${r.mastery}% • Sai ${r.attempts - r.correct}/${r.attempts} lần` };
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
    const targets = {
      1: Math.round(count * 0.25),
      2: Math.round(count * 0.3),
      3: Math.round(count * 0.25),
      4: count
    };

    for (let lv = 1; lv <= 4; lv++) {
      let added = 0;
      while (selected.length < count && byLv[lv].length && added < targets[lv]) {
        selected.push(byLv[lv].pop());
        added += 1;
      }
    }

    const rest = shuffleArray([...byLv[1], ...byLv[2], ...byLv[3], ...byLv[4]]);
    while (selected.length < count && rest.length) selected.push(rest.pop());
    selected.sort((a, b) => a.level - b.level);

    return selected.map(q => {
      const { shuffledOpts, correctIdx } = shuffleOptions(q);
      return { q, shuffledOpts, correctIdx, chosenIdx: -1 };
    });
  }

  TAX_APP.Engine = {
    LEVEL_META,
    EXPECTED_MS,
    getQuestionConcepts,
    getScopedQuestions,
    getLevelMastery,
    getAdaptiveTargetLevel,
    shuffleArray,
    shuffleOptions,
    recordAnswer,
    pickNextSmartQuestion,
    pickNextLadderQuestion,
    pickNextWeakQuestion,
    buildExamItems
  };
})(window);
