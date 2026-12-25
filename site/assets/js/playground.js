/* ==========================================================================
 * 钧唯工坊 / PLAYGROUND — 四度窑变
 * 四度：色度（釉色）/ 明度（素绢·玄澜）/ 圆度（0–24°）/ 疏密（紧凑·标准·舒展）
 * 预览容器独立主题与变量；整页外壳由 site.js 的 html[data-lj-theme] 控制。
 * ========================================================================== */
(function () {
  "use strict";

  var page = document.querySelector("[data-lab-page]");
  if (!page) return;

  var root = document.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var STORAGE_KEY = "lj-lab-recipe-v1";

  /* ---- 釉色配方 ---------------------------------------------------------- */
  var GLAZES = {
    qinglan: {
      name: "青岚", en: "TIDE JADE",
      desc: "以青岚为釉，还原焰 1280°C 烧成；釉面如雨后远山，边沿泛出一线钧铜。",
      tone: "铜红与铁青在还原焰中自然分相",
      surface: "温润如玉，开片细密，边沿泛铜",
      deco: { a: "#2F7F77", b: "#93C6BC", c: "#BC864A" },
      light: {
        primary: "#1E5E58", hover: "#174B46", active: "#103A36", fg: "#FBF8F1", soft: "#DCEBE7", softFg: "#143F3B",
        accent: "#8E5E2C", accentHover: "#7A5026", accentActive: "#63401E", accentFg: "#FBF8F1", accentSoft: "#F1E4D2", accentSoftFg: "#6E4A22"
      },
      dark: {
        primary: "#93C6BC", hover: "#AED9D1", active: "#7DB5AB", fg: "#08201E", soft: "rgba(147, 198, 188, 0.14)", softFg: "#B7DFD8",
        accent: "#D9AC74", accentHover: "#E8BF8B", accentActive: "#C99B62", accentFg: "#231607", accentSoft: "rgba(217, 172, 116, 0.14)", accentSoftFg: "#EBCBA2"
      }
    },
    juncopper: {
      name: "钧铜", en: "JUN COPPER",
      desc: "以钧铜为釉，铜红在还原焰里缓缓游走；釉面温厚如旧铜，落光处生出金斑。",
      tone: "铜红为主，铁青为辅，金斑随火势游走",
      surface: "温厚如旧铜，金斑点点，光泽内敛",
      deco: { a: "#BC864A", b: "#E3BE8B", c: "#93C6BC" },
      light: {
        primary: "#8E5E2C", hover: "#7A5026", active: "#63401E", fg: "#FBF8F1", soft: "#F3E7D5", softFg: "#5E3F1C",
        accent: "#2F6E64", accentHover: "#255A52", accentActive: "#1C4741", accentFg: "#FBF8F1", accentSoft: "#DCEBE7", accentSoftFg: "#1D4B45"
      },
      dark: {
        primary: "#D9AC74", hover: "#E8BF8B", active: "#C99B62", fg: "#231607", soft: "rgba(217, 172, 116, 0.14)", softFg: "#EBCBA2",
        accent: "#93C6BC", accentHover: "#AED9D1", accentActive: "#7DB5AB", accentFg: "#08201E", accentSoft: "rgba(147, 198, 188, 0.14)", accentSoftFg: "#B7DFD8"
      }
    },
    cinnabar: {
      name: "朱砂", en: "CINNABAR",
      desc: "以朱砂为釉，色如岁朝新桃；高温下朱色沉入釉里，开片处透出一线金红。",
      tone: "朱砂入釉，铁红沉稳，金红开片",
      surface: "朱色沉静，开片处一线金红",
      deco: { a: "#CE5A3F", b: "#E0745A", c: "#BC864A" },
      light: {
        primary: "#B8442F", hover: "#A03826", active: "#7E2E1E", fg: "#FBF8F1", soft: "#F8DFD8", softFg: "#7E2E1E",
        accent: "#8E5E2C", accentHover: "#7A5026", accentActive: "#63401E", accentFg: "#FBF8F1", accentSoft: "#F1E4D2", accentSoftFg: "#6E4A22"
      },
      dark: {
        primary: "#EB8B75", hover: "#F2A18E", active: "#D97B65", fg: "#2A0F0A", soft: "rgba(235, 139, 117, 0.15)", softFg: "#F5B4A5",
        accent: "#D9AC74", accentHover: "#E8BF8B", accentActive: "#C99B62", accentFg: "#231607", accentSoft: "rgba(217, 172, 116, 0.14)", accentSoftFg: "#EBCBA2"
      }
    },
    plum: {
      name: "窑紫", en: "KILN PLUM",
      desc: "以窑紫为釉，暮色与铜红在窑中相遇；釉面幽微，灯下才见紫气浮动。",
      tone: "铜红与钴青交叠，暮紫随窑温深浅",
      surface: "幽微如暮，灯下见紫气流动",
      deco: { a: "#92688C", b: "#D3B8CF", c: "#D9AC74" },
      light: {
        primary: "#744E6F", hover: "#5E3E59", active: "#493045", fg: "#FBF8F1", soft: "#EFE3EC", softFg: "#4B3247",
        accent: "#8E5E2C", accentHover: "#7A5026", accentActive: "#63401E", accentFg: "#FBF8F1", accentSoft: "#F1E4D2", accentSoftFg: "#6E4A22"
      },
      dark: {
        primary: "#C9A6C4", hover: "#D9BCD5", active: "#B78DB1", fg: "#241420", soft: "rgba(201, 166, 196, 0.15)", softFg: "#E3CBE0",
        accent: "#D9AC74", accentHover: "#E8BF8B", accentActive: "#C99B62", accentFg: "#231607", accentSoft: "rgba(217, 172, 116, 0.14)", accentSoftFg: "#EBCBA2"
      }
    },
    celadon: {
      name: "天青", en: "CELADON",
      desc: "以天青为釉，取雨过天青之意；釉薄处泛青，积釉处如远山含雾。",
      tone: "铁青为主，还原焰下泛出雨过天青色",
      surface: "釉薄泛青，积釉处如远山含雾",
      deco: { a: "#6E9E98", b: "#B7D2CC", c: "#BC864A" },
      light: {
        primary: "#3A6E68", hover: "#2F5C57", active: "#264B47", fg: "#FBF8F1", soft: "#DCEBE9", softFg: "#1F4A46",
        accent: "#8E5E2C", accentHover: "#7A5026", accentActive: "#63401E", accentFg: "#FBF8F1", accentSoft: "#F1E4D2", accentSoftFg: "#6E4A22"
      },
      dark: {
        primary: "#A6D2CE", hover: "#BFE1DE", active: "#8FC2BD", fg: "#06211F", soft: "rgba(166, 210, 206, 0.14)", softFg: "#C4E6E2",
        accent: "#D9AC74", accentHover: "#E8BF8B", accentActive: "#C99B62", accentFg: "#231607", accentSoft: "rgba(217, 172, 116, 0.14)", accentSoftFg: "#EBCBA2"
      }
    }
  };

  var THEMES = { light: { name: "素绢", en: "LIGHT" }, dark: { name: "玄澜", en: "DARK" } };

  var DENSITIES = {
    compact: { name: "紧凑", en: "COMPACT", vars: { "--lj-control-h-sm": "28px", "--lj-control-h": "36px", "--lj-control-h-lg": "44px", "--lj-control-px": "14px", "--lj-card-pad": "20px", "--lj-table-cell-py": "10px", "--lj-gutter": "16px" } },
    cozy: { name: "标准", en: "COZY", vars: { "--lj-control-h-sm": "32px", "--lj-control-h": "42px", "--lj-control-h-lg": "52px", "--lj-control-px": "18px", "--lj-card-pad": "28px", "--lj-table-cell-py": "14px", "--lj-gutter": "24px" } },
    spacious: { name: "舒展", en: "SPACIOUS", vars: { "--lj-control-h-sm": "36px", "--lj-control-h": "48px", "--lj-control-h-lg": "58px", "--lj-control-px": "22px", "--lj-card-pad": "36px", "--lj-table-cell-py": "18px", "--lj-gutter": "32px" } }
  };

  var PRESETS = [
    { id: "sujuan-qinglan", no: "01", name: "素绢·青岚", glaze: "qinglan", theme: "light", radius: 12, density: "cozy" },
    { id: "xuanlan-juncopper", no: "02", name: "玄澜·钧铜", glaze: "juncopper", theme: "dark", radius: 14, density: "cozy" },
    { id: "cinnabar-suiChao", no: "03", name: "朱砂·岁朝", glaze: "cinnabar", theme: "light", radius: 5, density: "compact" },
    { id: "plum-nightfeast", no: "04", name: "窑紫·夜宴", glaze: "plum", theme: "dark", radius: 20, density: "spacious" },
    { id: "celadon-tingyu", no: "05", name: "天青·听雨", glaze: "celadon", theme: "light", radius: 18, density: "spacious" }
  ];

  var DEFAULT_STATE = { glaze: "qinglan", theme: "light", radius: 12, density: "cozy" };
  var state = { glaze: DEFAULT_STATE.glaze, theme: DEFAULT_STATE.theme, radius: DEFAULT_STATE.radius, density: DEFAULT_STATE.density };
  var firing = false;
  var fireTimer = null;
  var fireInterval = null;
  var copyTimer = null;

  /* ---- DOM ---------------------------------------------------------------- */
  var els = {
    preview: page.querySelector("[data-lab-preview]"),
    code: page.querySelector("[data-recipe-code]"),
    copyBtn: page.querySelector("[data-copy-recipe]"),
    copyLabel: page.querySelector("[data-copy-label]"),
    fireBtn: page.querySelector("[data-fire]"),
    fireLabel: page.querySelector("[data-fire-label]"),
    altFireBtn: page.querySelector("[data-fire-alt]"),
    resetBtn: page.querySelector("[data-reset]"),
    range: page.querySelector("[data-radius]"),
    radiusOut: page.querySelector("[data-radius-out]"),
    status: page.querySelector("[data-lab-status]"),
    stageNo: page.querySelector("[data-stage-no]"),
    stageEyebrow: page.querySelector("[data-stage-eyebrow]"),
    stageName: page.querySelector("[data-stage-name]"),
    degGlaze: page.querySelector("[data-degree-glaze]"),
    degTheme: page.querySelector("[data-degree-theme]"),
    degRadius: page.querySelector("[data-degree-radius]"),
    degDensity: page.querySelector("[data-degree-density]"),
    dialNo: page.querySelector("[data-lab-dial-no]"),
    dialName: page.querySelector("[data-lab-dial-name]"),
    glazeLabel: page.querySelector("[data-glaze-label]"),
    themeLabel: page.querySelector("[data-theme-label]"),
    densityLabel: page.querySelector("[data-density-label]"),
    specTitle: page.querySelector("[data-spec-title]"),
    specDesc: page.querySelector("[data-spec-desc]"),
    specName: page.querySelector("[data-spec-name]"),
    formulaGlaze: page.querySelector("[data-formula-glaze]"),
    formulaBadge: page.querySelector("[data-formula-badge]"),
    formulaTone: page.querySelector("[data-formula-tone]"),
    formulaSurface: page.querySelector("[data-formula-surface]"),
    exportMeta: page.querySelector("[data-export-meta]"),
    exportName: page.querySelector("[data-export-name]")
  };
  if (!els.preview || !els.code) return;

  /* ---- 小工具 ------------------------------------------------------------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function clampInt(value, min, max) {
    var n = parseInt(value, 10);
    if (isNaN(n)) return min;
    return Math.min(max, Math.max(min, n));
  }
  function stateKey(s) { return s.glaze + "|" + s.theme + "|" + s.radius + "|" + s.density; }

  /* ---- Toast：优先使用 LJ 运行时，缺失时给出同类降级 ---------------------- */
  function toast(options) {
    options = options || {};
    if (window.LJ && typeof window.LJ.toast === "function") {
      try { window.LJ.toast(options); return; } catch (e) { /* fall through */ }
    }
    var stack = document.querySelector(".lj-toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "lj-toast-stack";
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    var el = document.createElement("div");
    el.className = "lj-toast lj-toast--" + (options.tone || "info");
    el.setAttribute("role", "status");
    var content = document.createElement("div");
    content.className = "lj-toast__content";
    if (options.title) { var t = document.createElement("p"); t.className = "lj-toast__title"; t.textContent = options.title; content.appendChild(t); }
    if (options.message) { var m = document.createElement("p"); m.className = "lj-toast__message"; m.textContent = options.message; content.appendChild(m); }
    el.appendChild(content);
    stack.appendChild(el);
    var duration = options.duration == null ? 3600 : options.duration;
    if (duration > 0) window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, duration);
  }

  function copyText(text) {
    function legacy() {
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
    if (window.ljCopy && typeof window.ljCopy === "function") {
      try {
        return Promise.resolve(window.ljCopy(text)).then(function (ok) { return ok ? true : legacy(); }).catch(function () { return legacy(); });
      } catch (e) { /* use local fallback */ }
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacy(); });
    }
    return Promise.resolve(legacy());
  }

  /* ---- 四度计算 ----------------------------------------------------------- */
  function radiusVars(value) {
    var r = clampInt(value, 0, 24);
    return {
      "--lj-radius-xs": Math.round(r * 0.33) + "px",
      "--lj-radius-sm": Math.round(r * 0.66) + "px",
      "--lj-radius-md": Math.round(r * 1.0) + "px",
      "--lj-radius-lg": Math.round(r * 1.5) + "px",
      "--lj-radius-xl": Math.round(r * 2.1) + "px",
      "--lj-radius-2xl": Math.round(r * 2.75) + "px",
      "--lj-radius-full": r === 0 ? "0px" : "999px"
    };
  }

  function paletteVars(glazeKey, theme) {
    var p = GLAZES[glazeKey][theme];
    return {
      "--lj-primary": p.primary,
      "--lj-primary-hover": p.hover,
      "--lj-primary-active": p.active,
      "--lj-primary-fg": p.fg,
      "--lj-primary-soft": p.soft,
      "--lj-primary-soft-fg": p.softFg,
      "--lj-accent": p.accent,
      "--lj-accent-hover": p.accentHover,
      "--lj-accent-active": p.accentActive,
      "--lj-accent-fg": p.accentFg,
      "--lj-accent-soft": p.accentSoft,
      "--lj-accent-soft-fg": p.accentSoftFg,
      "--lj-focus-color": "color-mix(in srgb, " + p.primary + " 58%, transparent)",
      "--lj-focus-ring": "0 0 0 2px var(--lj-bg), 0 0 0 4px color-mix(in srgb, " + p.primary + " 58%, transparent)"
    };
  }

  function matchingPreset() {
    var key = stateKey(state);
    for (var i = 0; i < PRESETS.length; i++) {
      if (stateKey(PRESETS[i]) === key) return PRESETS[i];
    }
    return null;
  }

  function recipeInfo() {
    var preset = matchingPreset();
    if (preset) return { preset: preset, no: preset.no, name: preset.name, label: "第 " + preset.no + " 号窑方", stageNo: "No. " + preset.no, dialNo: "No. " + preset.no };
    return { preset: null, no: "自定", name: GLAZES[state.glaze].name + "·自定", label: "自定窑方", stageNo: "No. 自定", dialNo: "No. 自定" };
  }

  function degreesText() {
    return GLAZES[state.glaze].name + " · " + THEMES[state.theme].name + " · " + state.radius + "° · " + DENSITIES[state.density].name;
  }

  /* ---- 窑谱生成 ----------------------------------------------------------- */
  function buildCode() {
    var g = GLAZES[state.glaze];
    var t = THEMES[state.theme];
    var d = DENSITIES[state.density];
    var r = recipeInfo();
    var rv = radiusVars(state.radius);
    var p = g[state.theme];
    var L = [];
    L.push("/* 钧唯工坊 · 四度窑变配方");
    L.push("   配方：" + r.name + " / " + (r.preset ? "No. " + r.no : "自定窑方"));
    L.push("   色度 " + g.name + "（" + g.en + "） · 明度 " + t.name + " · 圆度 " + state.radius + "° · 疏密 " + d.name);
    L.push("   生成自 /playground.html · 澜·钧唯 CSS 库 TIDAL 1.0 */");
    L.push("");
    L.push(":root {");
    L.push("  /* 圆度 · " + state.radius + "° */");
    ["--lj-radius-xs", "--lj-radius-sm", "--lj-radius-md", "--lj-radius-lg", "--lj-radius-xl", "--lj-radius-2xl"].forEach(function (name) {
      L.push("  " + name + ": " + rv[name] + ";");
    });
    if (state.radius === 0) {
      L.push("  /* 圆度 0：直角 */");
      L.push("  --lj-radius-full: 0px;");
    }
    L.push("}");
    L.push("");
    if (state.theme === "dark") {
      L.push("[data-lj-theme=\"dark\"] {");
      L.push("  /* 色度 · " + g.name + "（" + g.en + "） / 明度 · 玄澜 */");
    } else {
      L.push(":root:not([data-lj-theme=\"dark\"]),");
      L.push("[data-lj-theme=\"light\"] {");
      L.push("  /* 色度 · " + g.name + "（" + g.en + "） / 明度 · 素绢 */");
    }
    [
      ["--lj-primary", p.primary],
      ["--lj-primary-hover", p.hover],
      ["--lj-primary-active", p.active],
      ["--lj-primary-fg", p.fg],
      ["--lj-primary-soft", p.soft],
      ["--lj-primary-soft-fg", p.softFg],
      ["--lj-accent", p.accent],
      ["--lj-accent-hover", p.accentHover],
      ["--lj-accent-active", p.accentActive],
      ["--lj-accent-fg", p.accentFg],
      ["--lj-accent-soft", p.accentSoft],
      ["--lj-accent-soft-fg", p.accentSoftFg]
    ].forEach(function (pair) { L.push("  " + pair[0] + ": " + pair[1] + ";"); });
    L.push("}");
    L.push("");
    L.push("/* 疏密 · " + d.name + "（" + d.en + "）：在 <html> 或局部容器设置 data-lj-density=\"" + state.density + "\" */");
    L.push("[data-lj-density=\"" + state.density + "\"] {");
    Object.keys(d.vars).forEach(function (name) { L.push("  " + name + ": " + d.vars[name] + ";"); });
    L.push("}");
    return L.join("\n");
  }

  function highlightCode(code) {
    return code.split("\n").map(function (line) {
      if (line.trim() === "") return "";
      var trimmed = line.trim();
      if (trimmed.indexOf("/*") === 0) return "<span class=\"lab-code__c\">" + esc(line) + "</span>";
      if (trimmed === "}" || trimmed.slice(-1) === "{" || trimmed.slice(-1) === ",") return "<span class=\"lab-code__s\">" + esc(line) + "</span>";
      var idx = line.indexOf(":");
      if (idx > -1) {
        return "<span class=\"lab-code__p\">" + esc(line.slice(0, idx)) + "</span>:" + "<span class=\"lab-code__v\">" + esc(line.slice(idx + 1)) + "</span>";
      }
      return esc(line);
    }).join("\n");
  }

  /* ---- 保存 / 读取 -------------------------------------------------------- */
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ glaze: state.glaze, theme: state.theme, radius: state.radius, density: state.density })); } catch (e) { /* storage unavailable */ }
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var saved = JSON.parse(raw);
      if (!saved || !GLAZES[saved.glaze] || !THEMES[saved.theme] || !DENSITIES[saved.density]) return null;
      return { glaze: saved.glaze, theme: saved.theme, radius: clampInt(saved.radius, 0, 24), density: saved.density };
    } catch (e) { return null; }
  }

  /* ---- 应用四度 ----------------------------------------------------------- */
  function setGroup(selector, attr, value) {
    var buttons = Array.prototype.slice.call(page.querySelectorAll(selector));
    buttons.forEach(function (btn) {
      var active = btn.getAttribute(attr) === value;
      btn.classList.toggle("is-active", active);
      if (btn.getAttribute("role") === "radio") {
        btn.setAttribute("aria-checked", String(active));
        btn.setAttribute("tabindex", active ? "0" : "-1");
      } else {
        btn.setAttribute("aria-pressed", String(active));
      }
    });
  }

  function syncSpecName() {
    if (!els.specTitle || !els.specName) return;
    var value = els.specName.value.trim();
    els.specTitle.textContent = value || "未名试片";
  }

  function applyState(options) {
    options = options || {};
    var g = GLAZES[state.glaze];
    var t = THEMES[state.theme];
    var d = DENSITIES[state.density];
    var r = recipeInfo();
    var pv = els.preview;

    /* 预览独立主题 / 疏密 / 圆角 / 釉色变量 */
    pv.setAttribute("data-lj-theme", state.theme);
    pv.setAttribute("data-lj-density", state.density);
    var palette = paletteVars(state.glaze, state.theme);
    Object.keys(palette).forEach(function (name) { pv.style.setProperty(name, palette[name]); });
    var rv = radiusVars(state.radius);
    Object.keys(rv).forEach(function (name) { pv.style.setProperty(name, rv[name]); });
    Object.keys(d.vars).forEach(function (name) { pv.style.setProperty(name, d.vars[name]); });

    /* 页面装饰：窑火与度盘随釉色变化（不影响语义色） */
    page.style.setProperty("--lab-glaze-a", g.deco.a);
    page.style.setProperty("--lab-glaze-b", g.deco.b);
    page.style.setProperty("--lab-glaze-c", g.deco.c);

    /* 控制台状态 */
    setGroup("[data-glaze]", "data-glaze", state.glaze);
    setGroup("[data-theme]", "data-theme", state.theme);
    setGroup("[data-density]", "data-density", state.density);
    setGroup("[data-recipe]", "data-recipe", r.preset ? r.preset.id : "");
    if (els.range) {
      if (String(els.range.value) !== String(state.radius)) els.range.value = String(state.radius);
      els.range.setAttribute("aria-valuetext", state.radius + " 度，" + (state.radius === 0 ? "直角" : state.radius >= 20 ? "极润" : state.radius >= 10 ? "方中带润" : "微润"));
    }
    if (els.radiusOut) els.radiusOut.textContent = String(state.radius);
    if (els.glazeLabel) els.glazeLabel.textContent = g.name;
    if (els.themeLabel) els.themeLabel.textContent = t.name;
    if (els.densityLabel) els.densityLabel.textContent = d.name;

    /* 舞台 / 度盘读数 */
    if (els.stageNo) els.stageNo.textContent = r.stageNo;
    if (els.stageEyebrow) els.stageEyebrow.textContent = t.name + " · " + g.name + (r.preset ? "" : " · 自定");
    if (els.stageName) els.stageName.textContent = r.name;
    if (els.degGlaze) els.degGlaze.textContent = g.name;
    if (els.degTheme) els.degTheme.textContent = t.name;
    if (els.degRadius) els.degRadius.textContent = String(state.radius);
    if (els.degDensity) els.degDensity.textContent = d.name;
    if (els.dialNo) els.dialNo.textContent = r.dialNo;
    if (els.dialName) els.dialName.textContent = r.name;

    /* 试片文案 */
    if (els.specDesc) els.specDesc.textContent = g.desc;
    if (els.formulaGlaze) els.formulaGlaze.textContent = g.name;
    if (els.formulaBadge) els.formulaBadge.textContent = g.name;
    if (els.formulaTone) els.formulaTone.textContent = g.tone;
    if (els.formulaSurface) els.formulaSurface.textContent = g.surface;
    syncSpecName();

    /* 窑谱 */
    var code = buildCode();
    els.code.textContent = code;
    els.code.innerHTML = highlightCode(code);
    if (els.exportMeta) els.exportMeta.textContent = degreesText();
    if (els.exportName) els.exportName.textContent = r.name;
    if (els.status && !options.rolling) els.status.textContent = "当前：" + r.name + " · " + r.label;
    if (els.copyBtn) {
      els.copyBtn.classList.remove("is-copied");
      if (els.copyLabel) els.copyLabel.textContent = "复制窑谱";
    }
    if (!options.rolling) saveState();
  }

  /* ---- 四度操作 ----------------------------------------------------------- */
  function setGlaze(key) {
    if (!GLAZES[key]) return;
    state.glaze = key;
    if (els.specName) els.specName.value = GLAZES[key].name + "·初火";
    applyState();
  }
  function setTheme(key) {
    if (!THEMES[key]) return;
    state.theme = key;
    applyState();
  }
  function setDensity(key) {
    if (!DENSITIES[key]) return;
    state.density = key;
    applyState();
  }
  function setRadius(value) {
    state.radius = clampInt(value, 0, 24);
    applyState();
  }
  function applyPreset(id, quiet) {
    var preset = null;
    for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === id) preset = PRESETS[i];
    if (!preset) return;
    state.glaze = preset.glaze;
    state.theme = preset.theme;
    state.radius = preset.radius;
    state.density = preset.density;
    if (els.specName) els.specName.value = GLAZES[state.glaze].name + "·初火";
    applyState();
    if (!quiet) toast({ title: "已换窑方", message: preset.name + " · " + degreesText(), tone: "info", duration: 2400 });
  }
  function resetAll() {
    if (firing) return;
    state = { glaze: DEFAULT_STATE.glaze, theme: DEFAULT_STATE.theme, radius: DEFAULT_STATE.radius, density: DEFAULT_STATE.density };
    if (els.specName) els.specName.value = GLAZES[state.glaze].name + "·初火";
    applyState();
    toast({ title: "已重置窑口", message: "回到初始窑方：素绢·青岚。", tone: "info", duration: 2600 });
  }

  /* ---- 窑变：随机配方 + 滚动釉色 + 印章微动 + toast ----------------------- */
  function finishFire(finalPick) {
    firing = false;
    if (fireInterval) { window.clearInterval(fireInterval); fireInterval = null; }
    if (fireTimer) { window.clearTimeout(fireTimer); fireTimer = null; }
    if (finalPick) {
      state.glaze = finalPick.glaze;
      state.theme = finalPick.theme;
      state.radius = finalPick.radius;
      state.density = finalPick.density;
      if (els.specName) els.specName.value = GLAZES[state.glaze].name + "·初火";
    }
    applyState();
    if (els.fireBtn) { els.fireBtn.disabled = false; els.fireBtn.classList.remove("is-firing"); els.fireBtn.removeAttribute("aria-busy"); }
    if (els.altFireBtn) { els.altFireBtn.disabled = false; els.altFireBtn.classList.remove("is-firing"); els.altFireBtn.removeAttribute("aria-busy"); }
    if (els.fireLabel) els.fireLabel.textContent = "窑变";
    els.preview.classList.remove("is-firing");
    page.classList.remove("is-firing");
    var r = recipeInfo();
    toast({ title: "窑变已成", message: "出窑：" + r.name + "（" + degreesText() + "）", tone: "success", duration: 3800 });
  }

  function startFire() {
    if (firing) return;
    firing = true;
    var initialKey = stateKey(state);
    var candidates = PRESETS.filter(function (preset) { return stateKey(preset) !== initialKey; });
    if (!candidates.length) candidates = PRESETS.slice();
    var finalPick = candidates[Math.floor(Math.random() * candidates.length)];
    if (els.fireBtn) {
      els.fireBtn.classList.remove("is-firing");
      void els.fireBtn.offsetWidth;
      els.fireBtn.classList.add("is-firing");
      els.fireBtn.setAttribute("aria-busy", "true");
      els.fireBtn.disabled = true;
    }
    if (els.altFireBtn) { els.altFireBtn.classList.add("is-firing"); els.altFireBtn.setAttribute("aria-busy", "true"); els.altFireBtn.disabled = true; }
    els.preview.classList.remove("is-firing");
    void els.preview.offsetWidth;
    els.preview.classList.add("is-firing");
    page.classList.add("is-firing");

    if (reduceMotion) { finishFire(finalPick); return; }

    if (els.fireLabel) els.fireLabel.textContent = "窑变中";
    var ticks = 0;
    var totalTicks = 8;
    var last = null;
    fireInterval = window.setInterval(function () {
      ticks += 1;
      var pick = PRESETS[Math.floor(Math.random() * PRESETS.length)];
      if (last && pick === last) pick = PRESETS[(PRESETS.indexOf(pick) + 1) % PRESETS.length];
      if (ticks >= totalTicks) pick = finalPick;
      last = pick;
      state.glaze = pick.glaze;
      state.theme = pick.theme;
      state.radius = pick.radius;
      state.density = pick.density;
      if (els.specName) els.specName.value = GLAZES[state.glaze].name + "·初火";
      applyState({ rolling: true });
      if (ticks >= totalTicks) {
        window.clearInterval(fireInterval);
        fireInterval = null;
        fireTimer = window.setTimeout(function () { finishFire(finalPick); }, 140);
      }
    }, 95);
  }

  /* ---- 复制窑谱 / 试片互动 ------------------------------------------------- */
  function feedbackCopy(ok) {
    if (!els.copyBtn) return;
    if (els.copyLabel) els.copyLabel.textContent = ok ? "已复制" : "复制失败";
    els.copyBtn.classList.toggle("is-copied", ok);
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      if (!els.copyBtn) return;
      els.copyBtn.classList.remove("is-copied");
      if (els.copyLabel) els.copyLabel.textContent = "复制窑谱";
    }, 1900);
  }
  function copyRecipe() {
    var text = buildCode();
    copyText(text).then(function (ok) {
      feedbackCopy(ok);
      if (ok) {
        toast({ title: "窑谱已复制", message: "四度变量已写入剪贴板，粘贴进样式即可入窑。", tone: "success", duration: 3000 });
      } else {
        toast({ title: "复制未成功", message: "请选中代码块手动复制，或检查浏览器剪贴板权限。", tone: "warning", duration: 3600 });
      }
    });
  }
  function shareRecipe() {
    var r = recipeInfo();
    var url = (location.origin || "") + "/playground.html";
    var text = "钧唯工坊 · 四度窑变\n配方：" + r.name + "\n" + degreesText() + "\n" + url;
    copyText(text).then(function (ok) {
      if (ok) toast({ title: "试片已复制", message: "配方 " + r.name + " 已复制，可分享给同窑好友。", tone: "success", duration: 3000 });
      else toast({ title: "分享未成功", message: "浏览器未允许写入剪贴板，请稍后再试。", tone: "warning" });
    });
  }
  function runDemo(kind) {
    if (kind === "kiln") {
      if (firing) return;
      var name = els.specTitle ? els.specTitle.textContent : "试片";
      els.preview.classList.remove("is-firing");
      void els.preview.offsetWidth;
      els.preview.classList.add("is-firing");
      page.classList.add("is-firing");
      window.setTimeout(function () { els.preview.classList.remove("is-firing"); page.classList.remove("is-firing"); }, 950);
      toast({ title: "开窑大吉", message: "第 07 窑试片已取出：「" + name + "」，釉面温润，请查收。", tone: "success", duration: 3600 });
    } else if (kind === "save") {
      saveState();
      toast({ title: "已存为配方", message: "「" + recipeInfo().name + "」已写入浏览器窑谱，刷新后仍在。", tone: "success", duration: 3000 });
    } else if (kind === "share") {
      shareRecipe();
    }
  }

  /* ---- 事件绑定 ----------------------------------------------------------- */
  page.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var recipeBtn = target.closest("[data-recipe]");
    if (recipeBtn) { applyPreset(recipeBtn.getAttribute("data-recipe")); return; }
    var glazeBtn = target.closest("[data-glaze]");
    if (glazeBtn) { setGlaze(glazeBtn.getAttribute("data-glaze")); return; }
    var themeBtn = target.closest("[data-theme]");
    if (themeBtn) { setTheme(themeBtn.getAttribute("data-theme")); return; }
    var densityBtn = target.closest("[data-density]");
    if (densityBtn) { setDensity(densityBtn.getAttribute("data-density")); return; }
    var demoBtn = target.closest("[data-lab-demo]");
    if (demoBtn) { runDemo(demoBtn.getAttribute("data-lab-demo")); return; }
    var fireBtn = target.closest("[data-fire], [data-fire-alt]");
    if (fireBtn) { startFire(); return; }
    var resetBtn = target.closest("[data-reset]");
    if (resetBtn) { resetAll(); return; }
    var copyBtn = target.closest("[data-copy-recipe]");
    if (copyBtn) { copyRecipe(); return; }
  });

  if (els.range) {
    els.range.addEventListener("input", function () { setRadius(els.range.value); });
  }
  if (els.specName) {
    els.specName.addEventListener("input", syncSpecName);
  }

  /* 单选组方向键：让色度 / 明度 / 疏密可以用键盘完整操作 */
  Array.prototype.slice.call(page.querySelectorAll("[role=radiogroup]")).forEach(function (group) {
    group.addEventListener("keydown", function (event) {
      var key = event.key;
      if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].indexOf(key) === -1) return;
      var buttons = Array.prototype.slice.call(group.querySelectorAll("[role=radio]"));
      if (!buttons.length) return;
      var current = buttons.indexOf(document.activeElement);
      if (current === -1) current = buttons.indexOf(group.querySelector(".is-active"));
      if (current === -1) current = 0;
      var next = current;
      if (key === "ArrowRight" || key === "ArrowDown") next = (current + 1) % buttons.length;
      if (key === "ArrowLeft" || key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length;
      if (key === "Home") next = 0;
      if (key === "End") next = buttons.length - 1;
      event.preventDefault();
      buttons[next].focus();
      buttons[next].click();
    });
  });

  /* ---- 初始化 ------------------------------------------------------------- */
  var restored = loadState();
  if (restored) state = restored;
  if (els.specName) els.specName.value = GLAZES[state.glaze].name + "·初火";
  applyState();
  root.classList.add("lab-ready");
})();

