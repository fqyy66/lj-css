<div align="center">

# 澜钧 · 唯度设计

**LANJUN WEIDU DESIGN** · 潮汐版 TIDAL 1.0

> 以澜为势，以钧为衡，唯度是从。
> Fluid in motion. Weight in balance. One measure for every dimension.

一套以东方潮汐为势、以钧瓷度量衡为尺的 **CSS 组件库与展示网站**。  
零依赖 · 原生 CSS · 一尺 4px · 色 / 明 / 圆 / 疏四度可调 · 素绢 / 玄澜双主题 · 可选零依赖交互运行时。

</div>

> 开源仓库：<https://github.com/fqyy66/lj-css> · 代码以 Apache-2.0 发布

---

## 一、名解：为什么叫「澜钧·唯度设计」

「澜钧·唯度设计」不是一个形容词的堆叠，而是一套关于 **动与衡** 的设计度量学。完整纲领见 [`docs/BRAND.md`](docs/BRAND.md)。

| 字 | 本义 | 在界面里的落点 |
| --- | --- | --- |
| **澜** | 大波也；观澜而知势。水无常形，因器而方圆；潮有信期，来去皆有时。 | 流体的布局、随视口而生的节奏、潮汐般的渐变与有方向的动效——界面对人的回应与呼吸。 |
| **钧** | 古之重量单位，三十斤为一钧；千钧之重，钧衡之平。钧亦是钧瓷——入窑一色，出窑万彩。 | 稳定的栅格、克制的字重、经得起推敲的对比度、可触的材质与窑变色彩——举重若轻的工艺感。 |
| **唯度** | 唯，只；度，量也，亦为维度。唯度，即“只以度为尺”，又谐“维度”。 | 4px 一尺的度量系统；色度、明度、圆度、疏密四度可调；一套 token 贯通所有组件。 |

**合题**：澜是势，钧是衡，唯度是尺。有势无衡则浮，有衡无势则滞；有衡有势而无尺，则万象失序。

因此风格不是“国风贴图”，而是 **流衡（Fluid Measure）**：玄澜与素绢的纸墨底色、钧瓷五色的釉光、宋体大字的编辑感、朱砂方印与度尺刻度，以及 12 栏网格和 4px 度量带来的精密秩序。

## 二、展示与本地预览（8081 端口）

展示网站由仓库自带的零依赖静态服务器提供，默认监听 `0.0.0.0:8081`（仅用于本地预览；公网部署请使用静态托管或反向代理）：

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 品牌宣言、名解、一尺四度、钧瓷五色、组件精选、造物入口、工坊试片、快速开始 |
| 组件库 | `/components.html` | 33 组件与模式、38 段可复制代码、可运行示例、设计约定、快速开始、侧栏索引与搜索 |
| 唯度造物 | `/patterns.html` | 观澜·潮汐观测台 / 钧物·窑器选物 / 唯度·品牌提案 三组真实场景 |
| 唯度工坊 | `/playground.html` | 四度窑变实验室：色度、明度、圆度、疏密实时预览，随机窑变、预设配方、CSS 导出与复制 |
| 404 | 任意未知路径 | 品牌化迷航页 |

### 预览

| 首页 · 玄澜英雄区 | 组件库 · 组件与侧栏 |
| --- | --- |
| ![首页英雄区](docs/screenshots/01-home-hero.png) | ![组件库](docs/screenshots/07-docs-buttons.png) |
| **造物 · 钧物窑器选物** | **唯度工坊 · 四度窑变** |
| ![钧物选物](docs/screenshots/10-patterns-junwu.png) | ![唯度工坊](docs/screenshots/12-playground-workbench.png) |

更多截图（首页各段、名解、一尺四度、造物三场景、移动端、深色）见 [`docs/screenshots/`](docs/screenshots/)。

2026-12-25 用独立浏览器 **camofox-browser** 复验并实拍的 4 张 1280×720 截图（首页英雄区、组件库按钮、造物·钧物、工坊工作台）见 [`dist/screenshots/`](dist/screenshots/)；它们与核心库同处 `dist/`，不替代上面的 1440×900 验收截图。

