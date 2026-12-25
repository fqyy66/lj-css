/* ==========================================================================
 * 钧唯造物 / IN PRACTICE — 场景切换、观澜潮汐台、钧物选物、钧唯提案预约
 * 依赖：dist/lanjun.js（window.LJ）与 site.js；若运行时缺失，页面自带降级。
 * ========================================================================== */
(function () {
  "use strict";

  var page = document.querySelector(".pat-page");
  if (!page) return;

  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var hasLJ = !!(window.LJ && typeof window.LJ.toast === "function");

  function $(selector, ctx) { return (ctx || document).querySelector(selector); }
  function $$(selector, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(selector)); }
  function setText(selector, value) { var el = $(selector); if (el) el.textContent = value; }
  function money(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function scrollToEl(el) { if (!el) return; el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); }

  /* ---- Toast：优先 LJ 运行时，缺失时降级 -------------------------------- */
  function toast(options) {
    options = options || {};
    if (hasLJ) {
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

  /* ========================================================================
   * 01 · 场景切换
   * ====================================================================== */
  var SCENES = ["guanlan", "junwu", "junwei"];
  var SCENE_NAMES = { guanlan: "01 观澜 · 潮汐观测台", junwu: "02 钧物 · 窑器选物", junwei: "03 钧唯 · 品牌提案" };
  var currentScene = "guanlan";

  function activateScene(id, options) {
    if (SCENES.indexOf(id) === -1) return;
    options = options || {};
    currentScene = id;
    $$("[data-pat-scene]").forEach(function (btn) {
      var on = btn.getAttribute("data-pat-scene") === id;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
      btn.setAttribute("tabindex", on ? "0" : "-1");
    });
    $$("[data-pat-panel]").forEach(function (panel) {
      var on = panel.getAttribute("data-pat-panel") === id;
      panel.classList.toggle("is-active", on);
      if (on) panel.removeAttribute("hidden"); else panel.setAttribute("hidden", "");
    });
    setText("[data-pat-live]", "当前场景：" + SCENE_NAMES[id]);
    if (options.hash !== false) {
      try { history.replaceState(null, "", "#" + id); } catch (e) { /* file protocol */ }
    }
    if (options.scroll) scrollToEl($("#scenes"));
  }

  $$("[data-pat-scene]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateScene(btn.getAttribute("data-pat-scene"), { scroll: true });
    });
  });
  $$("[data-pat-next]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateScene(btn.getAttribute("data-pat-next"), { scroll: true });
    });
  });
  $$("[data-pat-jump]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      activateScene(link.getAttribute("data-pat-jump"), { scroll: true });
    });
  });

  /* 切换器键盘：左右方向键 / Home / End */
  var switcher = $(".pat-switcher");
  if (switcher) {
    switcher.addEventListener("keydown", function (event) {
      var key = event.key;
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(key) === -1) return;
      var buttons = $$("[data-pat-scene]", switcher);
      if (!buttons.length) return;
      var current = buttons.indexOf(document.activeElement);
      if (current === -1) current = buttons.indexOf($("[data-pat-scene].is-active", switcher));
      if (current === -1) current = 0;
      var next = current;
      if (key === "ArrowRight") next = (current + 1) % buttons.length;
      if (key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
      if (key === "Home") next = 0;
      if (key === "End") next = buttons.length - 1;
      event.preventDefault();
      buttons[next].focus();
      buttons[next].click();
    });
  }

  window.addEventListener("hashchange", function () {
    var hash = (location.hash || "").replace("#", "");
    if (SCENES.indexOf(hash) !== -1 && hash !== currentScene) activateScene(hash, { hash: false, scroll: true });
  });

  /* ========================================================================
   * 02 · 观澜 · 潮汐观测台
   * ====================================================================== */
  var TIDE = {
    "24h": {
      label: "过去 24 小时",
      measured: [2.72, 3.28, 4.16, 3.62, 2.92, 2.42, 2.30, 2.66, 3.18, 3.64, 3.82, 3.58, 3.42],
      predicted: [2.68, 3.10, 3.86, 3.58, 3.02, 2.52, 2.38, 2.58, 3.02, 3.48, 3.78, 3.64, 3.50],
      xLabels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "现在"],
      high: 4.16, low: 2.30, highTime: "04:00", lowTime: "12:00",
      kpi: { now: "3.42", nowDelta: "+0.18 m", high: "4.16", highDelta: "+0.12 m", range: "1.86", rangeDelta: "+0.06 m" },
      notes: { now: "较一小时前", high: "较昨日", range: "较前一日" },
      hints: { high: "24 小时内 · 04:00 高潮", range: "中潮 · 渐强" },
      aria: "澜屿站过去 24 小时潮位曲线：04:00 高潮 4.16 米，12:00 低潮 2.30 米，当前 3.42 米。"
    },
    "72h": {
      label: "过去 72 小时",
      measured: [2.94, 3.46, 3.98, 4.38, 4.02, 3.42, 2.86, 2.36, 2.24, 2.58, 3.06, 3.52, 3.42],
      predicted: [3.02, 3.42, 3.90, 4.22, 3.94, 3.32, 2.80, 2.44, 2.36, 2.66, 3.12, 3.56, 3.50],
      xLabels: ["周五 00:00", "周五 12:00", "周六 00:00", "周六 12:00", "周日 00:00", "周日 12:00", "现在"],
      high: 4.38, low: 2.24, highTime: "周五 18:00", lowTime: "周日 00:00",
      kpi: { now: "3.42", nowDelta: "+0.08 m", high: "4.38", highDelta: "+0.22 m", range: "2.14", rangeDelta: "+0.28 m" },
      notes: { now: "较昨日同期", high: "较上周", range: "较上周" },
      hints: { high: "72 小时内 · 周五 18:00 高潮", range: "大潮 · 渐强" },
      aria: "澜屿站过去 72 小时潮位曲线：周五 18:00 高潮 4.38 米，周日 00:00 低潮 2.24 米，当前 3.42 米。"
    },
    "7d": {
      label: "过去 7 天",
      measured: [2.86, 3.52, 3.92, 3.58, 2.98, 2.44, 2.11, 2.48, 3.06, 3.68, 4.42, 3.94, 3.42],
      predicted: [2.80, 3.38, 3.86, 3.72, 3.10, 2.56, 2.28, 2.52, 3.00, 3.58, 4.26, 3.98, 3.52],
      xLabels: ["周一", "周二", "周三", "周四", "周五", "周六", "今日"],
      high: 4.42, low: 2.11, highTime: "周六 04:20", lowTime: "周四 10:10",
      kpi: { now: "3.42", nowDelta: "+0.12 m", high: "4.42", highDelta: "+0.14 m", range: "2.31", rangeDelta: "+0.17 m" },
      notes: { now: "较上周同期", high: "较上周", range: "较上周" },
      hints: { high: "7 天内 · 周六 04:20 高潮", range: "大潮 · 渐强" },
      aria: "澜屿站过去 7 天潮位曲线：周六 04:20 高潮 4.42 米，周四 10:10 低潮 2.11 米，当前 3.42 米。"
    }
  };
  var currentTideRange = "24h";

  function smoothPath(points) {
    var d = "M" + points[0][0].toFixed(1) + " " + points[0][1].toFixed(1);
    for (var i = 0; i < points.length - 1; i++) {
      var p0 = points[i - 1] || points[i];
      var p1 = points[i];
      var p2 = points[i + 1];
      var p3 = points[i + 2] || p2;
      var c1x = p1[0] + (p2[0] - p0[0]) / 6;
      var c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6;
      var c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += " C" + c1x.toFixed(1) + " " + c1y.toFixed(1) + " " + c2x.toFixed(1) + " " + c2y.toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
    }
    return d;
  }

  function renderTide(key, animate) {
    var data = TIDE[key];
    if (!data) return;
    currentTideRange = key;
    var svg = $("[data-tide-chart]");
    if (!svg) return;
    var W = 720, H = 250, L = 40, R = 14, T = 22, B = 36;
    var plotW = W - L - R, plotH = H - T - B, yMax = 5;
    function X(i) { return L + (i / (data.measured.length - 1)) * plotW; }
    function Y(v) { return T + (1 - v / yMax) * plotH; }
    var mPts = data.measured.map(function (v, i) { return [X(i), Y(v)]; });
    var pPts = data.predicted.map(function (v, i) { return [X(i), Y(v)]; });
    var mD = smoothPath(mPts), pD = smoothPath(pPts);
    var areaD = mD + " L" + X(data.measured.length - 1).toFixed(1) + " " + Y(0).toFixed(1) + " L" + X(0).toFixed(1) + " " + Y(0).toFixed(1) + " Z";
    var peak = 0, low = 0;
    data.measured.forEach(function (v, i) {
      if (v > data.measured[peak]) peak = i;
      if (v < data.measured[low]) low = i;
    });
    var parts = [];
    parts.push(`<defs><linearGradient id="patTideGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" class="pat-chart__stop-a"></stop><stop offset="56%" class="pat-chart__stop-b"></stop><stop offset="100%" class="pat-chart__stop-c"></stop></linearGradient></defs>`);
    for (var v = 0; v <= yMax; v++) {
      var yy = Y(v).toFixed(1);
      parts.push(`<line class="pat-chart__grid" x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}"></line>`);
      parts.push(`<text class="pat-chart__tick" x="${L - 8}" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`);
    }
    parts.push(`<text class="pat-chart__tick" x="8" y="14">m</text>`);
    for (var k = 0; k < data.xLabels.length; k++) {
      var idx = Math.round(k * (data.measured.length - 1) / (data.xLabels.length - 1));
      parts.push(`<text class="pat-chart__xlabel" x="${X(idx).toFixed(1)}" y="${H - 12}" text-anchor="middle">${data.xLabels[k]}</text>`);
    }
    parts.push(`<path class="pat-chart__area" d="${areaD}"></path>`);
    parts.push(`<path class="pat-chart__pred" d="${pD}"></path>`);
    parts.push(`<path class="pat-chart__line" d="${mD}"></path>`);
    data.measured.forEach(function (v, i) {
      parts.push(`<circle class="pat-chart__dot" cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="2.3"></circle>`);
    });
    parts.push(`<circle class="pat-chart__dot pat-chart__dot--peak" cx="${X(peak).toFixed(1)}" cy="${Y(data.measured[peak]).toFixed(1)}" r="4.2"></circle>`);
    parts.push(`<circle class="pat-chart__dot pat-chart__dot--low" cx="${X(low).toFixed(1)}" cy="${Y(data.measured[low]).toFixed(1)}" r="4.2"></circle>`);
    parts.push(`<text class="pat-chart__label" x="${X(peak).toFixed(1)}" y="${Math.max(14, Y(data.measured[peak]) - 11).toFixed(1)}" text-anchor="middle">高潮 ${data.measured[peak].toFixed(2)} m</text>`);
    parts.push(`<text class="pat-chart__label pat-chart__label--muted" x="${X(low).toFixed(1)}" y="${Math.min(H - 44, Y(data.measured[low]) + 17).toFixed(1)}" text-anchor="middle">低潮 ${data.measured[low].toFixed(2)} m</text>`);
    svg.innerHTML = parts.join("");
    svg.setAttribute("aria-label", data.aria);
    if (animate !== false) {
      svg.classList.remove("is-redraw");
      void svg.getBoundingClientRect();
      svg.classList.add("is-redraw");
      window.setTimeout(function () { svg.classList.remove("is-redraw"); }, 540);
    }

    /* KPI / 读数 / 图注 */
    setText('[data-tide-kpi="now"]', data.kpi.now);
    setText('[data-tide-kpi="high"]', data.kpi.high);
    setText('[data-tide-kpi="range"]', data.kpi.range);
    setText('[data-tide-delta="now"]', data.kpi.nowDelta);
    setText('[data-tide-delta="high"]', data.kpi.highDelta);
    setText('[data-tide-delta="range"]', data.kpi.rangeDelta);
    setText('[data-tide-note="now"]', data.notes.now);
    setText('[data-tide-note="high"]', data.notes.high);
    setText('[data-tide-note="range"]', data.notes.range);
    setText('[data-tide-hint="high"]', data.hints.high);
    setText('[data-tide-hint="range"]', data.hints.range);
    setText("[data-tide-range-label]", data.label);
    setText('[data-tide-foot="high"]', data.high.toFixed(2) + " m");
    setText('[data-tide-foot="low"]', data.low.toFixed(2) + " m");
    setText('[data-tide-foot="high-time"]', data.highTime);
    setText('[data-tide-foot="low-time"]', data.lowTime);
    $$("[data-tide-range]").forEach(function (btn) {
      var on = btn.getAttribute("data-tide-range") === key;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  $$("[data-tide-range]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-tide-range");
      if (key !== currentTideRange) renderTide(key, true);
    });
  });

  /* 站点筛选 */
  var tideFilter = "all";
  function applyTideFilter() {
    var rows = $$("[data-tide-rows] tr");
    var visible = 0;
    rows.forEach(function (row) {
      var show = tideFilter === "all" || row.getAttribute("data-status") === tideFilter;
      row.hidden = !show;
      if (show) visible += 1;
    });
    setText("[data-tide-count]", "显示 " + visible + " / " + rows.length + " 站");
    $$("[data-tide-filter]").forEach(function (btn) {
      var on = btn.getAttribute("data-tide-filter") === tideFilter;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }
  $$("[data-tide-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      tideFilter = btn.getAttribute("data-tide-filter") || "all";
      applyTideFilter();
    });
  });

  /* 侧栏定位 */
  $$("[data-tide-goto]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-tide-goto"));
      if (!target) return;
      $$("[data-tide-goto]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      scrollToEl(target);
    });
  });

  /* 刷新 / 导出简报 */
  function refreshTide() {
    var btn = $("[data-tide-refresh]");
    if (!btn || btn.disabled) return;
    btn.disabled = true;
    btn.classList.add("is-spinning");
    window.setTimeout(function () {
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");
      setText("[data-tide-sync]", hh + ":" + mm);
      btn.classList.remove("is-spinning");
      btn.disabled = false;
      renderTide(currentTideRange, true);
      toast({ title: "潮汐数据已同步", message: "澜屿站 · " + hh + ":" + mm + " 实测数据已更新，曲线已重绘。", tone: "success", duration: 3000 });
    }, reduceMotion ? 260 : 720);
  }
  var tideRefresh = $("[data-tide-refresh]");
  if (tideRefresh) tideRefresh.addEventListener("click", refreshTide);
  var tideBrief = $("[data-tide-brief]");
  if (tideBrief) {
    tideBrief.addEventListener("click", function () {
      toast({ title: "简报已生成", message: "已按「" + TIDE[currentTideRange].label + "」生成潮汐简报，可发送至值班邮箱。", tone: "success", duration: 3200 });
    });
  }

  /* ========================================================================
   * 03 · 钧物 · 窑器选物
   * ====================================================================== */
  var SHOP = {
    glazes: {
      qinglan: { name: "青岚", label: "青岚 · 雨后远山", price: 2680 },
      juncopper: { name: "钧铜", label: "钧铜 · 秋日旧铜", price: 2880 },
      cinnabar: { name: "朱砂", label: "朱砂 · 岁朝新桃", price: 2980 },
      plum: { name: "窑紫", label: "窑紫 · 暮色夜宴", price: 2980 },
      celadon: { name: "天青", label: "天青 · 雨过天青", price: 2680 }
    },
    specs: {
      standard: { label: "标准器 · 高 28cm", short: "标准器", delta: 0, size: "高 28cm · 腹径 15cm · 口径 8cm" },
      small: { label: "小器 · 高 20cm", short: "小器", delta: -400, size: "高 20cm · 腹径 11cm · 口径 6cm" },
      gift: { label: "礼盒装 · 附茶席", short: "礼盒装", delta: 320, size: "高 28cm · 腹径 15cm · 口径 8cm" }
    }
  };
  var shop = { glaze: "celadon", spec: "standard", qty: 1, bag: 0, fav: false, favBase: 128 };

  function shopUnit() { return SHOP.glazes[shop.glaze].price + SHOP.specs[shop.spec].delta; }
  function shopTotal() { return shopUnit() * shop.qty; }

  function setShopNav(key) {
    $$(".pat-shop__navlink").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-shop-goto") === key);
    });
  }

  function renderShop() {
    var root = $("[data-shop]");
    if (!root) return;
    var g = SHOP.glazes[shop.glaze];
    var sp = SHOP.specs[shop.spec];
    root.setAttribute("data-shop-glaze", shop.glaze);
    setText("[data-shop-glaze-name]", g.name);
    setText("[data-shop-glaze-label]", g.label);
    setText("[data-shop-spec-label]", sp.label);
    setText("[data-shop-size]", sp.size);
    setText("[data-shop-material]", g.name + "釉 · 长石 / 石英 / 草木灰 / 铜铁发色");
    setText("[data-shop-price]", money(shopUnit()));
    setText("[data-shop-total]", money(shopTotal()));
    setText("[data-shop-qty-val]", String(shop.qty));
    setText("[data-shop-bag-count]", String(shop.bag));
    setText("[data-shop-fav-note]", (shop.favBase + (shop.fav ? 1 : 0)) + " 人已收藏");
    $$("button[data-shop-glaze]").forEach(function (btn) {
      var on = btn.getAttribute("data-shop-glaze") === shop.glaze;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    $$("button[data-shop-spec]").forEach(function (btn) {
      var on = btn.getAttribute("data-shop-spec") === shop.spec;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    var fav = $("[data-shop-fav]");
    if (fav) {
      fav.setAttribute("aria-pressed", String(shop.fav));
      fav.setAttribute("aria-label", shop.fav ? "取消收藏此器" : "收藏此器");
    }
  }

  function bumpBag() {
    var count = $("[data-shop-bag-count]");
    if (!count) return;
    count.classList.remove("is-bump");
    void count.offsetWidth;
    count.classList.add("is-bump");
  }

  function addToBag(name, price, qty) {
    shop.bag += qty;
    renderShop();
    bumpBag();
    toast({ title: "已加入购物袋", message: name + " × " + qty + " · 小计 ¥" + money(price * qty), tone: "success", duration: 3000 });
  }

  $$("button[data-shop-glaze]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-shop-glaze");
      if (!SHOP.glazes[key] || key === shop.glaze) return;
      shop.glaze = key;
      renderShop();
    });
  });
  $$("button[data-shop-spec]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-shop-spec");
      if (!SHOP.specs[key] || key === shop.spec) return;
      shop.spec = key;
      renderShop();
    });
  });
  $$("button[data-shop-qty]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var step = parseInt(btn.getAttribute("data-shop-qty"), 10) || 0;
      var next = Math.min(9, Math.max(1, shop.qty + step));
      if (next === shop.qty) return;
      shop.qty = next;
      renderShop();
    });
  });
  var shopAdd = $("[data-shop-add]");
  if (shopAdd) {
    shopAdd.addEventListener("click", function () {
      var g = SHOP.glazes[shop.glaze];
      var sp = SHOP.specs[shop.spec];
      var name = g.name + "釉 · 玉壶春瓶" + (shop.spec === "standard" ? "" : " · " + sp.short);
      addToBag(name, shopUnit(), shop.qty);
    });
  }
  var shopFav = $("[data-shop-fav]");
  if (shopFav) {
    shopFav.addEventListener("click", function () {
      shop.fav = !shop.fav;
      renderShop();
      if (shop.fav) toast({ title: "已收藏此器", message: "开窑与补货时，我们会第一时间提醒你。", tone: "info", duration: 2400 });
      else toast({ title: "已取消收藏", message: "这件器物已从你的收藏中移除。", tone: "info", duration: 2200 });
    });
  }
  var shopBag = $("[data-shop-bag]");
  if (shopBag) {
    shopBag.addEventListener("click", function () {
      if (shop.bag === 0) toast({ title: "购物袋还是空的", message: "先挑一件喜欢的器物；一器一窑，窑变无双。", tone: "info", duration: 2600 });
      else toast({ title: "购物袋 · " + shop.bag + " 件", message: "购物袋中已有 " + shop.bag + " 件器物；结算将在第 07 窑正式开售时开放。", tone: "info", duration: 3000 });
    });
  }
  $$("[data-shop-rec-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-shop-rec-add") || "同窑器物";
      var price = parseInt(btn.getAttribute("data-shop-rec-price"), 10) || 0;
      addToBag(name, price, 1);
    });
  });
  $$("[data-shop-goto]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-shop-goto");
      setShopNav(key);
      if (key === "top") { scrollToEl($("#junwu-top")); return; }
      var tab = $('.pat-shop__tabs [data-lj-tab="' + key + '"]');
      if (tab) tab.click();
      scrollToEl($("#junwu-details"));
    });
  });
  var shopTabs = $(".pat-shop__tabs");
  if (shopTabs) {
    shopTabs.addEventListener("lj:tabchange", function (event) {
      var key = event.detail && event.detail.key;
      if (key === "story") setShopNav("top");
      else if (key === "kiln" || key === "care") setShopNav(key);
    });
  }

  /* ========================================================================
   * 04 · 钧唯 · 品牌提案：预约表单
   * ====================================================================== */
  var reserveForm = $("[data-reserve-form]");
  var reserveOverlay = document.getElementById("pat-reserve");

  function closeOverlayById(id) {
    if (window.LJ && typeof window.LJ.close === "function") { window.LJ.close(id); return; }
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lj-no-scroll");
  }

  function reserveFields() {
    if (!reserveForm) return null;
    return {
      name: reserveForm.querySelector('[name="name"]'),
      contact: reserveForm.querySelector('[name="contact"]'),
      org: reserveForm.querySelector('[name="org"]'),
      session: reserveForm.querySelector('[name="session"]'),
      error: $("[data-reserve-error]")
    };
  }
  function markReserveField(name, invalid) {
    var wrap = reserveForm ? reserveForm.querySelector('[data-field="' + name + '"]') : null;
    if (wrap) wrap.classList.toggle("lj-field--invalid", invalid);
  }
  function validateReserve() {
    var fields = reserveFields();
    if (!fields) return null;
    var nameOk = !!(fields.name && fields.name.value.trim().length > 0);
    var contactOk = !!(fields.contact && fields.contact.value.trim().length > 0);
    markReserveField("name", !nameOk);
    markReserveField("contact", !contactOk);
    if (fields.error) fields.error.hidden = nameOk && contactOk;
    if (!nameOk) { if (fields.name) fields.name.focus(); return null; }
    if (!contactOk) { if (fields.contact) fields.contact.focus(); return null; }
    return {
      name: fields.name.value.trim(),
      contact: fields.contact.value.trim(),
      org: fields.org ? fields.org.value.trim() : "",
      session: fields.session ? fields.session.value : "14:00"
    };
  }
  if (reserveForm) {
    reserveForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = validateReserve();
      if (!data) return;
      closeOverlayById("pat-reserve");
      toast({
        title: "预约已记录",
        message: "谢谢，" + data.name + "。确认函将于 3 个工作日内发送至 " + data.contact + "；场次：" + data.session + "。",
        tone: "success",
        duration: 4400
      });
      reserveForm.reset();
      markReserveField("name", false);
      markReserveField("contact", false);
      var err = $("[data-reserve-error]");
      if (err) err.hidden = true;
    });
    reserveForm.addEventListener("input", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var wrap = target.closest("[data-field]");
      if (wrap) wrap.classList.remove("lj-field--invalid");
      var fields = reserveFields();
      if (fields && fields.error && fields.name && fields.contact) {
        if (fields.name.value.trim() && fields.contact.value.trim()) fields.error.hidden = true;
      }
    });
    reserveForm.addEventListener("change", function (event) {
      var target = event.target;
      if (target && target.closest) { var wrap = target.closest("[data-field]"); if (wrap) wrap.classList.remove("lj-field--invalid"); }
    });
  }
  if (reserveOverlay) {
    reserveOverlay.addEventListener("click", function (event) {
      if (event.target === reserveOverlay) {
        var err = $("[data-reserve-error]");
        if (err) err.hidden = true;
        markReserveField("name", false);
        markReserveField("contact", false);
      }
    });
  }

  function clearReserveValidation() {
    if (!reserveForm) return;
    markReserveField("name", false);
    markReserveField("contact", false);
    $$(".lj-field--invalid", reserveForm).forEach(function (el) { el.classList.remove("lj-field--invalid"); });
    var err = $("[data-reserve-error]");
    if (err) err.hidden = true;
  }

  /* 声明式 toast 与提案全文 */
  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var reserveOpen = target.closest('[data-lj-open="pat-reserve"]');
    if (reserveOpen) clearReserveValidation();
    var patToast = target.closest("[data-pat-toast]");
    if (patToast) {
      event.preventDefault();
      toast({ title: "钧唯提案", message: patToast.getAttribute("data-pat-toast") || "", tone: "info", duration: 3600 });
      return;
    }
    var shopToast = target.closest("[data-shop-toast]");
    if (shopToast) {
      event.preventDefault();
      toast({ title: "钧物 · 第 07 窑", message: shopToast.getAttribute("data-shop-toast") || "", tone: "info", duration: 3400 });
    }
  });

  /* ========================================================================
   * 05 · 运行时缺失时的降级（LJ 正常加载时不会执行）
   * ====================================================================== */
  if (!hasLJ) {
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var openBtn = target.closest("[data-lj-open]");
      if (openBtn) {
        event.preventDefault();
        var el = document.getElementById(openBtn.getAttribute("data-lj-open"));
        if (el) {
          el.classList.add("is-open");
          el.setAttribute("aria-hidden", "false");
          document.body.classList.add("lj-no-scroll");
          var first = el.querySelector("input, select, button, a[href]");
          if (first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 60);
        }
        return;
      }
      var closeBtn = target.closest("[data-lj-close]");
      if (closeBtn) {
        event.preventDefault();
        var overlayEl = closeBtn.closest("[data-lj-overlay]");
        if (overlayEl) closeOverlayById(overlayEl.id);
        return;
      }
      if (target.matches && target.matches("[data-lj-overlay]")) { closeOverlayById(target.id); return; }
      var dismissBtn = target.closest("[data-lj-dismiss]");
      if (dismissBtn) {
        event.preventDefault();
        var box = dismissBtn.closest(".lj-alert, .lj-toast");
        if (box) { box.classList.add("is-leaving"); window.setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 240); }
        return;
      }
      var tab = target.closest("[data-lj-tab]");
      if (tab) {
        var root = tab.closest("[data-lj-tabs]");
        if (!root) return;
        var key = tab.getAttribute("data-lj-tab");
        $$("[data-lj-tab]", root).forEach(function (t) {
          var on = t === tab;
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-selected", String(on));
          t.setAttribute("tabindex", on ? "0" : "-1");
        });
        $$("[data-lj-panel]", root).forEach(function (panel) {
          var on = panel.getAttribute("data-lj-panel") === key;
          panel.classList.toggle("is-active", on);
          if (on) panel.removeAttribute("hidden"); else panel.setAttribute("hidden", "");
        });
        root.dispatchEvent(new CustomEvent("lj:tabchange", { bubbles: true, detail: { key: key, tab: tab } }));
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      $$("[data-lj-overlay].is-open").forEach(function (el) { closeOverlayById(el.id); });
    });
  }

  /* ========================================================================
   * 06 · 初始化
   * ====================================================================== */
  renderTide("24h", false);
  applyTideFilter();
  renderShop();

  var initialHash = (location.hash || "").replace("#", "");
  if (SCENES.indexOf(initialHash) !== -1) {
    activateScene(initialHash, { hash: false });
    window.setTimeout(function () { scrollToEl($("#scenes")); }, 80);
  } else {
    activateScene("guanlan", { hash: false });
  }
})();

