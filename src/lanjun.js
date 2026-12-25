/* ==========================================================================
 * 澜钧·唯度设计 — LJ Runtime (zero dependency)
 * LANJUN WEIDU DESIGN / TIDAL 1.0
 *
 * Behaviours: overlays (modal + drawer), dropdowns, tabs, dismiss, toasts.
 * Auto-binds through data-lj-* attributes and event delegation.
 * API: window.LJ.open(id), LJ.close(id), LJ.closeAll(), LJ.toast(options)
 * ========================================================================== */
(function (global, document) {
  "use strict";

  var VERSION = "1.0.0";
  var overlayFocus = new WeakMap();
  var toastTimers = new WeakMap();

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---- icons (inline, so the runtime is portable without a sprite) -------- */
  var ICONS = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    success: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m22 4-10 10.01-3-3"/>',
    warning: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    danger: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  function iconSvg(name) {
    return '<svg class="lj-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.info) + "</svg>";
  }

  /* ---- Overlays: modal + drawer ------------------------------------------- */
  function getOverlay(target) {
    if (!target) return null;
    if (typeof target === "string") {
      var id = target.charAt(0) === "#" ? target.slice(1) : target;
      return document.getElementById(id);
    }
    return target;
  }

  function focusableIn(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0; });
  }

  function openOverlay(target) {
    var el = getOverlay(target);
    if (!el) return null;
    closeDropdowns();
    overlayFocus.set(el, document.activeElement);
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("lj-no-scroll");
    window.setTimeout(function () {
      if (!el.classList.contains("is-open")) return;
      var focusable = focusableIn(el);
      if (focusable.length) {
        focusable[0].focus({ preventScroll: true });
      } else {
        var dialog = $(".lj-modal, .lj-drawer", el);
        if (dialog) { dialog.setAttribute("tabindex", "-1"); dialog.focus({ preventScroll: true }); }
      }
    }, 80);
    return el;
  }

  function closeOverlay(target) {
    var el = getOverlay(target);
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (!$$("[data-lj-overlay].is-open").length) document.body.classList.remove("lj-no-scroll");
    var previous = overlayFocus.get(el);
    overlayFocus.delete(el);
    if (previous && typeof previous.focus === "function" && document.contains(previous)) {
      previous.focus({ preventScroll: true });
    }
  }

  function closeAllOverlays() {
    $$("[data-lj-overlay].is-open").forEach(function (el) { closeOverlay(el); });
    document.body.classList.remove("lj-no-scroll");
  }

  function topOverlay() {
    var open = $$("[data-lj-overlay].is-open");
    return open.length ? open[open.length - 1] : null;
  }

  /* ---- Dropdowns ---------------------------------------------------------- */
  function closeDropdowns(except) {
    $$("[data-lj-dropdown].is-open").forEach(function (root) {
      if (root === except) return;
      root.classList.remove("is-open");
      var trigger = $("[data-lj-dropdown-trigger]", root);
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  function toggleDropdown(root, force) {
    if (!root) return;
    var willOpen = typeof force === "boolean" ? force : !root.classList.contains("is-open");
    closeDropdowns(root);
    root.classList.toggle("is-open", willOpen);
    var trigger = $("[data-lj-dropdown-trigger]", root);
    if (trigger) trigger.setAttribute("aria-expanded", String(willOpen));
  }

  /* ---- Tabs --------------------------------------------------------------- */
  function activateTab(tab) {
    var root = tab.closest("[data-lj-tabs]");
    if (!root) return;
    var key = tab.getAttribute("data-lj-tab");
    $$("[data-lj-tab]", root).forEach(function (t) {
      var active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.setAttribute("tabindex", active ? "0" : "-1");
    });
    $$("[data-lj-panel]", root).forEach(function (panel) {
      var active = panel.getAttribute("data-lj-panel") === key;
      panel.classList.toggle("is-active", active);
      if (active) panel.removeAttribute("hidden"); else panel.setAttribute("hidden", "");
    });
    root.dispatchEvent(new CustomEvent("lj:tabchange", { bubbles: true, detail: { key: key, tab: tab } }));
  }

  function initTabs() {
    $$("[data-lj-tabs]").forEach(function (root) {
      var tabs = $$("[data-lj-tab]", root);
      if (!tabs.length) return;
      var active = tabs.filter(function (t) { return t.classList.contains("is-active"); })[0] || tabs[0];
      activateTab(active);
    });
  }

  /* ---- Dismiss + Toast ---------------------------------------------------- */
  function removeAfter(el, delay) {
    window.setTimeout(function () { if (el && el.parentNode) el.parentNode.removeChild(el); }, delay == null ? 240 : delay);
  }

  function dismiss(el) {
    if (!el || el.classList.contains("is-leaving")) return;
    el.classList.add("is-leaving");
    if (el.classList.contains("lj-toast")) {
      var timer = toastTimers.get(el);
      if (timer) window.clearTimeout(timer);
      toastTimers.delete(el);
    }
    removeAfter(el, 240);
  }

  function ensureStack() {
    var stack = $(".lj-toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "lj-toast-stack";
      stack.setAttribute("aria-live", "polite");
      stack.setAttribute("aria-atomic", "false");
      document.body.appendChild(stack);
    }
    return stack;
  }

  function toast(options) {
    if (typeof options === "string") options = { message: options };
    options = options || {};
    var tone = options.tone || "info";
    if (["info", "success", "warning", "danger"].indexOf(tone) === -1) tone = "info";
    var stack = ensureStack();
    var el = document.createElement("div");
    el.className = "lj-toast lj-toast--" + tone;
    el.setAttribute("role", tone === "danger" || tone === "warning" ? "alert" : "status");
    var title = options.title ? '<p class="lj-toast__title">' + escapeHTML(options.title) + "</p>" : "";
    var message = options.message ? '<p class="lj-toast__message">' + escapeHTML(options.message) + "</p>" : "";
    el.innerHTML = '<span class="lj-toast__icon">' + iconSvg(tone) + '</span>' +
      '<div class="lj-toast__content">' + title + message + "</div>" +
      '<button class="lj-toast__close" type="button" data-lj-dismiss aria-label="关闭提示">' + iconSvg("close") + "</button>";
    stack.appendChild(el);
    while (stack.children.length > 4) stack.removeChild(stack.firstElementChild);
    var duration = options.duration == null ? 3600 : options.duration;
    if (duration > 0) {
      var timer = window.setTimeout(function () { dismiss(el); }, duration);
      toastTimers.set(el, timer);
      el.addEventListener("mouseenter", function () { window.clearTimeout(timer); toastTimers.delete(el); });
      el.addEventListener("mouseleave", function () {
        if (!el.classList.contains("is-leaving")) {
          var t = window.setTimeout(function () { dismiss(el); }, 1800);
          toastTimers.set(el, t);
        }
      });
    }
    return el;
  }

  /* ---- Keyboard ----------------------------------------------------------- */
  function onKeydown(e) {
    var key = e.key;
    if (key === "Escape") {
      var overlay = topOverlay();
      if (overlay) { e.preventDefault(); closeOverlay(overlay); return; }
      var openDropdowns = $$("[data-lj-dropdown].is-open");
      if (openDropdowns.length) {
        var active = document.activeElement;
        closeDropdowns();
        if (active && active.closest("[data-lj-dropdown]")) {
          var trigger = $("[data-lj-dropdown-trigger]", active.closest("[data-lj-dropdown]"));
          if (trigger) trigger.focus({ preventScroll: true });
        }
      }
      return;
    }
    if (key === "Tab") {
      var top = topOverlay();
      if (!top) return;
      var list = focusableIn(top);
      if (!list.length) { e.preventDefault(); return; }
      var first = list[0];
      var last = list[list.length - 1];
      if (e.shiftKey && (document.activeElement === first || !top.contains(document.activeElement))) {
        e.preventDefault(); last.focus({ preventScroll: true });
      } else if (!e.shiftKey && (document.activeElement === last || !top.contains(document.activeElement))) {
        e.preventDefault(); first.focus({ preventScroll: true });
      }
      return;
    }
    var tab = e.target && e.target.closest ? e.target.closest("[data-lj-tab]") : null;
    if (tab && ["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(key) !== -1) {
      var root = tab.closest("[data-lj-tabs]");
      var tabs = $$("[data-lj-tab]", root);
      if (!tabs.length) return;
      var index = tabs.indexOf(tab);
      var next = index;
      if (key === "ArrowRight") next = (index + 1) % tabs.length;
      if (key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (key === "Home") next = 0;
      if (key === "End") next = tabs.length - 1;
      e.preventDefault();
      tabs[next].focus({ preventScroll: true });
      activateTab(tabs[next]);
      return;
    }
    var trigger = e.target && e.target.closest ? e.target.closest("[data-lj-dropdown-trigger]") : null;
    if (trigger && (key === "ArrowDown" || key === "ArrowUp")) {
      var dd = trigger.closest("[data-lj-dropdown]");
      e.preventDefault();
      toggleDropdown(dd, true);
      var items = $$(".lj-dropdown__item:not([disabled]):not(.is-disabled)", dd);
      if (items.length) {
        var target = key === "ArrowDown" ? items[0] : items[items.length - 1];
        target.focus({ preventScroll: true });
      }
    }
  }

  /* ---- Click delegation --------------------------------------------------- */
  function onClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var openBtn = target.closest("[data-lj-open]");
    if (openBtn) {
      e.preventDefault();
      openOverlay(openBtn.getAttribute("data-lj-open"));
      return;
    }

    var closeBtn = target.closest("[data-lj-close]");
    if (closeBtn) {
      e.preventDefault();
      var closeId = closeBtn.getAttribute("data-lj-close");
      if (closeId) closeOverlay(closeId);
      else closeOverlay(closeBtn.closest("[data-lj-overlay]"));
      return;
    }

    if (target.matches && target.matches("[data-lj-overlay]")) {
      closeOverlay(target);
      return;
    }

    var ddTrigger = target.closest("[data-lj-dropdown-trigger]");
    if (ddTrigger) {
      e.preventDefault();
      toggleDropdown(ddTrigger.closest("[data-lj-dropdown]"));
      return;
    }

    var dismissBtn = target.closest("[data-lj-dismiss]");
    if (dismissBtn) {
      e.preventDefault();
      var dismissable = dismissBtn.closest(".lj-toast, .lj-alert, .lj-banner, [data-lj-dismissable]");
      if (dismissable) dismiss(dismissable);
      return;
    }

    var toastBtn = target.closest("[data-lj-toast]");
    if (toastBtn) {
      e.preventDefault();
      toast({
        message: toastBtn.getAttribute("data-lj-toast") || "",
        title: toastBtn.getAttribute("data-lj-toast-title") || "",
        tone: toastBtn.getAttribute("data-lj-toast-tone") || "info",
        duration: parseInt(toastBtn.getAttribute("data-lj-toast-duration") || "3600", 10)
      });
      return;
    }

    var tab = target.closest("[data-lj-tab]");
    if (tab) { activateTab(tab); return; }

    var ddItem = target.closest(".lj-dropdown__item");
    if (ddItem) { var root = ddItem.closest("[data-lj-dropdown]"); closeDropdowns(); if (root) { var trig = $("[data-lj-dropdown-trigger]", root); if (trig) trig.focus({ preventScroll: true }); } }
    else if (!target.closest("[data-lj-dropdown]")) closeDropdowns();
  }

  function init() {
    initTabs();
    $$("[data-lj-overlay]").forEach(function (el) {
      if (!el.classList.contains("is-open")) el.setAttribute("aria-hidden", "true");
    });
    $$("[data-lj-dropdown-trigger]").forEach(function (el) {
      if (!el.hasAttribute("aria-expanded")) el.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeydown);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  global.LJ = {
    version: VERSION,
    open: openOverlay,
    close: closeOverlay,
    closeAll: closeAllOverlays,
    toast: toast,
    dismiss: dismiss,
    init: init
  };
})(window, document);
