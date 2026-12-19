(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;

  const SCREEN_IDS = {
    home: "homeView",
    scope: "scopeView",
    stats: "statsView",
    practice: "practiceView"
  };

  const SESSION = {
    view: "home", // "home" | "scope" | "stats" | "practice"
    stack: ["home"],
    chapter: 0,
    mode: "smart",
    levelFilter: "auto",
    recentIds: [],
    recentQuestions: [],
    requeueQueue: [],
    wrongStreak: 0,
    currentCard: null,
    ladderIndex: 0,
    exam: null,
    browseSearch: "",
    scopeDraft: null
  };

  let _historyDepth = 0;
  let _ignoreNextPop = false;
  const _onShowHandlers = {};

  function onShow(screenName, fn) {
    _onShowHandlers[screenName] = fn;
  }

  function safePushHistory(screenName) {
    try {
      if (global.history && typeof global.history.pushState === "function") {
        global.history.pushState({ screen: screenName, depth: SESSION.stack.length - 1 }, "");
        _historyDepth += 1;
      }
    } catch (err) {
      // Ignore history API restrictions on some file:// environments
    }
  }

  function safeHistoryBack() {
    if (_historyDepth <= 0) return;
    try {
      if (global.history && typeof global.history.back === "function") {
        _historyDepth -= 1;
        _ignoreNextPop = true;
        global.history.back();
      }
    } catch (err) {
      _ignoreNextPop = false;
    }
  }

  function showScreen(screenName, direction) {
    SESSION.view = screenName;
    Object.entries(SCREEN_IDS).forEach(([key, domId]) => {
      const el = document.getElementById(domId);
      if (!el) return;
      const active = key === screenName;
      el.hidden = !active;
      el.classList.remove("nav-enter-forward", "nav-enter-back");
      if (active && direction) {
        void el.offsetWidth;
        el.classList.add(direction === "forward" ? "nav-enter-forward" : "nav-enter-back");
      }
    });
    if (global.scrollTo) global.scrollTo(0, 0);
    if (typeof _onShowHandlers[screenName] === "function") {
      _onShowHandlers[screenName]();
    }
  }

  function pushScreen(screenName) {
    if (SESSION.stack[SESSION.stack.length - 1] === screenName) {
      showScreen(screenName, null);
      return;
    }
    SESSION.stack.push(screenName);
    safePushHistory(screenName);
    showScreen(screenName, "forward");
  }

  async function canLeaveCurrentScreen() {
    if (SESSION.view === "practice" && SESSION.mode === "exam" && SESSION.exam && !SESSION.exam.submitted) {
      const ok = await TAX_APP.UI.confirm({
        title: "Thoát bài thi thử?",
        message: "Bài thi thử đang chạy và chưa được nộp. Nếu thoát, tiến độ bài thi hiện tại sẽ bị hủy.",
        confirmText: "Thoát bài thi",
        cancelText: "Làm tiếp",
        danger: true
      });
      if (!ok) return false;
      if (SESSION.exam.timerId) clearInterval(SESSION.exam.timerId);
      SESSION.exam = null;
    }
    return true;
  }

  async function popScreen(fromPopState, skipGuard) {
    if (SESSION.stack.length <= 1) return false;
    if (!skipGuard) {
      const allowed = await canLeaveCurrentScreen();
      if (!allowed) {
        if (fromPopState) safePushHistory(SESSION.view);
        return false;
      }
    }
    if (SESSION.view === "scope") {
      SESSION.scopeDraft = null;
    }
    SESSION.stack.pop();
    const target = SESSION.stack[SESSION.stack.length - 1] || "home";
    showScreen(target, "back");
    if (fromPopState) {
      _historyDepth = Math.max(0, _historyDepth - 1);
    } else {
      safeHistoryBack();
    }
    return true;
  }

  function bindRouter() {
    global.addEventListener("popstate", () => {
      if (_ignoreNextPop) {
        _ignoreNextPop = false;
        return;
      }
      if (SESSION.stack.length > 1) {
        popScreen(true, false);
      }
    });
  }

  TAX_APP.Router = {
    SESSION,
    onShow,
    showScreen,
    pushScreen,
    popScreen,
    bindRouter
  };
})(window);