```bash
# 在仓库根目录：
node scripts/build.mjs      # 合并 src/ → dist/lanjun.css + dist/lanjun.js
node scripts/serve.mjs      # 启动展示网站：http://127.0.0.1:8081
# 或 npm run build && npm start

# 验证：
curl http://127.0.0.1:8081/healthz
node scripts/check.mjs      # 静态完整性检查（链接、锚点、资源、复制目标…）
```

## 三、快速开始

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

- **一尺**：`--lj-unit: 4px`；间距工具的数字即度数，`.lj-p-4` = 4 度 = 16px。
- **色度**：`--lj-primary` 等语义 token；工坊可换青岚 / 钧铜 / 朱砂 / 窑紫 / 天青五套釉色。
- **明度**：`data-lj-theme="light|dark"`（素绢 / 玄澜），可作用于 `<html>` 或任意局部容器。
- **圆度**：覆盖 `--lj-radius-sm/md/lg/xl/2xl`（0–24px）。
- **疏密**：`data-lj-density="compact|cozy|spacious"`，联动控件高度、卡片内边距、表格行距与栅格间距。

> 只用样式时不必引入 JS；需要弹窗、抽屉、Tabs、下拉、Toast 时再加 `/dist/lanjun.js`。

## 四、设计系统（一尺四度）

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

完整 token 见 [`src/tokens.css`](src/tokens.css)。

## 五、组件与运行时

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

详细约定见 [`docs/REFERENCE.md`](docs/REFERENCE.md) 与组件库页面。

## 六、三组造物与工坊

- **造物 `/patterns.html`**：三组用唯度组件搭出来的真实界面——「观澜 · 潮汐观测台」（玄澜数据台）、「钧物 · 窑器选物」（素绢器物铺）、「唯度 · 品牌提案」（编辑式提案）。均含真实交互（tabs、规格选择、加购 Toast、预约 Modal 等），不依赖外链图片或图表库。
- **工坊 `/playground.html`**：四度窑变。色度 5 釉色 × 明度 2 主题 × 圆度 0–24 × 疏密 3 档；预设窑方、随机窑变、实时 CSS 导出、复制与本地记录。预览容器用 `data-lj-theme` + CSS 变量独立生效，不影响整页。
- **首页**：名解、一尺四度、釉色试片、字体样本、组件精选 bento、造物预览、窑变试片、快速开始；全部为真实 HTML/CSS/JS，不是截图。

## 七、目录结构

```text
lanjun-weidu/
├─ src/                    # 源码
│  ├─ tokens.css           # 一尺四度 token、双主题、疏密预设
│  ├─ base.css             # reset、排版、图标、代码、正文、reduce-motion
│  ├─ layout.css           # 容器、12 栏栅格、布局原语
│  ├─ components.css       # 全部组件样式
│  ├─ utilities.css        # 间距 / 弹性 / 排版 / 圆角 / 背景 / 动效工具
│  └─ lanjun.js            # data-lj-* 交互运行时
├─ dist/                   # 构建产物：lanjun.css / lanjun.js / build.json；screenshots/ 为 camofox 复验截图
├─ site/                   # 展示网站（首页、组件库、造物、工坊、404）
│  ├─ assets/css|js|fonts|icons.svg|favicon.svg
├─ scripts/                # build.mjs / serve.mjs / check.mjs / subset-fonts.py
├─ docs/                   # BRAND.md / REFERENCE.md / QA.md / licenses/ / screenshots/
├─ THIRD_PARTY_NOTICES.md  # 字体、图标等第三方许可说明
├─ LICENSE                 # Apache-2.0（版权：2026 JunWei Lan / 澜钧·唯度设计）
└─ README.md
```

## 八、验证

