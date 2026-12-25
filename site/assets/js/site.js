/* 澜·钧唯 CSS 库 — shared showcase shell behaviours (theme, nav, reveal, copy) */
(function () {
  "use strict";
  var root = document.documentElement;
  var THEME_KEY = "lj-theme";
  var body = document.body;
  var header = document.querySelector("[data-site-header]");
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  /* ---- Theme: 素绢 / 玄澜 ------------------------------------------------ */
  function readStoredTheme() {
    try { var t = localStorage.getItem(THEME_KEY); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; }
  }
  function applyTheme(theme, persist) {
    theme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-lj-theme", theme);
    if (persist) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) {} }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#081416" : "#F6F1E7");
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.setAttribute("title", theme === "dark" ? "切换到素绢浅色" : "切换到玄澜深色");
    });
  }
  var stored = readStoredTheme();
  if (stored) applyTheme(stored, false);
  else applyTheme(root.getAttribute("data-lj-theme") || "light", false);
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-lj-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
      btn.classList.remove("is-spinning");
      void btn.offsetWidth;
      btn.classList.add("is-spinning");
    });
  });

  /* ---- Header scroll state ------------------------------------------------ */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---- Mobile navigation -------------------------------------------------- */
  function setMenu(open) {
    if (!menuBtn || !mobileNav) return;
    body.classList.toggle("menu-open", open);
    if (header) header.classList.toggle("is-menu-open", open);
    mobileNav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    if (open) {
      var first = mobileNav.querySelector("a");
      if (first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 180);
    }
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () { setMenu(!body.classList.contains("menu-open")); });
    mobileNav.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("menu-open")) { setMenu(false); menuBtn.focus({ preventScroll: true }); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth >= 900 && body.classList.contains("menu-open")) setMenu(false); });
  }

  /* ---- Active nav (sync with body[data-page]) ----------------------------- */
  var page = body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var active = link.getAttribute("data-nav") === page;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
  }

  /* ---- Reveal on scroll --------------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reveals.length && "IntersectionObserver" in window && !reduceMotion) {
    reveals.forEach(function (el) {
      var delay = el.getAttribute("data-reveal-delay");
      if (delay) el.style.setProperty("--reveal-delay", delay + "ms");
    });
    root.classList.add("js-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Copy to clipboard (data-copy / data-copy-target) ------------------- */
  function copyText(text) {
    text = String(text == null ? "" : text);
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  window.ljCopy = copyText;

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-copy], [data-copy-target]") : null;
    if (!btn) return;
    if (btn.tagName === "A") e.preventDefault();
    var text = "";
    var selector = btn.getAttribute("data-copy-target");
    if (selector) {
      var target = document.querySelector(selector);
      if (target) text = (target.innerText || target.textContent || "").replace(/\s+$/, "");
    }
    if (!text) text = btn.getAttribute("data-copy") || "";
    if (!text) return;
    copyText(text).then(function (ok) {
      if (!ok) { btn.classList.add("is-copy-failed"); window.setTimeout(function () { btn.classList.remove("is-copy-failed"); }, 1400); return; }
      btn.classList.add("is-copied");
      var label = btn.querySelector("[data-copy-label], .copy-label");
      var restore;
      if (label) {
        if (!label.dataset.origLabel) label.dataset.origLabel = label.textContent;
        label.textContent = "已复制";
        restore = function () { label.textContent = label.dataset.origLabel; };
      } else {
        if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
        btn.textContent = "已复制";
        restore = function () { btn.innerHTML = btn.dataset.origHtml; };
      }
      window.clearTimeout(btn._ljCopyTimer);
      btn._ljCopyTimer = window.setTimeout(function () { restore(); btn.classList.remove("is-copied"); }, 1600);
      document.dispatchEvent(new CustomEvent("lj:copied", { detail: { text: text } }));
    });
  });

  /* ---- Footer year -------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---- expose a small helper for page scripts ----------------------------- */
  window.ljSite = { copyText: copyText, applyTheme: applyTheme };
})();
