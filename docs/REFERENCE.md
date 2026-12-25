# 澜·钧唯 CSS 库 · 类名与交互约定（REFERENCE）

> 面向组件库复用者与展示站贡献者。品牌与设计语言见 [`BRAND.md`](BRAND.md)；安装与构建见 [`../README.md`](../README.md)；组件示例与可复制代码见 `/components.html`。

## 1. 命名与 token

- 组件前缀 `lj-`；状态类 `.is-active` `.is-open` `.is-loading` `.is-disabled` `.is-invalid` `.is-copied` `.is-in`；主题属性 `data-lj-theme="light|dark"`（可作用于 `<html>` 或任意局部容器）；疏密属性 `data-lj-density="compact|cozy|spacious"`（可局部）。
- 字体：`--lj-font-display`（Cormorant Garamond + Noto Serif SC 中文宋体）、`--lj-font-sans`（Manrope + Noto Sans SC）、`--lj-font-mono`（IBM Plex Mono）。标题 / 大字用 display，正文用 sans，仪器铭牌用 mono。
- 颜色语义：`--lj-bg` `--lj-bg-deep` `--lj-surface` `--lj-surface-2` `--lj-surface-3` `--lj-text` `--lj-text-strong` `--lj-text-muted` `--lj-text-faint` `--lj-text-inverse` `--lj-border` `--lj-border-strong` `--lj-border-subtle` `--lj-primary` `--lj-primary-hover` `--lj-primary-active` `--lj-primary-fg` `--lj-primary-soft` `--lj-primary-soft-fg` `--lj-accent` `--lj-accent-hover` `--lj-accent-fg` `--lj-accent-soft` `--lj-accent-soft-fg` `--lj-success` `--lj-warning` `--lj-danger` `--lj-info` 及 `-soft` `-fg`。页面与扩展样式应优先使用语义 token；装饰性渐变可从釉色派生或使用 `color-mix`，并保证深色模式成立。
- 釉色原始色：`--lj-ink-*` `--lj-paper-*` `--lj-jade-*` `--lj-copper-*` `--lj-cinnabar-*` `--lj-plum-*` `--lj-celadon-*`。
- 圆角：`--lj-radius-xs/sm/md/lg/xl/2xl/full`；控件 / 输入 / 按钮用 `--lj-radius-md`，卡片用 `--lj-radius-lg` 或 `--lj-radius-xl`；影子 `--lj-shadow-xs/sm/md/lg`；焦点 `--lj-focus-ring`。
- 间距：`--lj-space-1..16`（1 = 4px，即 1 度）；页面内边距可用 `--lj-space-*`，也可用 `clamp()`。
- 控件尺寸：`--lj-control-h-sm` `--lj-control-h` `--lj-control-h-lg` `--lj-control-px` `--lj-card-pad`。组件样式消费这些变量，因此调整 `data-lj-density`（或覆盖这些变量）时，按钮、输入、卡片、表格会一起伸缩。
- 动效：`--lj-ease`、`--lj-ease-out`、`--lj-dur-fast`、`--lj-dur`；须提供 `@media (prefers-reduced-motion: reduce)` 降级。
- 断点：`sm 640px`、`md 768px`、`lg 1024px`、`xl 1280px`。
- 内容宽度：`--lj-container: 1240px`；`.lj-container` 已提供，左右 padding `clamp(20px, 4vw, 48px)`。

## 2. 交互运行时 `src/lanjun.js`（`window.LJ`）

组件 CSS 只负责状态外观，行为由 `data-lj-*` 自动绑定（`DOMContentLoaded` 自动初始化；动态插入的节点通过事件委托支持）。

### Modal

```html
<button class="lj-btn" data-lj-open="demo-modal">打开弹窗</button>
<div class="lj-overlay" id="demo-modal" data-lj-overlay aria-hidden="true">
  <div class="lj-modal" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title">
    <div class="lj-modal__header"><h3 class="lj-modal__title" id="demo-modal-title">标题</h3><button class="lj-modal__close" data-lj-close aria-label="关闭">×</button></div>
    <div class="lj-modal__body">...</div>
    <div class="lj-modal__footer">...</div>
  </div>
</div>
```

CSS：`.lj-overlay` 默认隐藏（`opacity:0; visibility:hidden; pointer-events:none`），`.lj-overlay.is-open` 显示；点击遮罩本身、`[data-lj-close]`、Esc 关闭；打开时 `body.lj-no-scroll`；焦点移入并归还。`LJ.open("demo-modal")` / `LJ.close("demo-modal")`。

### Drawer

