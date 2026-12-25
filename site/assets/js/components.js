/* ==========================================================================
 * 澜·钧唯 CSS 库 — 组件库文档页交互 / Component Index docs behaviour
 * 依赖：src/lanjun.js（data-lj-* 契约）与 site.js（主题、复制）。
 * 本文件只做文档页专属行为：侧栏滚动高亮、检索、代码着色、表单校验、
 * 分页、分段切换、密码显隐、标签关闭、范围输出、演示 Toast / 确认关闭。
 * 不重复实现 modal / drawer / dropdown / tabs / toast / dismiss / copy。
 * ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function headerHeight() {
    var v = parseFloat(getComputedStyle(root).getPropertyValue("--lj-header-h"));
    return isNaN(v) ? 76 : v;
  }
  function isMobile() { return window.innerWidth <= 1023; }

  /* ========================================================================
     01 · 代码着色 — 在玄澜纸上为 HTML / CSS / JS 上釉
     ======================================================================== */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function tok(cls, text) { return '<span class="tok-' + cls + '">' + esc(text) + "</span>"; }

  function highlightHTML(src) {
    var re = /(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z][\w:-]*)|([a-zA-Z_:][\w:.-]*)(?==)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g;
    var out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += tok("com", m[1]);
      else if (m[2]) out += tok("punc", m[2]) + tok("tag", m[3]);
      else if (m[4]) out += tok("attr", m[4]);
      else if (m[5]) out += tok("str", m[5]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function highlightCSS(src) {
    var re = /(\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(@[\w-]+)|(--[\w-]+)|((?:^[ \t]*|[;{]\s*)([a-zA-Z][\w-]*))(?=\s*:)|(#[0-9a-fA-F]{3,8}\b)|(\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|vh|vw|dvh|deg|fr)?\b)/gm;
    var out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += tok("com", m[1]);
      else if (m[2]) out += tok("str", m[2]);
      else if (m[3]) out += tok("at", m[3]);
      else if (m[4]) out += tok("attr", m[4]);
      else if (m[5]) {
        var prefix = m[5].slice(0, m[5].length - m[6].length);
        out += esc(prefix) + tok("prop", m[6]);
      }
      else if (m[7]) out += tok("num", m[7]);
      else if (m[8]) out += tok("num", m[8]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function highlightJS(src) {
    var re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b(?:const|let|var|function|return|if|else|for|while|new|try|catch|finally|true|false|null|undefined|window|document|this|typeof|in|of)\b)|(\b\d+(?:\.\d+)?\b)/g;
    var out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += tok("com", m[1]);
      else if (m[2]) out += tok("str", m[2]);
      else if (m[3]) out += tok("key", m[3]);
      else if (m[4]) out += tok("num", m[4]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function highlightAll() {
    $$("code[data-lang]").forEach(function (code) {
      if (code.getAttribute("data-highlighted") === "true") return;
      var lang = (code.getAttribute("data-lang") || "").toLowerCase();
      var raw = code.textContent || "";
      var out = null;
      if (lang === "html" || lang === "xml") out = highlightHTML(raw);
      else if (lang === "css") out = highlightCSS(raw);
      else if (lang === "js" || lang === "javascript") out = highlightJS(raw);
      if (out == null) return;
      code.innerHTML = out;
      code.setAttribute("data-highlighted", "true");
    });
  }

  /* ========================================================================
     02 · 演示 Toast / 确认关闭（补足 data-lj-close 与 data-lj-toast 不能叠加）
     ======================================================================== */
  function toastFromAttrs(el, prefix) {
    if (!window.LJ || typeof window.LJ.toast !== "function") return;
    window.LJ.toast({
      title: el.getAttribute(prefix + "-title") || "",
      message: el.getAttribute(prefix) || "",
      tone: el.getAttribute(prefix + "-tone") || "info",
      duration: parseInt(el.getAttribute(prefix + "-duration") || "3600", 10)
    });
  }
  function closeOverlay(id) {
    if (!id) return;
    if (window.LJ && typeof window.LJ.close === "function") { window.LJ.close(id); return; }
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (!document.querySelector("[data-lj-overlay].is-open")) body.classList.remove("lj-no-scroll");
  }

  /* ========================================================================
     03 · 文档页通用点击委托：确认 + Toast、标签关闭、分段切换、分页
     ======================================================================== */
  function onDocClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var confirmBtn = target.closest("[data-docs-confirm]");
    if (confirmBtn) {
      e.preventDefault();
      closeOverlay(confirmBtn.getAttribute("data-docs-confirm"));
      toastFromAttrs(confirmBtn, "data-docs-toast");
      return;
    }

    var toastBtn = target.closest("[data-docs-toast]");
    if (toastBtn) { toastFromAttrs(toastBtn, "data-docs-toast"); return; }

    var tagClose = target.closest(".lj-tag__close");
    if (tagClose) {
      e.preventDefault();
      var tag = tagClose.closest(".lj-tag");
      if (!tag) return;
      tag.classList.add("is-leaving");
      window.setTimeout(function () { if (tag.parentNode) tag.parentNode.removeChild(tag); }, 240);
      return;
    }

    var segBtn = target.closest("[data-docs-toggle-group] .lj-btn");
    if (segBtn) {
      var group = segBtn.closest("[data-docs-toggle-group]");
      $$(".lj-btn", group).forEach(function (btn) {
        var on = btn === segBtn;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
      });
      return;
    }

    var pager = target.closest("[data-docs-pagination]");
    if (pager) {
      var pageBtn = target.closest("button");
      if (!pageBtn || !pager.contains(pageBtn) || pageBtn.disabled || pageBtn.classList.contains("is-disabled")) return;
      var total = parseInt(pager.getAttribute("data-pages") || "6", 10);
      var current = parseInt(pager.getAttribute("data-current") || "1", 10);
      if (pageBtn.hasAttribute("data-page-prev")) current = Math.max(1, current - 1);
      else if (pageBtn.hasAttribute("data-page-next")) current = Math.min(total, current + 1);
      else if (pageBtn.hasAttribute("data-page")) current = parseInt(pageBtn.getAttribute("data-page"), 10) || 1;
      else return;
      pager.setAttribute("data-current", String(current));
      $$("[data-page]", pager).forEach(function (btn) {
        var on = parseInt(btn.getAttribute("data-page"), 10) === current;
        btn.classList.toggle("is-active", on);
        if (on) btn.setAttribute("aria-current", "page"); else btn.removeAttribute("aria-current");
      });
      var prev = $("[data-page-prev]", pager);
      var next = $("[data-page-next]", pager);
      if (prev) { prev.disabled = current <= 1; prev.classList.toggle("is-disabled", current <= 1); }
      if (next) { next.disabled = current >= total; next.classList.toggle("is-disabled", current >= total); }
      var scope = pager.closest(".docs-demo__stage") || document;
      $$("[data-docs-page-label]", scope).forEach(function (el) { el.textContent = "第 " + current + " / " + total + " 页"; });
      return;
    }
  }

  /* ========================================================================
     04 · 侧栏滚动高亮
     ======================================================================== */
  function initScrollSpy() {
    var links = $$("[data-docs-link]");
    if (!links.length) return;
    var nav = $(".docs-sidebar__nav");
    var targets = [];
    links.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      var el = document.getElementById(href.slice(1));
      if (el) targets.push({ id: href.slice(1), link: link, el: el });
    });
    function sortTargets() {
      targets.sort(function (a, b) { return a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top; });
    }
    sortTargets();
    var current = null;
    var ticking = false;

    function setActive(target) {
      if (current === target) return;
      current = target;
      targets.forEach(function (t) {
        var on = t === target;
        t.link.classList.toggle("is-active", on);
        if (on) t.link.setAttribute("aria-current", "location"); else t.link.removeAttribute("aria-current");
      });
      if (target && !body.classList.contains("docs-searching")) {
        if (nav && isMobile()) {
          var navRect = nav.getBoundingClientRect();
          var linkRect = target.link.getBoundingClientRect();
          if (linkRect.left < navRect.left + 4 || linkRect.right > navRect.right - 4) {
            var delta = (linkRect.left + linkRect.width / 2) - (navRect.left + navRect.width / 2);
            nav.scrollBy({ left: delta, behavior: reduceMotion ? "auto" : "smooth" });
          }
        } else {
          // 桌面：侧栏较长时，让当前项始终留在侧栏可视区内
          var side = $(".docs-sidebar");
          if (side && side.scrollHeight > side.clientHeight + 8) {
            var sideRect = side.getBoundingClientRect();
            var itemRect = target.link.getBoundingClientRect();
            var pad = 46;
            if (itemRect.top < sideRect.top + pad || itemRect.bottom > sideRect.bottom - pad) {
              var targetTop = side.scrollTop + (itemRect.top - sideRect.top) - side.clientHeight / 2 + itemRect.height / 2;
              side.scrollTo({ top: Math.max(0, targetTop), behavior: reduceMotion ? "auto" : "smooth" });
            }
          }
        }
      }
    }

    function update() {
      ticking = false;
      if (body.classList.contains("docs-searching")) return;
      if (!targets.length) return;
      var h = headerHeight();
      var y = window.scrollY + h + (isMobile() ? 168 : 112);
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      var best = null;
      if (atBottom) {
        best = targets[targets.length - 1];
      } else {
        for (var i = 0; i < targets.length; i++) {
          var top = targets[i].el.getBoundingClientRect().top + window.scrollY;
          if (top <= y) best = targets[i]; else break;
        }
      }
      if (!best) best = targets[0];
      setActive(best);
    }
    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", function () { sortTargets(); requestUpdate(); }, { passive: true });
    document.addEventListener("docs:searchchange", function () { window.setTimeout(requestUpdate, 30); });
    document.addEventListener("lj:tabchange", requestUpdate);
    // 点击侧栏链接后，等滚动稳定再同步一次（原生平滑滚动会持续触发 scroll）
    document.addEventListener("click", function (e) {
      var link = e.target && e.target.closest ? e.target.closest("[data-docs-link]") : null;
      if (link) window.setTimeout(requestUpdate, 420);
    });
    update();
  }

  /* ========================================================================
     05 · 页面内检索 / 筛选（键盘可用：/ 聚焦，Esc 清除）
     ======================================================================== */
  function initDocsSearch() {
    var input = $("[data-docs-search]");
    var sidebar = $(".docs-sidebar");
    var status = $("[data-docs-search-status]");
    var countEl = $("[data-docs-search-count]");
    var layout = $(".docs-layout");
    var groups = $$(".docs-group");
    var components = $$("[data-doc-component]");
    var sidebarGroups = $$(".docs-sidebar__group");
    var sidebarLinks = $$(".docs-sidebar__link, a.docs-sidebar__label");
    var clearBtns = $$("[data-docs-search-clear]");
    var toggles = $$("[data-docs-search-toggle]");
    if (!input || !components.length) return;
    var wasSearching = false;

    function setSearchOpen(open) {
      if (!sidebar) return;
      sidebar.classList.toggle("is-search-open", open);
      root.classList.toggle("docs-search-open", open);
      toggles.forEach(function (b) { b.setAttribute("aria-expanded", String(open)); });
      if (open) window.setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); } }, 70);
      else if (document.activeElement === input) input.blur();
    }

    function haystack(el) {
      return ((el.getAttribute("data-search") || "") + " " + el.id + " " + (el.getAttribute("data-doc-name") || "")).toLowerCase();
    }

    function apply() {
      var raw = input.value || "";
      var q = raw.trim().toLowerCase();
      var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      var searching = !!q;
      body.classList.toggle("docs-searching", searching);
      var matched = [];
      components.forEach(function (el) {
        var hay = haystack(el);
        var ok = !tokens.length || tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        if (ok) { el.hidden = false; matched.push(el); } else { el.hidden = true; }
      });
      groups.forEach(function (group) {
        var any = group.querySelector("[data-doc-component]:not([hidden])");
        group.hidden = searching && !any;
      });
      sidebarLinks.forEach(function (link) {
        var href = link.getAttribute("href") || "";
        if (href.charAt(0) !== "#") return;
        var target = document.getElementById(href.slice(1));
        if (!searching) { link.hidden = false; return; }
        var isComponent = target && target.hasAttribute("data-doc-component");
        link.hidden = !(isComponent && target && !target.hidden);
      });
      sidebarGroups.forEach(function (group) {
        if (!searching) { group.hidden = false; return; }
        group.hidden = !group.querySelector(".docs-sidebar__link:not([hidden])");
      });
      if (status) {
        status.hidden = !searching;
        if (searching && countEl) {
          var safe = escapeHTML(raw.trim());
          if (matched.length) {
            countEl.innerHTML = "检索 “<strong>" + safe + "</strong>” · 找到 <strong>" + matched.length + "</strong> 个组件";
          } else {
            countEl.innerHTML = "没有找到与 “<strong>" + safe + "</strong>” 相关的组件；试试 <strong>按钮</strong>、<strong>form</strong>、<strong>toast</strong> 或 <strong>表格</strong>。";
          }
        }
      }
      clearBtns.forEach(function (btn) { btn.hidden = !input.value; });
      document.dispatchEvent(new CustomEvent("docs:searchchange", { detail: { searching: searching, count: matched.length } }));
    }

    function scrollToResults() {
      var anchor = status || layout;
      if (!anchor) return;
      var rect = anchor.getBoundingClientRect();
      var extra = isMobile() ? 118 : 20;
      var top = rect.top + window.scrollY - headerHeight() - extra;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
    }
    function scrollToContentStart() {
      if (!layout) return;
      var rect = layout.getBoundingClientRect();
      var extra = isMobile() ? 78 : 18;
      var top = rect.top + window.scrollY - headerHeight() - extra;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
    }

    function handleInput() {
      var searching = !!(input.value || "").trim();
      apply();
      if (searching && !wasSearching) {
        window.setTimeout(scrollToResults, 40);
      } else if (!searching && wasSearching) {
        window.setTimeout(scrollToContentStart, 40);
      }
      wasSearching = searching;
    }

    input.addEventListener("input", handleInput);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (input.value) {
          input.value = "";
          handleInput();
        } else {
          if (isMobile()) setSearchOpen(false);
          input.blur();
        }
      }
      if (e.key === "Enter") {
        // 回车跳到第一个匹配的组件，便于键盘用户快速抵达
        var first = $("[data-doc-component]:not([hidden])");
        if (first && (input.value || "").trim()) {
          e.preventDefault();
          // 移动端检索展开时，吸顶条更高；手动留出头部 + 吸顶条的高度，避免目标被遮住
          var offset = headerHeight() + (isMobile() ? 132 : 28);
          var top = first.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
        }
      }
    });
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSearchOpen(!sidebar.classList.contains("is-search-open"));
      });
    });
    clearBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        input.value = "";
        handleInput();
        try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); }
      });
    });
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      var editable = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if ((e.key === "/" || e.key === "\uFF0F") && !editable && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (sidebar && isMobile() && !sidebar.classList.contains("is-search-open")) setSearchOpen(true);
        e.preventDefault();
        try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); }
        if (input.scrollIntoView && window.scrollY < (layout ? layout.offsetTop - headerHeight() - 40 : 0)) {
          // 让侧栏进入视口，避免在首页顶部聚焦到屏幕外的输入框
          var r = input.getBoundingClientRect();
          if (r.top < headerHeight() || r.top > window.innerHeight - 40) {
            var target = sidebar || input;
            target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
          }
        }
      }
      if (e.key === "Escape" && sidebar && sidebar.classList.contains("is-search-open") && !editable) {
        setSearchOpen(false);
      }
    });
    apply();
  }

  /* ========================================================================
     06 · 密码显隐 + 表单校验 + 密码强度（示例）
     ======================================================================== */
  function initPasswordToggles() {
    $$("[data-docs-password-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.closest(".lj-input-group");
        var input = group ? group.querySelector("input") : null;
        if (!input) return;
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.setAttribute("aria-pressed", String(show));
        btn.setAttribute("aria-label", show ? "隐藏密码" : "显示密码");
      });
    });
  }

  function initForms() {
    $$("[data-docs-form]").forEach(function (form) {
      var fields = $$("[data-field]", form);
      var status = $("[data-docs-form-status]", form);
      var statusText = $("[data-docs-form-status-text]", form);
      var strength = $("[data-docs-strength]", form);
      var strengthBar = strength ? $("[data-docs-strength-bar]", strength) : null;
      var strengthWrap = strength ? (strength.closest(".lj-field") || form) : null;
      var strengthLabel = strengthWrap ? $("[data-docs-strength-label]", strengthWrap) : null;
      var password = form.querySelector('input[name="password"]');
      var submitted = false;

      var rules = {
        name: function (v) { return v.trim().length >= 2; },
        email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
        role: function (v) { return v !== ""; },
        password: function (v) { return v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v); },
        agree: function (v, field) { var c = field.querySelector('input[type="checkbox"]'); return !!(c && c.checked); }
      };

      function controlOf(field) { return field.querySelector("input, select, textarea"); }
      function valueOf(field) {
        var c = controlOf(field);
        if (!c) return "";
        if (c.type === "checkbox") return c.checked ? "on" : "";
        return c.value || "";
      }

      function updateStrength() {
        if (!strength || !password) return;
        var v = password.value || "";
        var level = 0;
        if (v.length > 0) {
          level = 1;
          if (v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v)) level = 2;
          if (level >= 2 && (v.length >= 12 || /[^A-Za-z0-9]/.test(v))) level = 3;
          if (level >= 3 && v.length >= 12 && /[^A-Za-z0-9]/.test(v)) level = 4;
        }
        var pct = [0, 25, 50, 75, 100][level];
        if (strengthBar) strengthBar.style.width = pct + "%";
        strength.classList.remove("lj-progress--danger", "lj-progress--warning", "lj-progress--accent", "lj-progress--success");
        if (level === 1) strength.classList.add("lj-progress--danger");
        if (level === 2) strength.classList.add("lj-progress--warning");
        if (level === 3) strength.classList.add("lj-progress--accent");
        if (level === 4) strength.classList.add("lj-progress--success");
        strength.setAttribute("aria-valuenow", String(pct));
        if (strengthLabel) strengthLabel.textContent = level === 0 ? "—" : ["", "偏弱", "尚可", "稳健", "很强"][level];
      }

      function validateField(field) {
        var ruleName = field.getAttribute("data-field");
        var rule = rules[ruleName];
        if (!rule) return true;
        var c = controlOf(field);
        var ok = rule(valueOf(field), field);
        field.classList.toggle("lj-field--invalid", !ok);
        var valid = ok && ruleName !== "agree" && valueOf(field).trim() !== "";
        field.classList.toggle("lj-field--valid", valid);
        if (c) c.setAttribute("aria-invalid", String(!ok));
        return ok;
      }

      function hideStatus() { if (status) status.hidden = true; }

      form.addEventListener("input", function (e) {
        var field = e.target && e.target.closest ? e.target.closest("[data-field]") : null;
        if (!field) return;
        hideStatus();
        var ruleName = field.getAttribute("data-field");
        if (ruleName === "password") updateStrength();
        if (submitted || field.hasAttribute("data-touched") || field.classList.contains("lj-field--invalid")) validateField(field);
      });
      form.addEventListener("change", function (e) {
        var field = e.target && e.target.closest ? e.target.closest("[data-field]") : null;
        if (!field) return;
        hideStatus();
        field.setAttribute("data-touched", "true");
        validateField(field);
      });
      form.addEventListener("focusout", function (e) {
        var field = e.target && e.target.closest ? e.target.closest("[data-field]") : null;
        if (!field || !form.contains(field)) return;
        if (e.relatedTarget && field.contains(e.relatedTarget)) return;
        field.setAttribute("data-touched", "true");
        // 空着离开必填项时先不报错，避免点击提交的瞬间因错误文案撑开布局、
        // 让按钮从指针下移走（首次点击落空）。提交时统一校验全部字段。
        var checkbox = field.querySelector('input[type="checkbox"]');
        var hasValue = valueOf(field).trim() !== "" || !!(checkbox && checkbox.checked);
        if (submitted || hasValue || field.classList.contains("lj-field--invalid")) validateField(field);
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        submitted = true;
        var firstInvalid = null;
        fields.forEach(function (field) {
          field.setAttribute("data-touched", "true");
          var ok = validateField(field);
          if (!ok && !firstInvalid) firstInvalid = controlOf(field);
        });
        if (firstInvalid) {
          hideStatus();
          try { firstInvalid.focus({ preventScroll: true }); } catch (err) { firstInvalid.focus(); }
          try { firstInvalid.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); } catch (err2) {}
          return;
        }
        var emailInput = form.querySelector('input[name="email"]');
        var email = emailInput ? emailInput.value.trim() : "";
        if (status) {
          if (statusText) statusText.textContent = "确认信已寄往 " + email + "，下一封窑报将在每月初抵达。";
          status.hidden = false;
        }
        if (window.LJ && typeof window.LJ.toast === "function") {
          window.LJ.toast({ title: "订阅成功", message: "确认信已寄往 " + email + "。", tone: "success", duration: 3800 });
        }
      });
      form.addEventListener("reset", function () {
        submitted = false;
        window.setTimeout(function () {
          fields.forEach(function (field) {
            field.classList.remove("lj-field--invalid", "lj-field--valid");
            field.removeAttribute("data-touched");
            var c = controlOf(field);
            if (c) c.removeAttribute("aria-invalid");
          });
          hideStatus();
          updateStrength();
        }, 0);
      });
      updateStrength();
    });
  }

  /* ========================================================================
     07 · Range 进度着色与输出
     ======================================================================== */
  function initRanges() {
    $$("input.lj-range").forEach(function (input) {
      var row = input.closest(".lj-range__row");
      var out = row ? row.querySelector("output") : null;
      var unit = input.getAttribute("data-docs-range-unit") || "";
      function update() {
        var min = parseFloat(input.min || "0");
        var max = parseFloat(input.max || "100");
        var val = parseFloat(input.value || "0");
        var pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
        input.style.setProperty("--lj-range-progress", pct + "%");
        if (out) out.textContent = val + unit;
      }
      input.addEventListener("input", update);
      update();
    });
  }

  /* ========================================================================
     08 · 复制兜底（site.js 已提供 window.ljCopy 时直接复用，不重复绑定）
     ======================================================================== */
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
  function initCopyFallback() {
    if (typeof window.ljCopy === "function") return; // site.js 已接管 [data-copy] / [data-copy-target]
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-copy], [data-copy-target]") : null;
      if (!btn) return;
      if (btn.tagName === "A") e.preventDefault();
      var text = "";
      var sel = btn.getAttribute("data-copy-target");
      if (sel) { var target = document.querySelector(sel); if (target) text = (target.innerText || target.textContent || "").replace(/\s+$/, ""); }
      if (!text) text = btn.getAttribute("data-copy") || "";
      if (!text) return;
      function done(ok) {
        if (!ok) return;
        btn.classList.add("is-copied");
        var label = btn.querySelector("[data-copy-label], .copy-label");
        if (label) {
          if (!label.dataset.origLabel) label.dataset.origLabel = label.textContent;
          label.textContent = "已复制";
          window.setTimeout(function () { label.textContent = label.dataset.origLabel; btn.classList.remove("is-copied"); }, 1600);
        }
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () { done(legacyCopy(text)); });
      } else { done(legacyCopy(text)); }
    });
  }

  /* ========================================================================
     09 · 初始化
     ======================================================================== */
  function init() {
    highlightAll();
    initScrollSpy();
    initDocsSearch();
    initPasswordToggles();
    initForms();
    initRanges();
    initCopyFallback();
    document.addEventListener("click", onDocClick);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
