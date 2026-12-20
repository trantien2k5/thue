(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;

  const SCREEN_IDS = {
    home: "homeView",
    scope: "scopeView",
    stats: "statsView",
    settings: "settingsView",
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
    examReviewFilter: "all",
    retryIds: [],
    browseSearch: "",
    browseFilter: "all",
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

  function syncScrollHeader() {
    const scrolled = Number(global.scrollY || 0) > 6;
    document.querySelectorAll(".app-bar").forEach(bar => {
      bar.classList.toggle("is-scrolled", scrolled);
    });
  }

  function syncTabBar() {
    const tabBar = document.getElementById("bottomTabBar");
    let activeTab = null;
    if (SESSION.view === "home") activeTab = "home";
    else if (SESSION.view === "stats") activeTab = "stats";
    else if (SESSION.view === "practice" && SESSION.mode === "browse") activeTab = "browse";

    const show = activeTab !== null;
    if (tabBar) {
      tabBar.hidden = !show;
      tabBar.querySelectorAll(".tab-btn").forEach(btn => {
        const isActive = btn.dataset.tab === activeTab;
        btn.classList.toggle("active", isActive);
        if (isActive) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      });
    }

    Object.entries(SCREEN_IDS).forEach(([key, domId]) => {
      const el = document.getElementById(domId);
      if (el) el.classList.toggle("has-tab-bar", show && key === SESSION.view);
    });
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
    syncTabBar();
    syncScrollHeader();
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
        title: "Tạm rời bài thi thử?",
        message: "Bài thi đang làm sẽ được lưu nháp để bạn tiếp tục sau.",
        confirmText: "Lưu & thoát",
        cancelText: "Làm tiếp"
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

  async function switchTab(tabName) {
    if (tabName === "home" && SESSION.view === "home") return;
    if (tabName === "stats" && SESSION.view === "stats") return;
    if (tabName === "browse" && SESSION.view === "practice" && SESSION.mode === "browse") return;

    const allowed = await canLeaveCurrentScreen();
    if (!allowed) return;

    TAX_APP.Utils.haptic(5);
    if (tabName === "home") {
      SESSION.stack = ["home"];
      showScreen("home", null);
    } else if (tabName === "stats") {
      SESSION.stack = ["home", "stats"];
      showScreen("stats", null);
    } else if (tabName === "browse") {
      SESSION.mode = "browse";
      SESSION.stack = ["home", "practice"];
      showScreen("practice", null);
      TAX_APP.BrowseView.renderBrowseView();
    }
  }

  function bindEdgeSwipeBack() {
    let startX = -1;
    let startY = 0;
    let tracking = false;

    document.addEventListener("touchstart", e => {
      if (SESSION.stack.length <= 1 || TAX_APP.UI.isConfirmOpen()) {
        tracking = false;
        return;
      }
      const t = e.touches && e.touches[0];
      if (!t || t.clientX > 28) {
        tracking = false;
        return;
      }
      startX = t.clientX;
      startY = t.clientY;
      tracking = true;
    }, { passive: true });

    document.addEventListener("touchend", e => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - startX;
      const dy = Math.abs(t.clientY - startY);
      if (dx >= 68 && dy < 48) {
        popScreen(false, false);
      }
    }, { passive: true });
  }

  function bindRouter() {
    global.addEventListener("popstate", () => {
      if (_ignoreNextPop) {
        _ignoreNextPop = false;
        return;
      }
      if (TAX_APP.UI.isConfirmOpen()) {
        TAX_APP.UI.closeConfirm(false);
        safePushHistory(SESSION.view);
        return;
      }
      if (SESSION.stack.length > 1) {
        popScreen(true, false);
      }
    });
    global.addEventListener("scroll", syncScrollHeader, { passive: true });
    bindEdgeSwipeBack();
  }

  TAX_APP.Router = {
    SESSION,
    onShow,
    showScreen,
    pushScreen,
    popScreen,
    switchTab,
    syncTabBar,
    syncScrollHeader,
    bindRouter
  };
})(window);
