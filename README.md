<div align="center">

# 澜·钧唯 CSS 库

**LANJUNWEI CSS** · 潮汐版 TIDAL 1.0

一套以东方潮汐为势、以钧瓷度量衡为尺的 **CSS 组件库**。

零依赖 · 原生 CSS · 一尺 4px · 色 / 明 / 圆 / 疏四度可调 · 素绢 / 玄澜双主题 · 可选零依赖交互运行时。

</div>

---

## 一、什么是「澜·钧唯 CSS 库」

「澜·钧唯 CSS 库」不是一个形容词的堆叠，而是一套关于 **动与衡** 的设计度量学。完整纲领见 [`docs/BRAND.md`](docs/BRAND.md)。

| 字 | 本义 | 在界面里的落点 |
| --- | --- | --- |
| **澜** | 大波也；观澜而知势。水无常形，因器而方圆；潮有信期，来去皆有时。 | 流体的布局、随视口而生的节奏、潮汐般的渐变与有方向的动效——界面对人的回应与呼吸。 |
| **钧** | 古之重量单位，三十斤为一钧；千钧之重，钧衡之平。钧亦是钧瓷——入窑一色，出窑万彩。 | 稳定的栅格、克制的字重、经得起推敲的对比度、可触的材质与窑变色彩——举重若轻的工艺感。 |
| **唯** | 唯，只也、专也。只以度为尺，不堆砌、不喧哗。 | 克制的界面语汇：只保留必要的组件、色彩与动效，让每一处元素都有存在的理由。 |
| **度** | 度，量也，亦为维度。 | 4px 一尺的度量系统；色度、明度、圆度、疏密四度可调；一套 token 贯通所有组件。 |

**合题**：澜是势，钧是衡，唯是专，度是尺。有势无衡则浮，有衡无势则滞；有衡有势而无度，则万象失序。

「澜·钧唯」是气质，「度」是方法，「CSS 库」是落点。因此风格不是“国风贴图”，而是 **流衡（Fluid Measure）**：玄澜与素绢的纸墨底色、钧瓷五色的釉光、宋体大字的编辑感、朱砂方印与度尺刻度，以及 12 栏网格和 4px 度量带来的精密秩序。

## 二、快速开始

核心产物是 [`dist/lanjun.css`](dist/lanjun.css)（约 124.5 KB / gzip 约 21.7 KB）与可选的 [`dist/lanjun.js`](dist/lanjun.js)（约 13.6 KB / gzip 约 3.8 KB）；源码在 `src/`。

把 `dist/lanjun.css`（以及可选的 `dist/lanjun.js`）复制到你的项目，或直接引用：

```html
<!-- 1 · 一尺：引入样式 -->
<link rel="stylesheet" href="/dist/lanjun.css">

<!-- 2 · 四度：明度与疏密（可写在 html 或任意局部容器） -->
<html lang="zh-CN" data-lj-theme="dark" data-lj-density="cozy">

<!-- 3 · 器物：写下第一个组件 -->
<button class="lj-btn lj-btn--primary">观澜</button>
<span class="lj-badge lj-badge--accent lj-badge--dot">潮汐版</span>

<!-- 4 · 可选：交互运行时（Modal / Drawer / Tabs / Dropdown / Toast） -->
<script src="/dist/lanjun.js" defer></script>
```

> 示例使用站点根路径 `/dist/...`；接入自有项目时改为你的实际路径（如 `./dist/lanjun.css`）。

- **一尺**：`--lj-unit: 4px`；间距工具的数字即度数，`.lj-p-4` = 4 度 = 16px。
- **色度**：`--lj-primary` 等语义 token；工坊可换青岚 / 钧铜 / 朱砂 / 窑紫 / 天青五套釉色。
- **明度**：`data-lj-theme="light|dark"`（素绢 / 玄澜），可作用于 `<html>` 或任意局部容器。
- **圆度**：覆盖 `--lj-radius-sm/md/lg/xl/2xl`（0–24px）。
- **疏密**：`data-lj-density="compact|cozy|spacious"`，联动控件高度、卡片内边距、表格行距与栅格间距。

> 只用样式时不必引入 JS；需要弹窗、抽屉、Tabs、下拉、Toast 时再加 `/dist/lanjun.js`。

### 构建与校验

```bash
git clone https://github.com/fqyy66/lj-css.git
cd lj-css

node scripts/build.mjs      # 合并 src/ → dist/lanjun.css + dist/lanjun.js
node scripts/check.mjs      # 静态完整性检查（5 个页面、5 份样式表；链接、锚点、资源、复制目标、浮层目标、共享外壳）
```

改动 `src/` 后运行 `node scripts/build.mjs` 即可重建 `dist/`；`dist/` 不要手工编辑（构建会覆盖）。

## 三、设计系统（一尺四度）

