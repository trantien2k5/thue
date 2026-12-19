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
const allJsFiles = [...walkJs(path.join(ROOT, "data")), ...walkJs(path.join(ROOT, "assets/js"))];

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
  "examTimer", "btnBackSmart", "btnNext", "btnRetake", "btnPrevEx", "btnNextEx",
  "btnSubmitExam", "browseSearchInput", "browseCount", "browseList", "btnClearBrowseSearch"
]);
const appSources = scriptSrcs.filter(f => f.startsWith("assets/js/")).map(read).join("\n");
const usedIds = [...new Set([...appSources.matchAll(/getElementById\("([^"]+)"\)/g)].map(m => m[1]))];
const missingIds = usedIds.filter(id => !htmlIds.has(id) && !dynamicIds.has(id));
assert.strictEqual(missingIds.length, 0, "Missing DOM IDs: " + missingIds.join(", "));
console.log(`[PASS] 2. HTML tag balance & DOM IDs (${usedIds.length} checked, 0 missing)`);

// 3. Zero dead CSS classes & unused CSS tokens
const cssFiles = walkJs(path.join(ROOT, "assets/css")).filter(() => false);
const actualCss = fs.readdirSync(path.join(ROOT, "assets/css")).filter(f => f.endsWith(".css")).map(f => "assets/css/" + f);
const allCss = actualCss.map(read).join("\n");
const definedClasses = new Set([...allCss.matchAll(/\.([a-zA-Z_][a-zA-Z0-9_-]*)/g)].map(m => m[1]).filter(c => !/^\d/.test(c)));
const allHtmlJs = html + "\n" + appSources;
const dynamicClasses = new Set(["is-error"]); // constructed via `is-${type}` in core/ui.js
const unusedClasses = [...definedClasses].filter(
  cls => !dynamicClasses.has(cls) && !new RegExp(`(?<![a-zA-Z0-9_-])${cls}(?![a-zA-Z0-9_-])`).test(allHtmlJs)
);
assert.strictEqual(unusedClasses.length, 0, "Unused CSS classes: " + unusedClasses.join(", "));

const tokensCss = read("assets/css/tokens.css");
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
const { Storage: S, Engine: E, Diagnostics: D, UI, App, QUESTIONS: qs } = TAX;

// 5. Data integrity & zero textbook citations
const check = D.runIntegrityCheck();
assert.strictEqual(check.ok, true, "Integrity issues: " + check.issues.join("; "));
const citeRe = /mục\s*\d|trang\s*\d|slide\s*\d|chương\s*[1-6]|tài liệu|giáo trình|bài giảng|phụ lục/i;
assert.strictEqual(qs.filter(q => citeRe.test(q.q)).length, 0, "Found textbook citation in question stem");
assert.strictEqual(qs.length, 240);
console.log("[PASS] 4. Data integrity (240 questions, 0 issues, 0 textbook citations)");

// 6. Diagnostics closed-loop self-healing test
S.STATE.totalAnswered = 5;
S.STATE.totalCorrect = 99; // corrupted!
S.STATE.theta["0"] = NaN;  // corrupted!
S.STATE.records["BAD"] = "oops"; // corrupted!
S.STATE.records["C1_01"] = { attempts: 1, correct: 5, mastery: 500 }; // corrupted!
const heal = D.runIntegrityCheck();
assert(heal.healed.length >= 4, "Expected >= 4 auto-healed entries, got " + heal.healed.length);
assert.strictEqual(S.STATE.totalCorrect, 5);
assert.strictEqual(S.STATE.theta["0"], 1.6);
assert.strictEqual(S.STATE.records["BAD"], undefined);
assert.strictEqual(S.STATE.records["C1_01"].correct, 1);
assert.strictEqual(S.STATE.records["C1_01"].mastery, 100);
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

  // 8. Adaptive Engine invariants
  S.resetProgress();
  qs.filter(q => q.level === 4).slice(0, 12).forEach(q => E.recordAnswer(q, true, 30000, null, null));
  assert(S.getTheta(0) > 2.5 && S.getTheta(0) <= 4.2);

  S.resetProgress();
  E.recordAnswer(qs[0], true, 10000, null, null);
  E.recordAnswer(qs[0], false, 10000, null, null);
  E.recordAnswer(qs[0], true, 10000, null, null);
  const gL = S.getRecord(qs[0].id).gapTurns;
  E.recordAnswer(qs[1], true, 10000, null, null);
  E.recordAnswer(qs[1], true, 10000, null, null);
  assert(gL < S.getRecord(qs[1].id).gapTurns);

  for (let t = 0; t < 100; t++) {
    const ex = E.buildExamItems(0, 20);
    assert.strictEqual(ex.length, 20);
    const byCh = {};
    ex.forEach(x => { byCh[x.q.chapter] = (byCh[x.q.chapter] || 0) + 1; });
    assert.strictEqual(Object.keys(byCh).length, 6);
    const vals = Object.values(byCh);
    assert(Math.min(...vals) >= 3 && Math.max(...vals) <= 4);
  }
  console.log("[PASS] 7. Adaptive engine (3PL IRT, leech/lapse, 100 balanced exams)");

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

  console.log("[PASS] 8. Router & all 5 views smoke test");
  console.log("\nALL CLOSED-LOOP VERIFICATION CHECKS PASSED!");
  process.exit(0);
})().catch(err => {
  console.error("VERIFY FAILED:", err);
  process.exit(1);
});
