(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;

  let _confirmResolver = null;
  let _lastFocused = null;
  let _toastTimer = null;

  function isConfirmOpen() {
    const backdrop = document.getElementById("confirmDialog");
    return Boolean(backdrop && backdrop.classList.contains("is-open"));
  }

  function closeConfirm(result) {
    const backdrop = document.getElementById("confirmDialog");
    if (!backdrop || !backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    const resolve = _confirmResolver;
    _confirmResolver = null;
    if (_lastFocused && typeof _lastFocused.focus === "function") {
      try {
        _lastFocused.focus();
      } catch (err) {
        // Ignore focus restore issues
      }
      _lastFocused = null;
    }
    if (resolve) resolve(Boolean(result));
  }

  /**
   * Promise-based native-style confirmation dialog.
   * Falls back cleanly to window.confirm if dialog DOM is unavailable.
   */
  function confirm(options) {
    const opts = typeof options === "string" ? { message: options } : options || {};
    const backdrop = document.getElementById("confirmDialog");
    if (!backdrop) {
      const fn = global.confirm;
      return Promise.resolve(typeof fn === "function" ? fn(opts.message || "Xác nhận thao tác?") : true);
    }

    // If a dialog is already open, resolve it as cancelled first
    if (_confirmResolver) closeConfirm(false);

    const titleEl = document.getElementById("confirmTitle");
    const msgEl = document.getElementById("confirmMessage");
    const okBtn = document.getElementById("confirmOkBtn");
    const cancelBtn = document.getElementById("confirmCancelBtn");

    if (titleEl) titleEl.textContent = opts.title || "Xác nhận";
    if (msgEl) msgEl.textContent = opts.message || "";
    if (okBtn) {
      okBtn.textContent = opts.confirmText || "Đồng ý";
      okBtn.classList.toggle("is-danger", Boolean(opts.danger));
    }
    if (cancelBtn) {
      cancelBtn.textContent = opts.cancelText || "Hủy";
    }

    _lastFocused = document.activeElement || null;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");

    if (okBtn && typeof okBtn.focus === "function") {
      okBtn.focus();
    }

    return new Promise(resolve => {
      _confirmResolver = resolve;
    });
  }

  function toast(message, type) {
    const el = document.getElementById("appToast");
    if (!el || !message) return;
    if (_toastTimer) clearTimeout(_toastTimer);

    el.textContent = message;
    el.className = "app-toast is-visible" + (type ? ` is-${type}` : "");

    _toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, type === "error" ? 3600 : 2200);
  }

  function bindUI() {
    const backdrop = document.getElementById("confirmDialog");
    const okBtn = document.getElementById("confirmOkBtn");
    const cancelBtn = document.getElementById("confirmCancelBtn");

    if (okBtn) okBtn.addEventListener("click", () => closeConfirm(true));
    if (cancelBtn) cancelBtn.addEventListener("click", () => closeConfirm(false));
    if (backdrop) {
      backdrop.addEventListener("click", e => {
        if (e.target === backdrop) closeConfirm(false);
      });
    }
  }

  TAX_APP.UI = {
    bindUI,
    confirm,
    closeConfirm,
    isConfirmOpen,
    toast
  };
})(window);