| 维度 | Token / 属性 | 取值 |
| --- | --- | --- |
| 一尺 | `--lj-unit`、`--lj-space-1..16` | 4px 基数；1 度 = 4px |
| 色度 | `--lj-primary` `--lj-accent` `--lj-success` `--lj-warning` `--lj-danger` `--lj-info` 及 `-soft` `-fg` | 青岚（默认）/ 钧铜 / 朱砂 / 窑紫 / 天青；不写死颜色，只写语义 |
| 明度 | `[data-lj-theme="dark"]` | 素绢 `#F6F1E7` / 玄澜 `#081416`；两套语义一一对应 |
| 圆度 | `--lj-radius-xs..2xl` | 0（方）→ 24px（润）；卡片 18–26px，控件 12px |
| 疏密 | `[data-lj-density]`、`--lj-control-h*`、`--lj-card-pad`、`--lj-table-cell-py` | compact / cozy / spacious |
| 字体 | `--lj-font-display` `--lj-font-sans` `--lj-font-mono` | Cormorant Garamond + Noto Serif SC；Manrope + Noto Sans SC；IBM Plex Mono |
| 动效 | `--lj-ease` `--lj-ease-out` `--lj-dur*` | `cubic-bezier(.22,.61,.36,1)`；全部支持 `prefers-reduced-motion` |
| 焦点 | `--lj-focus-ring` | 2px 底环 + 釉色光圈；键盘可达 |

完整 token 见 [`src/tokens.css`](src/tokens.css)；类名与扩展约定见 [`docs/REFERENCE.md`](docs/REFERENCE.md)。

![澜·钧唯 CSS 库](site/screenshots/01-home-hero.png)

## 四、组件与运行时

**样式**（`src/components.css`，约 88.4 KB 源码；构建后并入 `dist/lanjun.css`，全库约 124.5 KB / gzip 约 21.7 KB（1 KB = 1024 B，下同））：

- **基础 / 品牌**：Button、Button group、Badge、Tag、Avatar、Seal、Divider、Quote
- **表单**：Field、Label、Hint、Input、Textarea、Select、Input group、Checkbox、Radio、Switch、Range
- **反馈**：Alert、Progress、Spinner、Skeleton、Toast、Tooltip
- **数据展示**：Card（tide / flat / ink / interactive）、Table、Stat、Timeline、List、Empty
- **导航**：Breadcrumb、Pagination、Steps、Accordion、Navbar、Tabs（含 segmented）、Dropdown
- **浮层**：Overlay + Modal、Overlay + Drawer
- **布局 / 工具**：12 栏响应式栅格（sm 640 / md 768 / lg 1024 / xl 1280）、容器、间距、弹性、排版、圆角、阴影、动效辅助；`.lj-container`、`.lj-row`、`.lj-col-*`、`.lj-stack`、`.lj-cluster` 等

**交互运行时**（`src/lanjun.js` → `dist/lanjun.js`，零依赖，约 13.6 KB / gzip 约 3.8 KB）：通过 `data-lj-*` 自动委托绑定：

| 能力 | 标记 / API |
| --- | --- |
| 弹窗 / 抽屉 | `data-lj-open="id"`、`data-lj-close`、`[data-lj-overlay]`、`.is-open`；`LJ.open(id)`、`LJ.close(id)`；Esc、遮罩、焦点囚禁与归还、`body.lj-no-scroll` |
| 下拉 | `[data-lj-dropdown]`、`[data-lj-dropdown-trigger]`、`.lj-dropdown__menu`；外部点击 / Esc 关闭；方向键 |
| Tabs | `[data-lj-tabs]`、`[data-lj-tab="key"]`、`[data-lj-panel="key"]`；左右方向键 / Home / End |
| Toast | `LJ.toast({ title, message, tone, duration })` 或 `[data-lj-toast]` + `data-lj-toast-title/tone`；自动消散、悬停暂停 |
| 关闭 | `[data-lj-dismiss]` 作用于 `.lj-alert` / `.lj-toast` / `.lj-banner` |
| 复制 | 展示站 `site.js` 提供 `[data-copy]` / `[data-copy-target]` 与 `window.ljCopy(text)` |

详细约定（含完整类名清单与运行时行为）见 [`docs/REFERENCE.md`](docs/REFERENCE.md)。

## 五、附带的展示站

仓库附带一个简单的静态展示站（页面源码在 `site/`），用于直观查看组件、主题与场景效果；它不是库的核心部分，库本身只需 `dist/lanjun.css` 与可选的 `dist/lanjun.js`。

展示站的页面、截图、本地运行与部署说明见 [`site/README.md`](site/README.md)。

## 六、文档与许可

| 文档 | 内容 |
| --- | --- |
| [`docs/BRAND.md`](docs/BRAND.md) | 品牌与设计语言纲领 |
| [`docs/REFERENCE.md`](docs/REFERENCE.md) | 类名、token、运行时行为与展示站约定 |
| [`site/README.md`](site/README.md) | 展示站页面、截图、运行与部署 |
| [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) | 字体、图标等第三方许可（[`docs/licenses/`](docs/licenses/) 为许可全文） |
| [`LICENSE`](LICENSE) | Apache License 2.0（版权行：`Copyright 2026 JunWei Lan (澜·钧唯 CSS 库 / LANJUNWEI CSS)`） |

---

<div align="center">

**澜·钧唯 CSS 库** · 以澜为势，以钧为衡，以度为尺。

`TIDAL 1.0` · 2026 · Made with 4px and patience.

</div>
