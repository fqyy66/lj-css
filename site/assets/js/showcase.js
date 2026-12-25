/* 澜·钧唯 CSS 库 — landing-only interactions (atelier swatches, subscription, code tint) */
(function () {
  "use strict";

  /* ---- 01 · Atelier glaze swatch preview ---------------------------------- */
  var preview = document.querySelector("[data-atelier-preview]");
  var glazes = Array.prototype.slice.call(document.querySelectorAll("[data-glaze]"));
  if (preview && glazes.length) {
    var nameEl = preview.querySelector("[data-glaze-name]");
    var enEl = preview.querySelector("[data-glaze-en]");
    var hexEl = preview.querySelector("[data-glaze-hex]");
    var codeEl = preview.querySelector("[data-glaze-code]");
    var selectGlaze = function (btn) {
      glazes.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      preview.style.setProperty("--glaze", btn.getAttribute("data-glaze-color") || "#1E5E58");
      preview.style.setProperty("--glaze-2", btn.getAttribute("data-glaze-2") || "#2F7F77");
      if (nameEl) nameEl.textContent = btn.getAttribute("data-name") || "";
      if (enEl) enEl.textContent = btn.getAttribute("data-en") || "";
      if (hexEl) hexEl.textContent = btn.getAttribute("data-hex") || "";
      if (codeEl) codeEl.textContent = btn.getAttribute("data-code") || "";
      preview.classList.remove("is-changing");
      void preview.offsetWidth;
      preview.classList.add("is-changing");
    };
    glazes.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.classList.contains("is-active")));
      btn.addEventListener("click", function () { selectGlaze(btn); });
    });
  }

  /* ---- 02 · Subscribe form (native validation + LJ toast) ------------------ */
  var form = document.querySelector("[data-home-subscribe]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var emailInput = form.querySelector('input[type="email"]');
      var email = emailInput ? emailInput.value.trim() : "";
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (emailInput) {
          emailInput.focus();
          emailInput.setAttribute("aria-invalid", "true");
          var field = emailInput.closest(".lj-field");
          if (field) field.classList.add("lj-field--invalid");
        }
        if (window.LJ) window.LJ.toast({ title: "还差一个落款", message: "请留下一个有效的邮箱，潮汐才找得到你。", tone: "warning" });
        return;
      }
      if (emailInput) {
        emailInput.removeAttribute("aria-invalid");
        var f = emailInput.closest(".lj-field");
        if (f) f.classList.remove("lj-field--invalid");
      }
      if (window.LJ) {
        window.LJ.toast({ title: "潮汐已入港", message: "简报会寄往 " + email + "，愿每一次潮汐都有回信。", tone: "success", duration: 4200 });
      }
      var submit = form.querySelector('button[type="submit"]');
      if (submit) {
        if (!submit.dataset.origLabel) submit.dataset.origLabel = submit.innerHTML;
        submit.classList.add("is-loading");
        submit.disabled = true;
        window.setTimeout(function () {
          submit.classList.remove("is-loading");
          submit.disabled = false;
          if (submit.dataset.origLabel) submit.innerHTML = submit.dataset.origLabel;
          form.reset();
        }, 900);
      }
    });
  }

  /* ---- 03 · Theme chooser cards in the 明度 panel ------------------------- */
  var toneButtons = Array.prototype.slice.call(document.querySelectorAll("[data-theme-set]"));
  function syncTones() {
    var current = document.documentElement.getAttribute("data-lj-theme") || "light";
    toneButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-theme-set") === current));
    });
  }
  toneButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var theme = btn.getAttribute("data-theme-set");
      if (window.ljSite && window.ljSite.applyTheme) window.ljSite.applyTheme(theme, true);
      else document.documentElement.setAttribute("data-lj-theme", theme);
      syncTones();
    });
  });
  syncTones();
  if ("MutationObserver" in window) {
    new MutationObserver(syncTones).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lj-theme"] });
  }

  /* ---- 04 · Light syntax tint for the install code block ------------------ */
  function tint(codeEl) {
    if (!codeEl || codeEl.getAttribute("data-tinted") === "1") return;
    var raw = codeEl.textContent.replace(/^\n+|\n+$/g, "");
    var esc = raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    // Single pass so the spans we insert are never re-tokenised.
    esc = esc.replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([a-zA-Z][\w-]*)|([a-zA-Z-]+)=("[^"]*")/g, function (m, comment, open, tag, attr, val) {
      if (comment) return '<span class="tok-c">' + comment + "</span>";
      if (tag) return open + '<span class="tok-t">' + tag + "</span>";
      return '<span class="tok-a">' + attr + '</span>=<span class="tok-s">' + val + "</span>";
    });
    codeEl.innerHTML = esc;
    codeEl.setAttribute("data-tinted", "1");
  }
  tint(document.getElementById("install-code"));
})();