- **静态完整性**：`node scripts/check.mjs` → `✓ all static checks passed`（5 个页面、5 份样式表；本地链接、页内锚点、CSS 资源、`data-copy-target`、`data-lj-open`、共享外壳；无 404 引用）。
- **浏览器验收**（本地 Playwright 1.52 + Chromium，headless；测试脚本与浏览器运行时为本地临时工具，不随仓库分发；验收截图见 [`docs/screenshots/`](docs/screenshots/)，完整记录见 [`docs/QA.md`](docs/QA.md)）：
  - **页面**：`/`、`/components.html`、`/patterns.html`、`/playground.html`、`/404.html`；1440×900 与 390×844；浅色 / 深色；无 console error、无 pageerror、无失败请求；`scrollWidth === clientWidth`（1440→1440、390→390；宽表 / 代码块 / 场景切换器在自身容器内横向滚动）。
  - **首页**：主题切换与明度卡片（`素绢 / 玄澜`）持久化；釉色试片 5 色联动名称 / HEX / 预览变量；Alert 关闭；Toast；订阅表单校验与成功 Toast；Modal 打开 / 焦点囚禁 / Esc / 遮罩关闭 / 焦点归还；复制代码（含非安全上下文 fallback，剪贴板内容与代码块一致）；移动端菜单开合 / Esc / 跳转 / 主题持久化。
  - **组件库**：33 个组件区块、38 段可复制代码；搜索「骨架」33→1→33、清除恢复；Modal / Drawer / Dropdown（外部点击、菜单项、Esc）/ Tabs / Accordion / Alert 关闭 / Toast 自动消散 / Tooltip 悬停 / Range 输出 / 密码显隐 / 表单空提交（5 项 invalid + 错误可见）/ 填写后成功状态 / 复制 / 分页 1→2；深色模式检查；移动端搜索与布局。
  - **造物**：三场景切换（按钮、hash、键盘、上下场）；观澜 24H/72H/7D 重绘、筛选、刷新；钧物釉色与价格联动、规格、数量、加购 / 收藏 / 推荐加购；唯度 Tabs、预约表单空校验 / 提交关闭 + Toast；390 宽下三场景无横向溢出，预约弹窗完整落在视口内。
  - **工坊**：色度 / 明度 / 圆度 / 疏密联动（`--lj-primary`、`data-lj-theme`、`--lj-radius-md`、`data-lj-density`）；预设窑方；随机窑变；Tabs；导出 CSS 与剪贴板内容一致；移动端无溢出。
  - **无障碍 DOM 检查**：按钮 / 链接均有可访问名称；表单控件均有 label；无重复 id；标题层级无跳级（`h1→h2→h3`）；图片无缺失 alt；浮层均有 `aria-labelledby`；Tabs 语义配对。
  - **对比度**：正文 / 按钮 / 标签 / 徽章均 ≥ 4.5:1；小铭牌在最终版加深 `--lj-text-faint` 后，纸面与纸深底上约 4.6–5.0:1；朱砂印章为 20px 粗体大字，约 5.1:1。
- **字体**：中文 Noto Serif SC / Noto Sans SC 按全站用字子集化（约 419 KB + 322 KB）；拉丁 Cormorant Garamond / Manrope / IBM Plex Mono 自托管；页面零外部请求。
- **camofox-browser 复验（2026-12-25）**：独立 Firefox（camoufox）浏览器、1280×720 视口实拍 4 张，见 [`dist/screenshots/`](dist/screenshots/)；首页、组件库、造物（钧物场景，点击切换）、工坊均正常渲染，字体加载完成，0 page error，每页 10 个资源全部 200；控制台仅良性提示（HTTP 页面含密码框、字体 preload 提示）。复验时 API key 仅从环境读取并放入 HTTP 鉴权请求头，不进入 URL、页面、截图或仓库。
- **截图说明**：`docs/screenshots/` 保留为 2026-12-24 验收时的页面快照；开源整理时对演示域名、活动场地、配送与工具品牌等文案做了脱敏替换，个别截图中的文字可能与当前页面略有差异，以当前源码为准。`dist/screenshots/` 为 2026-12-25 清理后的复验实拍，内容与当前页面一致。

## 九、字体与许可