```html
<div class="lj-overlay lj-overlay--drawer" id="demo-drawer" data-lj-overlay aria-hidden="true">
  <aside class="lj-drawer" role="dialog" aria-modal="true" aria-labelledby="demo-drawer-title">
    <div class="lj-drawer__header">…<button class="lj-drawer__close" data-lj-close aria-label="关闭">×</button></div>
    <div class="lj-drawer__body">…</div>
    <div class="lj-drawer__footer">…</div>
  </aside>
</div>
```

打开方式同 Modal；抽屉从右侧滑入。

### Dropdown

```html
<div class="lj-dropdown" data-lj-dropdown>
  <button class="lj-btn lj-btn--outline" type="button" data-lj-dropdown-trigger aria-expanded="false">操作</button>
  <div class="lj-dropdown__menu" role="menu">
    <button class="lj-dropdown__item" role="menuitem" type="button">…</button>
    <div class="lj-dropdown__divider"></div>
    <button class="lj-dropdown__item lj-dropdown__item--danger" role="menuitem" type="button">…</button>
  </div>
</div>
```

JS 切换 `.lj-dropdown.is-open`、`aria-expanded`；点外部 / Esc / 点菜单项关闭。

### Tabs

```html
<div class="lj-tabs" data-lj-tabs>
  <div class="lj-tabs__list" role="tablist">
    <button class="lj-tabs__tab is-active" type="button" role="tab" data-lj-tab="one" aria-selected="true">概览</button>
    <button class="lj-tabs__tab" type="button" role="tab" data-lj-tab="two" aria-selected="false">细节</button>
  </div>
  <div class="lj-tabs__panel is-active" role="tabpanel" data-lj-panel="one">…</div>
  <div class="lj-tabs__panel" role="tabpanel" data-lj-panel="two" hidden>…</div>
</div>
```

JS：点击 `[data-lj-tab]` 切换同容器内 `.is-active`、`aria-selected`、panel 的 `hidden`；支持键盘左右键。样式变体 `.lj-tabs--segmented`（胶囊 / 分段）。

### Toast

`LJ.toast({ title: "已保存", message: "你的四度配方已写入浏览器。", tone: "success", duration: 3200 })`；或声明式 `<button data-lj-toast="已复制到剪贴板" data-lj-toast-title="复制成功" data-lj-toast-tone="success">`。JS 创建 `.lj-toast-stack` 与 `.lj-toast`（结构：`.lj-toast__icon` `.lj-toast__content` `.lj-toast__title` `.lj-toast__message` `.lj-toast__close`），tone：`info|success|warning|danger`；自动消失，悬停暂停；`[data-lj-dismiss]` 关闭最近的 `.lj-toast` / `.lj-alert`。

### Dismiss

`[data-lj-dismiss]` 对最近 `.lj-alert` / `.lj-toast` 添加 `.is-leaving` 并移除（或隐藏）。

> 复制（剪贴板）不是 `lanjun.js` 的能力，而是展示站 `site/assets/js/site.js` 的页面级增强（见第 4 节）。仅使用 `dist/lanjun.js` 时，请按需自行实现复制。

## 3. 组件类名清单

每个组件均配有可运行示例与可复制代码，见 `/components.html`。下表为当前版本的公共类名与变体约定；新增或重命名公共类名时，请同步更新组件页与本文件。

### 基础 / 品牌

- `.lj-btn`（默认即主按钮）：变体 `--primary` `--secondary` `--outline` `--ghost` `--accent` `--danger` `--link`；尺寸 `--sm` `--lg` `--icon` `--block`；状态 `.is-loading`、`disabled`。可含 `.lj-icon`。有悬停釉光 / 位移。
- `.lj-btn-group`（分段按钮组）。
- `.lj-badge`：`--primary` `--accent` `--success` `--warning` `--danger` `--neutral` `--outline`（默认 primary 软色）；`.lj-badge--dot` 前导圆点；`.lj-badge--solid` 实心。
- `.lj-tag`：可关闭标签（`.lj-tag__close`），`--primary` 等；`.lj-tag--outline`。
- `.lj-avatar`：`--sm` `--lg` `--xl`、`--square`；`.lj-avatar__status`（`.is-online` / `.is-busy`）；`.lj-avatar-group`（重叠头像）。头像内容可为文字缩写或 `<img>`。
- `.lj-seal`：朱砂方印（品牌签名组件）；`--sm` `--lg`；`--ghost`；内容为 1–2 个汉字，可加 `.lj-seal__sub`。
- `.lj-divider`；`.lj-divider--vertical`；`.lj-divider--label`（中间嵌铭牌文字，`data-label` 或内部 `<span>`）。
- `.lj-quote`：编辑式引文（宋体大字 + 出处 `.lj-quote__cite` + 铜色引号）。

