/**
 * Closed-loop automated verification suite for On Luyen Thue 2025-2026.
 * Run: node tests/verify.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");

function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.name.endsWith(".js")) out.push(path.relative(ROOT, full).replace(/\\/g, "/"));
  }
  return out.sort();
}

// 1. Parse script order from index.html & syntax-check all JS files
const html = read("index.html");
const scriptSrcs = [...html.matchAll(/<script\s+defer\s+src="([^"?]+)(?:\?[^"]*)?"/g)].map(m => m[1]);
const allJsFiles = [...walkJs(path.join(ROOT, "src/data")), ...walkJs(path.join(ROOT, "src/js"))];

for (const f of allJsFiles) {
  execFileSync(process.execPath, ["--check", path.join(ROOT, f)]);
}
const missingInHtml = allJsFiles.filter(f => !scriptSrcs.includes(f));
assert.strictEqual(missingInHtml.length, 0, "JS files not loaded in index.html: " + missingInHtml.join(", "));
const missingOnDisk = scriptSrcs.filter(f => !fs.existsSync(path.join(ROOT, f)));
assert.strictEqual(missingOnDisk.length, 0, "Missing scripts referenced in HTML: " + missingOnDisk.join(", "));
console.log(`[PASS] 1. Syntax & script manifest (${allJsFiles.length} JS files)`);

// 2. HTML structural balance & JS DOM ID integrity
for (const tag of ["div", "section", "header", "footer", "main", "nav"]) {
  const opens = (html.match(new RegExp(`<${tag}(\\s|>)`, "g")) || []).length;
  const closes = (html.match(new RegExp(`</${tag}>`, "g")) || []).length;
  assert.strictEqual(opens, closes, `Unbalanced <${tag}>: ${opens} vs ${closes}`);
}
const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
const dynamicIds = new Set([
  "examTimer", "btnBackSmart", "btnNext", "btnRetake", "btnRetryMissed", "btnPrevEx", "btnNextEx",
  "btnSubmitExam", "browseSearchInput", "browseCount", "browseList", "btnClearBrowseSearch"
]);
const appSources = scriptSrcs.filter(f => f.startsWith("src/js/")).map(read).join("\n");
const usedIds = [...new Set([...appSources.matchAll(/getElementById\("([^"]+)"\)/g)].map(m => m[1]))];
const missingIds = usedIds.filter(id => !htmlIds.has(id) && !dynamicIds.has(id));
assert.strictEqual(missingIds.length, 0, "Missing DOM IDs: " + missingIds.join(", "));
console.log(`[PASS] 2. HTML tag balance & DOM IDs (${usedIds.length} checked, 0 missing)`);

// 3. Zero dead CSS classes & unused CSS tokens
const actualCss = fs.readdirSync(path.join(ROOT, "src/css")).filter(f => f.endsWith(".css")).map(f => "src/css/" + f);
const allCss = actualCss.map(read).join("\n");
const definedClasses = new Set([...allCss.matchAll(/\.([a-zA-Z_][a-zA-Z0-9_-]*)/g)].map(m => m[1]).filter(c => !/^\d/.test(c)));
const allHtmlJs = html + "\n" + appSources;
const dynamicClasses = new Set(["is-error"]); // constructed via `is-${type}` in core/ui.js
const unusedClasses = [...definedClasses].filter(
  cls => !dynamicClasses.has(cls) && !new RegExp(`(?<![a-zA-Z0-9_-])${cls}(?![a-zA-Z0-9_-])`).test(allHtmlJs)
);
assert.strictEqual(unusedClasses.length, 0, "Unused CSS classes: " + unusedClasses.join(", "));

const tokensCss = read("src/css/tokens.css");
const nonTokenCss = actualCss.filter(f => !f.endsWith("tokens.css")).map(read).join("\n");
const tokenVars = [...new Set([...tokensCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map(m => m[1]))];
const unusedVars = tokenVars.filter(v => !(nonTokenCss + "\n" + allHtmlJs).includes(v));
assert.strictEqual(unusedVars.length, 0, "Unused CSS tokens: " + unusedVars.join(", "));
console.log(`[PASS] 3. CSS hygiene (0 unused classes, 0 unused tokens)`);

// 4. Boot full app in VM sandbox (exact script load order from index.html)
const store = {};
const els = {};
const mkEl = id => (els[id] = els[id] || {
  id, hidden: false, innerHTML: "", textContent: "", value: "", className: "", style: {}, dataset: {},
  _handlers: {},
  classList: {
    _s: new Set(),
    add(...a) { a.forEach(x => this._s.add(x)); },
    remove(...a) { a.forEach(x => this._s.delete(x)); },
    contains(x) { return this._s.has(x); },
    toggle(x, f) { if (f === undefined) { this._s.has(x) ? this._s.delete(x) : this._s.add(x); } else { f ? this._s.add(x) : this._s.delete(x); } }
  },
  setAttribute() {}, getAttribute() { return ""; },
  addEventListener(ev, fn) { (this._handlers[ev] = this._handlers[ev] || []).push(fn); },
  querySelectorAll() { return []; }, querySelector() { return null; },
  focus() {}, scrollIntoView() {}, offsetWidth: 0
});
htmlIds.forEach(mkEl);

const winListeners = {};
const docListeners = {};
const ctx = {
  window: {
    localStorage: {
      getItem: k => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); }
    },
    history: { pushState() {}, back() { (winListeners.popstate || []).forEach(fn => fn()); } },
    navigator: { vibrate() {} },
    addEventListener(ev, fn) { (winListeners[ev] = winListeners[ev] || []).push(fn); },
    scrollTo() {}
  },
  document: {
    readyState: "complete",
    activeElement: null,
    documentElement: { setAttribute() {} },
    getElementById: id => mkEl(id),
    querySelectorAll() { return []; },
    querySelector() { return null; },
    addEventListener(ev, fn) { (docListeners[ev] = docListeners[ev] || []).push(fn); }
  },
  setInterval: () => 1, clearInterval() {}, setTimeout, clearTimeout,
  Date, Math, JSON, Set, Map, Object, Array, Number, String, Boolean, Error, RegExp, Promise, console
};
vm.createContext(ctx);
for (const src of scriptSrcs) {
  vm.runInContext(read(src), ctx, { filename: src });
}

const TAX = ctx.window.TAX_APP;
const { Storage: S, Engine: E, IRT, Concepts, Diagnostics: D, UI, App, QUESTIONS: qs } = TAX;

// 5. Data integrity & zero textbook citations
const check = D.runIntegrityCheck();
assert.strictEqual(check.ok, true, "Integrity issues: " + check.issues.join("; "));
const citeRe = /mục\s*\d|trang\s*\d|slide\s*\d|chương\s*[1-6]|tài liệu|giáo trình|bài giảng|phụ lục/i;
assert.strictEqual(qs.filter(q => citeRe.test(q.q)).length, 0, "Found textbook citation in question stem");
assert.strictEqual(qs.length, 240);
console.log("[PASS] 4. Data integrity (240 questions, 0 issues, 0 textbook citations)");

  // 6. Diagnostics closed-loop self-healing test (including stabilityHours & diffBias)
  S.STATE.totalAnswered = 5;
  S.STATE.totalCorrect = 99; // corrupted!
  S.STATE.theta["0"] = NaN;  // corrupted!
  S.STATE.records["BAD"] = "oops"; // corrupted!
  S.STATE.records["C1_01"] = { attempts: 1, correct: 5, mastery: 500, stabilityHours: 99999, diffBias: -5 }; // corrupted!
  const heal = D.runIntegrityCheck();
  assert(heal.healed.length >= 4, "Expected >= 4 auto-healed entries, got " + heal.healed.length);
  assert.strictEqual(S.STATE.totalCorrect, 5);
  assert.strictEqual(S.STATE.theta["0"], 1.6);
  assert.strictEqual(S.STATE.records["BAD"], undefined);
  assert.strictEqual(S.STATE.records["C1_01"].correct, 1);
  assert.strictEqual(S.STATE.records["C1_01"].mastery, 100);
  assert.strictEqual(S.STATE.records["C1_01"].stabilityHours, 4320);
  assert.strictEqual(S.STATE.records["C1_01"].diffBias, -0.8);
  D.clearLogs();
  console.log(`[PASS] 5. Diagnostics self-healing (${heal.healed.length} corrupt fields repaired)`);

// 7. Custom Confirm Dialog & Toast test
(async () => {
  const pCancel = UI.confirm({ title: "T", message: "M", danger: true });
  assert.strictEqual(UI.isConfirmOpen(), true);
  UI.closeConfirm(false);
  assert.strictEqual(await pCancel, false);

  const pOk = UI.confirm({ title: "T", message: "M" });
  els.confirmOkBtn._handlers.click.forEach(fn => fn());
  assert.strictEqual(await pOk, true);
  UI.toast("OK toast");
  assert(els.appToast.className.includes("is-visible"));
  console.log("[PASS] 6. Custom confirm dialog (Promise) & toast");

  // 8. Adaptive Engine invariants (3PL IRT + Fisher Info + FSRS + Slip + Transfer + Weak + Exam)
  // 8a. Fisher Information peaks near productive challenge (strictly above extremes)
  const iPeak = IRT.fisherInformation(2.3, 2.0);
  const iTooEasy = IRT.fisherInformation(4.2, 1.5);
  const iTooHard = IRT.fisherInformation(1.0, 3.8);
  assert(iPeak > iTooEasy * 3 && iPeak > iTooHard * 3, `Fisher info wrong: peak=${iPeak}, easy=${iTooEasy}, hard=${iTooHard}`);

  // 8b. FSRS-lite desirable difficulty: recall at R=0.55 grows stability MORE than recall at R=0.98
  const baseRec = { stabilityHours: 24, lapses: 0 };
  const sOptimal = IRT.updateStability(baseRec, true, 0.55, false, false, false);
  const sTooSoon = IRT.updateStability(baseRec, true, 0.98, false, false, false);
  assert(sOptimal > sTooSoon * 1.3, `Expected sOptimal (${sOptimal}) >> sTooSoon (${sTooSoon})`);

  // 8c. Slip detection: accidental hasty tap on mastered item vs genuine failure
  S.resetProgress();
  const qSlip = qs[2];
  E.recordAnswer(qSlip, true, 12000, null, null);
  E.recordAnswer(qSlip, true, 12000, null, null); // mastery >= 70, streak >= 2
  const beforeSlip = S.getRecord(qSlip.id);
  const slipRes = E.recordAnswer(qSlip, false, 900, null, null); // hasty < 2s -> SLIP
  const afterSlip = S.getRecord(qSlip.id);
  assert.strictEqual(slipRes.isSlip, true, "Expected isSlip=true");
  assert.strictEqual(afterSlip.lapses, 0, "Slip must NOT increment lapses");
  assert.strictEqual(afterSlip.mastery, beforeSlip.mastery - 10, "Slip penalty should be -10");
  assert(afterSlip.stabilityHours >= beforeSlip.stabilityHours * 0.74, "Slip should retain >= 75% stability");

  // 8d. Personalized diffBias (effectiveBeta rises on real failure, drops on success)
  S.resetProgress();
  const qBias = qs[3];
  const initBeta = IRT.getEffectiveBeta(qBias.level, S.getRecord(qBias.id));
  E.recordAnswer(qBias, false, 15000, null, null);
  const hardBeta = IRT.getEffectiveBeta(qBias.level, S.getRecord(qBias.id));
  assert(hardBeta > initBeta, "Real wrong should increase effectiveBeta");

  // 8e. Cross-chapter concept transfer bonus
  S.resetProgress();
  const kptq = qs.filter(q => Concepts.getQuestionConcepts(q).includes("khu phi thuế quan"));
  const qChA = kptq[0];
  const qSameCh = kptq.find(q => q.chapter === qChA.chapter && q.id !== qChA.id);
  const qDiffCh = kptq.find(q => q.chapter !== qChA.chapter);
  assert(qSameCh && qDiffCh, "Expected cross-chapter khu phi thuế quan items");
  E.recordAnswer(qChA, false, 12000, null, null);
  const sameBonus = Concepts.getTransferBonus(qSameCh, qChA);
  const crossBonus = Concepts.getTransferBonus(qDiffCh, qChA);
  assert(crossBonus > sameBonus, `Cross-chapter transfer bonus (${crossBonus}) should exceed same-chapter (${sameBonus})`);

  // 8f. 3PL IRT calibration bounds
  S.resetProgress();
  qs.filter(q => q.level === 4).slice(0, 12).forEach(q => E.recordAnswer(q, true, 30000, null, null));
  assert(S.getTheta(0) > 2.5 && S.getTheta(0) <= 4.2);

  // 8g. Leech/lapse tracking shortens gapTurns
  S.resetProgress();
  E.recordAnswer(qs[0], true, 10000, null, null);
  E.recordAnswer(qs[0], false, 10000, null, null);
  E.recordAnswer(qs[0], true, 10000, null, null);
  const gL = S.getRecord(qs[0].id).gapTurns;
  E.recordAnswer(qs[1], true, 10000, null, null);
  E.recordAnswer(qs[1], true, 10000, null, null);
  assert(gL < S.getRecord(qs[1].id).gapTurns);

  // 8h. Weak question picker works cleanly & rotates
  S.resetProgress();
  [qs[10], qs[11], qs[12]].forEach(q => E.recordAnswer(q, false, 10000, null, null));
  const wSess = { chapter: 0, mode: "weak", levelFilter: "auto", recentIds: [], recentQuestions: [] };
  const w1 = E.pickNextWeakQuestion(wSess);
  wSess.recentIds.push(w1.q.id);
  const w2 = E.pickNextWeakQuestion(wSess);
  assert(w1.q.id !== w2.q.id, "Weak picker should rotate instead of repeating same item");

  // 8i. Weighted balanced exams: strictly 3-4 items per chapter AND favors stale/lapsed items
  S.resetProgress();
  const now = Date.now();
  const staleIds = new Set();
  TAX.CHAPTERS.forEach(c => {
    qs.filter(q => q.chapter === c.id).slice(0, 3).forEach(q => staleIds.add(q.id));
  });
  qs.forEach(q => {
    const isStale = staleIds.has(q.id);
    S.STATE.records[q.id] = {
      attempts: 3, correct: 3, streak: 3, lapses: isStale ? 3 : 0,
      stabilityHours: isStale ? 6 : 500, diffBias: 0,
      gapTurns: 100, dueTurn: 500, mastery: isStale ? 40 : 95,
      lastResult: true, lastAnsweredAt: isStale ? now - 20 * 24 * 3600000 : now, lastAnsweredTurn: 1
    };
  });
  let weakHits = 0;
  for (let t = 0; t < 100; t++) {
    const ex = E.buildExamItems(0, 20);
    assert.strictEqual(ex.length, 20);
    const byCh = {};
    ex.forEach(x => {
      byCh[x.q.chapter] = (byCh[x.q.chapter] || 0) + 1;
      if (staleIds.has(x.q.id)) weakHits++;
    });
    assert.strictEqual(Object.keys(byCh).length, 6);
    const vals = Object.values(byCh);
    assert(Math.min(...vals) >= 3 && Math.max(...vals) <= 4);
  }
  // All 18 stale items are in Mức 1, which has 5 slots/exam -> max theoretical hits = 500/2000 (random baseline ~150)
  assert(weakHits >= 480, `Expected stale/lapsed items to dominate Mức 1 exam slots, got ${weakHits}/500`);
  console.log(`[PASS] 7. Adaptive engine (Fisher Info, FSRS, Slip, diffBias, Transfer, Weak rotation, 100 balanced exams, staleHits=${weakHits}/2000)`);

  // 8j. Bayesian SE(θ) shrinks as informative items are answered
  S.resetProgress();
  const seStart = IRT.getThetaSE(0);
  qs.filter(q => q.level === 2).slice(0, 12).forEach(q => E.recordAnswer(q, true, 15000, null, null));
  const seAfter = IRT.getThetaSE(0);
  assert(seAfter < seStart * 0.7, `SE(θ) should shrink substantially: start=${seStart}, after=${seAfter}`);

  // 8k. Automatic Concept Co-Occurrence Graph builds & propagates weakness to neighbors
  S.resetProgress();
  const coGraph = Concepts.getCoOccurrenceGraph();
  const edgeKeys = Object.keys(coGraph);
  assert(edgeKeys.length >= 6, "Expected >= 6 concept nodes with co-occurrence edges, got " + edgeKeys.length);
  const seedTag = edgeKeys[0];
  const neighborTag = coGraph[seedTag][0].tag;
  const seedQ = qs.find(q => {
    const t = Concepts.getQuestionConcepts(q);
    return t.includes(seedTag) && !t.includes(neighborTag);
  });
  if (seedQ) {
    Concepts.updateConceptWeakness(seedQ, false);
    assert((S.STATE.conceptWeakness[neighborTag] || 0) > 0, `Expected weakness propagation from ${seedTag} -> ${neighborTag}`);
  }

  // 8l. Personalized reading-speed baseline (rtRatioEma) adapts to fast vs slow learners
  S.resetProgress();
  for (let i = 0; i < 8; i++) IRT.updateReadingSpeed(2, 10000, true, false); // 0.4x of 25s
  const fastRatio = S.STATE.rtRatioEma;
  assert(fastRatio < 0.75, "Fast reader EMA should drop below 0.75, got " + fastRatio);
  S.resetProgress();
  for (let i = 0; i < 8; i++) IRT.updateReadingSpeed(2, 45000, true, false); // 1.8x of 25s
  const slowRatio = S.STATE.rtRatioEma;
  assert(slowRatio > 1.35, "Careful reader EMA should rise above 1.35, got " + slowRatio);

  // 8m. Exam Readiness is invariant to wall-clock time & sweep turns, drops honestly on misses
  S.resetProgress();
  const nowR = Date.now();
  S.STATE.turnCount = 10;
  qs.forEach(q => {
    S.STATE.records[q.id] = {
      attempts: 3, correct: 3, streak: 3, lapses: 0,
      stabilityHours: 48, diffBias: 0, gapTurns: 80, dueTurn: 500, mastery: 90,
      lastResult: true, lastAnsweredAt: nowR, lastAnsweredTurn: 10
    };
  });
  const readyFresh = E.getExamReadiness(0).readiness;
  qs.forEach(q => { S.STATE.records[q.id].lastAnsweredAt = nowR - 14 * 24 * 3600000; });
  const readyAfter14Days = E.getExamReadiness(0).readiness;
  assert.strictEqual(readyAfter14Days, readyFresh, `Readiness must NOT decay by wall-clock time: fresh=${readyFresh}, 14d=${readyAfter14Days}`);
  S.STATE.turnCount = 180;
  const readyAfterTurns = E.getExamReadiness(0).readiness;
  assert.strictEqual(readyAfterTurns, readyFresh, `Readiness must NOT crash as learner sweeps bank: fresh=${readyFresh}, t180=${readyAfterTurns}`);
  qs.forEach(q => { S.STATE.records[q.id].lastResult = false; });
  const readyAfterMiss = E.getExamReadiness(0).readiness;
  assert(readyAfterMiss < readyFresh * 0.65, `Readiness should drop honestly on recent misses: fresh=${readyFresh}, miss=${readyAfterMiss}`);

  // 8n. Diagnostics heals invalid rtRatioEma
  S.STATE.rtRatioEma = 99;
  D.runIntegrityCheck();
  assert.strictEqual(S.STATE.rtRatioEma, 1.0);
  D.clearLogs();
  console.log(`[PASS] 8. Next-gen intelligence (SE=${seStart}->${seAfter}, graphNodes=${edgeKeys.length}, RT=${fastRatio}/${slowRatio}, readiness=${readyFresh}% (14d=${readyAfter14Days}%, miss=${readyAfterMiss}%))`);

  // 9. Router & Views smoke test
  S.resetProgress();
  App.openMode("smart");
  assert.strictEqual(App.SESSION.view, "practice");
  assert(App.SESSION.currentCard);
  assert.strictEqual(els.btnToggleExplain.hidden, true);
  TAX.PracticeView.chooseOption(0);
  assert.strictEqual(els.btnToggleExplain.hidden, false);
  assert(!els.workspace.innerHTML.includes("quiz-explain-zone"));
  TAX.PracticeView.toggleExplain();
  assert(els.workspace.innerHTML.includes("quiz-explain-zone"));
  await App.popScreen(false, false);
  assert.strictEqual(App.SESSION.view, "home");

  App.openStats();
  assert.strictEqual(App.SESSION.view, "stats");
  await App.popScreen(false, false);

  App.openMode("browse");
  assert.strictEqual(App.SESSION.view, "practice");
  await App.popScreen(false, false);

  App.openMode("exam");
  assert.strictEqual(App.SESSION.exam.items.length, 20);
  // Pop with skipGuard=true (since dialog tested above)
  await App.popScreen(false, true);
  assert.strictEqual(App.SESSION.view, "home");

  console.log("[PASS] 9. Router & all 5 views smoke test");
  console.log("\nALL CLOSED-LOOP VERIFICATION CHECKS PASSED!");
  process.exit(0);
})().catch(err => {
  console.error("VERIFY FAILED:", err);
  process.exit(1);
});