- **代码**：Apache License 2.0，全文见 [`LICENSE`](LICENSE)；`package.json` 中的 `license` 字段为 `Apache-2.0`。字体（OFL 1.1）与图标（Feather MIT / Lucide ISC）等第三方组件仍按各自许可分发。
- **字体**：Noto Serif SC、Noto Sans SC、Cormorant Garamond、Manrope、IBM Plex Mono，均为 SIL Open Font License 1.1；已自托管在 `site/assets/fonts/`（中文为全站用字子集）。各字体的版权声明与 OFL 全文见 [`docs/licenses/`](docs/licenses/)；第三方资源汇总见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。
- **图标与图形**：24px 线性 SVG sprite（`site/assets/icons.svg`）部分改编自 [Feather Icons](https://github.com/feathericons/feather)（MIT）与 [Lucide](https://github.com/lucide-icons/lucide)（ISC），其余图标、favicon 及品牌器型、潮汐曲线、度盘为本项目原创绘制；许可全文见 `docs/licenses/`，详见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。无外链图片，未引入第三方图表库。
- **品牌与文案**：品牌名「澜钧·唯度设计 / LANJUN WEIDU DESIGN」、文案、人物、活动（2027.01.17 · 杭州 · 澜屿艺术中心）与展示用域名（`lanjun.example` 及其子域 `tide.lanjun.example` / `junwu.lanjun.example`）均为本项目原创设定（演示用虚构信息）；联系邮箱使用 RFC 2606 保留域名 `.example`（如 `hello@lanjun.example`），不会投递到真实主体。如用于真实业务请替换为实际信息。
- **版权与署名**：`LICENSE` 附录版权行为 `Copyright 2026 JunWei Lan (澜钧·唯度设计 / LANJUN WEIDU DESIGN)`；品牌名「澜钧·唯度设计 / LANJUN WEIDU DESIGN」与项目名 `lanjun-weidu` 见 README 与 `package.json`。
- 中文子集新增文案后，可安装 `fonttools` + `brotli` 并运行 `scripts/subset-fonts.py` 重新子集化（下载缓存写入 `.cache/`，不进入版本控制）。

## 十、仓库卫生与安全

- 项目运行不需要任何密钥、令牌、账号或后端；仓库不包含 `.env`、私钥、CI 凭据、第三方 API 配置或用户数据。
- 发布前已清理本地验收脚本与日志、开发过程文档、内网地址与主机路径等环境信息（详见 [`docs/QA.md`](docs/QA.md) 第 8 节）；演示用邮箱、域名、人物与活动信息均为虚构内容。
- [`.gitignore`](.gitignore) 已排除本地 QA 产物、字体缓存、Python 缓存、日志 / PID 与常见密钥文件（`.env` / `.env.*`，保留 `.env.example`、`.env.sample` 模板；`*.pem`、`*.key`、`*.crt` 等）；提交前仍建议运行一次密钥扫描。
- `package.json` 保留 `"private": true`，避免误发布到 npm；如计划发布 npm 包，请移除该字段并补充 `files` 白名单与 scoped 包名。
- camofox-browser 复验截图不含凭据：API key 仅从宿主环境读取并作为 HTTP 鉴权请求头发送，不写入 URL、页面、仓库或截图（该项目运行本身不需要任何密钥）；截图是纯页面视口（无浏览器 chrome / URL 栏），PNG 无文本 / EXIF 元数据；全仓扫描未发现该密钥值或任何鉴权凭据。
- 展示站默认监听 `0.0.0.0:8081` 仅用于本地预览；如需公网访问，请使用静态托管或带 HTTPS 的反向代理，并替换演示联系信息。

## 十一、已知边界

- 这是展示型产品与可复用的 CSS 库，不是 npm 发布包；没有配置打包器 / PostCSS / 自动前缀。现代浏览器（支持 CSS 变量、`color-mix()`、`:has()` 非必需）为目标的展示环境。
- 交互运行时是轻量增强层，不替代完整框架；焦点囚禁、Esc、遮罩关闭、aria 状态、方向键 / Home / End 已实现，但未实现完整的 ARIA 菜单复杂键盘模型（如 typeahead）。
- 主题可局部嵌套：`[data-lj-theme="light"]` 可在玄澜页面内还原素绢 token，`[data-lj-theme="dark"]` 可在素绢页面内切到玄澜；工坊预览与造物画布即使用该能力。
- 极少数位于最深底色 `--lj-surface-3` 之上的 8px 微铭牌，对比度约 4.3:1（其余位置均 ≥ 4.6:1）；若项目需严格 4.5:1，可将这些铭牌改用 `--lj-text-muted`。
- 浏览器验收脚本与浏览器运行时为本地临时工具，不随仓库分发；静态检查、构建与预览服务器可直接由 `scripts/` 复现。
- 字体中文为子集；若在外部项目复用，请按需替换/补充字体文件或使用系统回退栈（`--lj-font-*` 已内置回退）。
- 工坊配方保存在浏览器本地；不涉及后端与账号系统。

---

<div align="center">

**澜钧·唯度设计** · 以澜为势，以钧为衡，唯度是从。

`TIDAL 1.0` · 2026 · Made with 4px and patience.

</div>