### 表单

- `.lj-field`（纵向间距）、`.lj-label`（可含 `.lj-label__optional` / `.lj-label__required`）、`.lj-hint`、`.lj-error`、`.lj-field--invalid` / `.lj-field--valid`。
- `.lj-input`、`.lj-textarea`、`.lj-select`（原生 select 自绘箭头）：尺寸 `--sm` `--lg`；`--invalid` 或父级 `.lj-field--invalid` 时红边；`:focus` 釉色光圈。
- `.lj-input-group` + `.lj-input-group__addon`（前后缀文字 / 图标）；搜索样式示例。
- `.lj-check`（复选框）+ `.lj-check--radio`（单选）：`<label class="lj-check"><input class="lj-check__input" type="checkbox"><span class="lj-check__control"></span><span class="lj-check__label">…</span></label>`；`:checked`、`:disabled`、`:focus-visible` 状态；radio 时 control 圆形且内点。
- `.lj-switch`：`<label class="lj-switch"><input class="lj-switch__input" type="checkbox"><span class="lj-switch__track"></span><span class="lj-switch__label">…</span></label>`；`:checked` 滑块位移、`--sm`。
- `.lj-range`：原生 range 自绘轨道与拇指；可配 `.lj-range__row`（左右标签）。
- 表单组合示例：登录 / 订阅表单、带校验状态的输入、开关设置组。

### 反馈

- `.lj-alert`：`--info` `--success` `--warning` `--danger`；`.lj-alert__icon` `.lj-alert__content` `.lj-alert__title` `.lj-alert__text` `.lj-alert__close`（`data-lj-dismiss`）；`--solid` 可选。
- `.lj-progress`：`<div class="lj-progress"><div class="lj-progress__bar" style="width:64%"></div></div>`；`--sm` `--lg`；`--success` `--warning` `--danger` `--accent`；`.lj-progress--striped`（可选）；`.lj-progress__meta` 左右说明。
- `.lj-spinner`：`--sm` `--lg`；`--accent`。
- `.lj-skeleton`：`--text` `--title` `--circle`；加 `.lj-skeleton--animated` 或默认 shimmer。
- `.lj-toast`（结构见上；供静态示例与 JS 生成共用）：`--info` `--success` `--warning` `--danger`；`.lj-toast-stack`。
- `[data-lj-tooltip]` 纯 CSS 气泡：`data-lj-tooltip="文案"`，`data-lj-tooltip-pos="top|bottom|left|right"`（默认 top）；深色底纸感字；可聚焦 / 悬停显示。

### 数据展示

- `.lj-card`：`--tide`（潮汐渐变 / 釉光特色卡）、`--flat`、`--ink`（深色卡，用于深色区）、`--interactive`；子元素 `.lj-card__media` `.lj-card__eyebrow` `.lj-card__title` `.lj-card__text` `.lj-card__meta` `.lj-card__footer` `.lj-card__body`；`.lj-card__badge`（绝对定位）。
- `.lj-table-wrap` + `.lj-table`：`--striped` `--hover` `--compact`；`th` `td`；`.lj-num` 右对齐等宽数字；`.lj-table__actions`；`.lj-table__user`（头像 + 姓名组合，非必需类）。
- `.lj-stat`：`.lj-stat__label` `.lj-stat__value` `.lj-stat__delta`（`.is-up` / `.is-down`）`.lj-stat__hint`；用于数据卡。
- `.lj-timeline`：`.lj-timeline__item` `.lj-timeline__dot` `.lj-timeline__time` `.lj-timeline__title` `.lj-timeline__text`。
- `.lj-list`：`.lj-list__item`（可选 `.is-active`）；用于说明列表 / 菜单，简洁。
- `.lj-empty`：`.lj-empty__art` `.lj-empty__title` `.lj-empty__text` `.lj-empty__actions`；配 SVG / 图标。

### 导航

- `.lj-breadcrumb`：`.lj-breadcrumb__item` `.lj-breadcrumb__sep` `.is-current`。
- `.lj-pagination`：`.lj-pagination__item`（`<a>` / `<button>`）、`.is-active`、`.is-disabled`、`.lj-pagination__ellipsis`。
- `.lj-steps`：`.lj-step`（`.is-active` `.is-done`）、`.lj-step__index` `.lj-step__title` `.lj-step__desc`；横向步骤条（可选 `--vertical`）。
- `.lj-accordion`（原生 `<details>`）：`<details class="lj-accordion" open><summary class="lj-accordion__summary">标题<span class="lj-accordion__icon"></span></summary><div class="lj-accordion__body">…</div></details>`；图标用 CSS 旋转 +/×；`--flush` 可选。
- `.lj-navbar`：`.lj-navbar__brand` `.lj-navbar__nav` `.lj-navbar__link`（`.is-active`）`.lj-navbar__actions`；用于展示库内导航条示例。
- `.lj-tabs`（见第 2 节；`--segmented` 变体）。
- `.lj-dropdown`（见第 2 节）。

### 浮层与提示

- `.lj-overlay` + `.lj-modal`（见第 2 节；`--sm` `--lg` 可选）；`.lj-modal__header` `.lj-modal__title` `.lj-modal__close` `.lj-modal__body` `.lj-modal__footer`。
- `.lj-drawer`（见第 2 节；`--wide` 可选）。
- `.lj-toast`、tooltip、alert 同反馈。

## 4. 展示站专属约定（`site/`）

展示站是组件库的“产品说明书 + 场景演示”，各页复用同一套 head 资源、header、移动导航与 footer 结构；新增页面时可参照现有页面、`site/assets/css/site.css` 与 `site/assets/js/site.js`。

- 页面骨架：`<html lang="zh-CN" data-lj-theme="light">`；`<body class="page-xxx" data-page="home|docs|patterns|lab">`；`<main id="main">`；导航激活项加 `is-active` 与 `aria-current="page"`。
- 页面引用（根绝对路径）：`/dist/lanjun.css`、`/assets/css/site.css`、页面自己的 CSS；`/dist/lanjun.js`、`/assets/js/site.js`、页面自己的 JS。若部署在子路径下，请相应调整这些路径或使用静态托管的重写规则。
- `site.js` 提供（各页无需重复实现）：
  - 主题切换：`[data-theme-toggle]` 切换 `document.documentElement.dataset.ljTheme`，持久化 `localStorage.lj-theme`；图标 `#i-sun` / `#i-moon` 由 CSS 控制显示。
  - 顶栏滚动状态：给 `.site-header` 加 `.is-scrolled`（首页顶部透明，滚动后毛玻璃纸感；其他页面始终纸感）。
  - 移动端菜单：`[data-menu-toggle]` 切换 `.site-mobile-nav.is-open`；点链接 / Esc 关闭。
  - 入场动效：`[data-reveal]` 进入视口加 `.is-in`；可选 `data-reveal-delay="120"`（ms）。无 JS 时也可见（CSS 默认可见，仅 `.js-ready` 下隐藏）。
  - 复制：`[data-copy]`（值为待复制文本）或 `[data-copy-target="#selector"]`；复制成功加 `.is-copied` 并把按钮内文案临时改为“已复制”，可用 `window.ljCopy` 手动调用。含 `execCommand` 回退，便于非安全上下文（如局域网 IP）使用。
  - 平滑锚点（原生 `scroll-behavior`）与页脚年份 `[data-year]`。
- 图标：`/assets/icons.svg#i-xxx`，用 `<svg class="lj-icon" aria-hidden="true"><use href="/assets/icons.svg#i-xxx"></use></svg>`；可用 id 见 `site/assets/icons.svg`。
- 页面级脚本（`showcase.js`、`components.js`、`playground.js`、`patterns.js`）只处理各页演示交互；`components.js` 中的 `data-docs-*` 是文档页演示属性，不属于 `lanjun.js` 运行时契约。
- 展示站的页面、截图、本地运行与部署说明见 [`site/README.md`](../site/README.md)。

## 5. 构建、校验与发布

- `dist/lanjun.css` 由 `scripts/build.mjs` 拼接 `src/tokens.css + base.css + layout.css + components.css + utilities.css` 生成；`dist/lanjun.js` 从 `src/lanjun.js` 复制。不要直接编辑 `dist/`（构建会覆盖）。
- 常用命令：`node scripts/build.mjs`（构建核心库）、`node scripts/check.mjs`（静态完整性检查）、`node scripts/serve.mjs`（本地预览，默认 `0.0.0.0:8081`）、`node scripts/build-site.mjs`（打包展示站到 `public/`，用于静态部署；详见 [`site/README.md`](../site/README.md)）。
- 发布前建议：`node scripts/check.mjs` 通过；确认 `README.md`、`site/README.md` 与 `site/screenshots/` 中的信息可公开；仓库不含密钥、内网地址与本地绝对路径。
- 浏览器测试脚本与浏览器运行时为本地临时工具，不随仓库分发；静态检查、构建与预览可直接由 `scripts/` 复现。
- 仓库许可：代码 Apache-2.0（[`LICENSE`](../LICENSE)）；字体 OFL 1.1 与图标许可（Feather MIT / Lucide ISC，[`docs/licenses/`](licenses/)）；第三方资源汇总见 [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)。
