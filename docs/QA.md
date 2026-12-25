# 澜钧·唯度设计 · QA 验收记录

> 验收时间：2026-12-24 23:12–23:55（Asia/Shanghai）  
> 环境：Node v24.22.3 · Python 3.13.5 · Playwright 1.52 · Chromium 161（headless）  
> 服务：`node scripts/serve.mjs` → `http://127.0.0.1:8081`（`/healthz` 200）  
> 验收截图见 [`docs/screenshots/`](screenshots/)；浏览器验收脚本与浏览器运行时为本地临时工具，不随仓库分发。  
> 复验：2026-12-25 使用 camofox-browser 2.5.0（camoufox / Firefox，1280×720）独立复验，见第 9 节。

## 1. 验收范围

| 类别 | 内容 |
| --- | --- |
| CSS 组件库 | `dist/lanjun.css`（约 124.5 KB / gzip 约 21.7 KB，1 KB = 1024 B）；`src/tokens.css` `base.css` `layout.css` `components.css` `utilities.css` |
| 交互运行时 | `dist/lanjun.js`（约 13.6 KB / gzip 约 3.8 KB）；Modal / Drawer / Dropdown / Tabs / Toast / Dismiss，零依赖 |
| 展示网站 | `/`、`/components.html`（33 组件）、`/patterns.html`（3 场景）、`/playground.html`（四度工坊）、`/404.html` |
| 文档 | `README.md`、`LICENSE`（Apache-2.0，远端）、`docs/BRAND.md`、`docs/REFERENCE.md`、`docs/QA.md`、`docs/screenshots/`、`docs/licenses/`、`THIRD_PARTY_NOTICES.md` |
| 字体 | 中文子集 Noto Serif SC（419 KB）/ Noto Sans SC（322 KB）+ 拉丁 Cormorant Garamond / Manrope / IBM Plex Mono 自托管 |
| 复验截图 | `dist/screenshots/`（4 张 1280×720，camofox-browser 实拍；与核心库同处 `dist/`） |

## 2. 静态完整性

```bash
$ node scripts/check.mjs
checked 5 pages, 5 stylesheets
✓ all static checks passed
```

覆盖：必需文件、页内 `href/src` 本地引用、锚点存在性（含 `/components.html#install|#buttons|#forms|#data|#feedback|#overlays`）、`data-copy-target` 目标、`data-lj-open` 浮层 id、CSS `url()` 资源、共享外壳（header/footer/移动导航/主题切换/站点样式）、占位文本嗅探。

## 3. 浏览器功能验收

| 范围 | 检查项 | 结果 |
| --- | --- | --- |
| 全局 | console error / pageerror / 请求失败 | 5 页面均 0 |
| 全局 | 横向溢出（1440 / 390） | `scrollWidth === clientWidth`：1440→1440、390→390；装饰性光晕、代码块、宽表、场景切换器均在自身容器内裁切/滚动 |
| 全局 | 浅色 / 深色 | 两套语义 token；首页、组件库、造物、工坊、404 均截图检查 |
| 首页 | 主题切换、明度卡片 | 切换后 `data-lj-theme` 更新并写入 localStorage；刷新/跳转保持 |
| 首页 | 釉色试片 | 5 色点击联动名称、英文名、HEX、编号与 `--glaze/--glaze-2` 预览 |
| 首页 | Alert / Toast | 关闭后 DOM 移除；`data-lj-toast` 弹出并自动消散 |
| 首页 | 订阅表单 | 空/非法邮箱被拦截；有效邮箱出现成功 Toast 与加载态；重置 |
| 首页 | Modal | 打开、`body.lj-no-scroll`、焦点移入、Tab 囚禁、Esc 关闭、遮罩关闭、焦点归还触发按钮 |
| 首页 | 复制安装代码 | 剪贴板与 `#install-code` 文本一致（含非安全上下文 fallback）；按钮变「已复制」 |
| 首页 | 移动端菜单 | 打开后可见且焦点入内、`aria-expanded=true`；Esc 关闭；点击链接跳转并保持主题 |
| 组件库 | 组件总数 | 33 个组件区块、38 段可复制代码全部可见（搜索清除后 33） |
| 组件库 | 搜索 | 输入「骨架」：`docs-searching`、可见 1、状态「找到 1 个组件」；清除恢复 33 |
| 组件库 | Modal / Drawer | 打开、焦点入内、Tab 留内、Esc / 关闭按钮 / 遮罩关闭、滚动锁释放、焦点归还 |
| 组件库 | Dropdown | 触发器打开 `.is-open`；外部点击、菜单项、Esc 关闭 |
| 组件库 | Tabs / Accordion | 点击 `specs` 面板切换且 `aria-selected=true`；`details` 开合 |
| 组件库 | Alert / Toast / Tooltip | 关闭 4→3；Toast 触发后 4→约 4.5s 后自动减少；Tooltip `::after` 文案与 `visibility/opacity` 正常 |
| 组件库 | Range / 密码显隐 | 滑杆 20 → 输出 `20 px`；密码框 `password→text` |
| 组件库 | 表单校验 | 空提交：5 个字段全部 `.lj-field--invalid`、错误文案可见、聚焦首个无效项；填写合法值后：invalid=0、成功状态显示；重置恢复 |
| 组件库 | 复制 / 分页 | 复制代码剪贴板与代码块一致；分页 1→2，读数「第 2 / 6 页」 |
| 造物 | 场景切换 | 观澜 / 钧物 / 唯度 三个 `role=tabpanel` 正确显示隐藏，切换器 `aria-selected` 同步；hash / 键盘 / 上下场 / Hero 索引跳转正常 |
| 造物 · 观澜 | 数据交互 | 24H/72H/7D 重绘曲线并同步 KPI、图注与 ARIA；筛选行数变化；刷新按钮反馈 |
| 造物 · 钧物 | 选物交互 | 釉色切换联动器名/价格（2,680→2,980）；数量 1→2；加购后袋数 0→2、Toast 小计正确；收藏与推荐卡交互 |
| 造物 · 唯度 | 提案交互 | 议程/版本 Tabs；预约 Modal 打开；空提交显示 invalid 与错误条并聚焦；填写后提交关闭浮层 + Toast；重开清校验 |
| 造物 · 移动端 | 390 宽 | 三场景无页面横向溢出；预约弹窗 366×592 完整落在 390×844 视口内；加购 Toast 正常 |
| 工坊 | 四度联动 | 色度：`--lj-primary` 由 `#1E5E58` → `#B8442F`；明度：预览 `data-lj-theme=dark`；圆度 4 → `--lj-radius-md: 4px`；疏密：预览 `data-lj-density=compact`；导出名称/读数同步 |
| 工坊 | 预设 / 窑变 | 窑紫·夜宴 → `#C9A6C4` / 20px / spacious；窑变后配方名、变量、CSS 文本变化 |
| 工坊 | 导出复制 | 剪贴板内容包含 `:root { --lj-radius… }` 与所选釉色，按钮「已复制」 |
| 工坊 | 移动端 | 390 宽无页面横向溢出；四度控制与预览单列可达 |

## 4. 无障碍 DOM 检查

| 页面 | 空按钮 | 空链接 | 无 label 控件 | 重复 id | 标题跳级 | 图片缺 alt | 浮层 labelled |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 0 | 0 | 0 | 0 | 0 | 0 | 1/1 |
| `/components.html` | 0 | 0 | 0 | 0 | 0 | 0 | 2/2 |
| `/patterns.html` | 0 | 0 | 0 | 0 | 0（修复后） | 0 | 1/1 |
| `/playground.html` | 0 | 0 | 0 | 0 | 0 | 0 | — |
| `/404.html` | 0 | 0 | 0 | 0 | 0 | 0 | — |

- 键盘：`/` 聚焦组件搜索；Esc 关闭浮层 / 下拉 / 移动菜单；Tabs 支持 ← → Home End；Modal 焦点囚禁与归还；`skip-link` 可跳至 `#main`。
- 对比度：正文/按钮/标签/徽章 ≥ 4.5:1；最终版加深 `--lj-text-muted` / `--lj-text-faint` 后，纸面与深纸底上微铭牌约 4.6–5.0:1；朱砂印章为 20px 粗体，约 5.1:1。

## 5. 验收过程中发现并修复的问题

| # | 问题 | 处置 | 复验 |
| --- | --- | --- | --- |
| 1 | 首页安装代码高亮把复制文本破坏成 `class="tok-c">…` | 高亮器改为单遍 token 化，不再二次处理插入的 span | 剪贴板以 `<!-- 1 · 一尺：引入样式 -->` 开头，内容与代码块一致 |
| 2 | 组件库表单：空密码字段失焦即报错，点击「订阅」时错误文案撑开布局导致首次点击落空（只校验到 1 项） | 空值失焦不报错（保留已填/已勾选/已 invalid 的即时校验），提交时统一校验全部字段 | 空提交 5 项 invalid + 错误可见；合法提交成功；无布局跳动 |
| 3 | 造物页标题层级 `h1→h3` 跳级 | 在场景区前加 `lj-sr-only` 的 `h2`「三组唯度造物场景」 | a11y 检查 `headingJumps: []` |
| 4 | `src/tokens.css` 只有 `[data-lj-theme="dark"]`，深色页面内局部 `data-lj-theme="light"` 无法还原浅色 | 将浅色 token 同时挂在 `:root` 与 `[data-lj-theme="light"]`；工坊/造物原有局部兜底保持一致 | 整页玄澜 + 预览/画布素绢正常；整页素绢不受影响 |
| 5 | 组件库文档页手机端 33 个组件长列表与侧栏搜索 | 移动端搜索抽屉、横向索引、吸顶切换器；QA 实测搜索 33→2→33、无横向溢出 | 通过 |
| 6 | 微铭牌与 faint 文本在浅色纸面上对比偏低（约 3.1:1） | 加深 `--lj-text-muted` / `--lj-text-faint` / `--lj-ink-faint`；保留 `--lj-text-faint` 与 muted 的层级差 | 纸面微标签约 4.6–5.0:1；正文 ≥ 5.2:1 |
| 7 | 首页一尺四度左卡留白过大、大数字偏弱 | 增加「唯度」题记 + 朱砂「度」印；放大并加重 4px；调整律动 | 视觉复核通过 |
| 8 | 组件数量口径不一致（30+ / 33） | 统一为 33 组件与模式；README、首页统计与文案对齐 | 通过 |

## 6. 复现方式

浏览器验收使用本地 Playwright + Chromium（headless）执行；验收脚本、浏览器与临时依赖为本地工具，不随仓库分发。仓库内可直接复现的检查如下：

```bash
# 1) 静态检查（链接、锚点、资源、复制目标、浮层目标、共享外壳）
node scripts/check.mjs

# 2) 构建 & 启动
node scripts/build.mjs
node scripts/serve.mjs        # http://127.0.0.1:8081
curl http://127.0.0.1:8081/healthz

# 3) 浏览器验收（使用任意 Playwright / Chromium 环境，按本文第 3–5 节逐项复核）
#    - 5 个页面在 1440×900 与 390×844 下：无 console error / pageerror / 失败请求 / 横向溢出
#    - 首页：主题切换与持久化、釉色试片、Alert、Toast、订阅校验、Modal 焦点与 Esc、复制、移动端菜单
#    - 组件库：搜索 33→1→33、Modal / Drawer / Dropdown / Tabs / Accordion、表单空提交 5 项 invalid、复制、分页
#    - 造物：三场景切换、观澜曲线 / 筛选、钧物加购、唯度预约校验与成功 Toast
#    - 工坊：色度 / 明度 / 圆度 / 疏密联动、预设、随机窑变、导出与复制
#    - 无障碍：空按钮 / 空链接 / 无 label 控件 / 重复 id / 标题跳级 / 图片缺 alt / 浮层 labelled
```

## 7. 残留风险与设计取舍

- 极少数位于 `--lj-surface-3` 最深底色上的 8px 微铭牌对比约 4.3:1；主要用于非关键仪表读数，必要时改用 `--lj-text-muted`。
- 品牌朱砂印章（米白字/朱砂底）约 5.1:1，大字号成立；若用于正文级小字需另调。
- 交互运行时覆盖常见键盘/焦点路径，但未实现完整 ARIA menu 的 typeahead 等复杂模型；生产项目可按需替换为框架级浮层库。
- 未做真实后端/账号/支付；加购、预约、订阅均为前端演示，不产生外部副作用。演示文案中的人物、活动（2027.01.17 · 杭州 · 澜屿艺术中心）与展示用域名（`lanjun.example` 及其子域）均为虚构示例；联系邮箱使用 RFC 2606 保留域名 `.example`（如 `hello@lanjun.example`），不会投递到真实主体。正式发布前请替换为真实信息。
- QA 截图基于无头 Chromium 161；Safari / Firefox 未实机验证（使用了 `color-mix()`、`-webkit-text-stroke`、`aspect-ratio`、`backdrop-filter` 等现代特性，目标为近两年现代浏览器）。

## 8. 仓库整理（2026-12-25）

- 移除本地验收工具与日志（脚本、PID、浏览器依赖、过程截图）及 Python 字节码缓存；浏览器验收工具不随仓库分发。
- 开发过程文档不随仓库分发；面向复用者的技术约定整理为 [`REFERENCE.md`](REFERENCE.md)。
- 清理主机绝对路径、内网地址等环境信息；README / QA 改为可公开复现的表述。
- 源码注释中的开发归属标记改为中性说明；重构 CSS banner，移除未确认的仓库地址占位。
- 演示用邮箱与展示域名统一为 RFC 2606 保留域名（`.example` / `example.com`）；活动场地改为虚构名称，配送与工具品牌改为泛称，并在预约弹窗与场景页脚补充“演示场景”说明。
- 补充 [`.gitignore`](../.gitignore)、字体 OFL 与图标（Feather / Lucide）许可（[`docs/licenses/`](licenses/)）与 [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)。
- 项目协议采用远程仓库既有的 Apache-2.0：删除本地 MIT 占位；拉取远端 `LICENSE` 后仅填写附录版权占位（`Copyright 2026 JunWei Lan (澜钧·唯度设计 / LANJUN WEIDU DESIGN)`），保留 Apache-2.0 正文；`package.json`、README、REFERENCE、THIRD_PARTY_NOTICES 同步为 Apache-2.0。
- 为图标 sprite 补充 Feather Icons（MIT）与 Lucide（ISC）署名及许可全文，移除未使用的 `i-github`；README / THIRD_PARTY_NOTICES 的图标原创声明改为如实表述。
- 重新构建 `dist/` 并重新执行静态检查；全仓重新扫描密钥 / 令牌 / 私钥 / 内网地址 / 绝对路径。
- `docs/screenshots/` 保留为 2026-12-24 验收时的页面快照；上述演示文案调整以当前源码为准。

## 9. camofox-browser 复验（2026-12-25）

清理完成后，用独立浏览器 **camofox-browser 2.5.0**（camoufox / Firefox，headless 池）对 8081 展示站做第三方视角复验，并在 1280×720 视口实拍 4 张截图（按需求与核心库同处 `dist/`）：

| 截图 | 页面 / 视图 | 核对 |
| --- | --- | --- |
| `dist/screenshots/camofox-01-home-hero.png` | `/` 首页英雄区 | 玄澜深色英雄区、朱砂印、潮汐度盘与标题正常；字体 `loaded`；无横向溢出 |
| `dist/screenshots/camofox-02-components-buttons.png` | `/components.html` → `#buttons` | 滚动至按钮章节（`scrollY≈2090`），按钮变体 / 尺寸 / 状态正常渲染 |
| `dist/screenshots/camofox-03-patterns-junwu.png` | `/patterns.html` → 钧物场景 | 点击 `#pat-tab-junwu` 后 `aria-selected=true`、场景可见；滚动至场景（`scrollY≈593`） |
| `dist/screenshots/camofox-04-playground-workbench.png` | `/playground.html` → 工坊工作台 | 滚动至 `.lab-work`（`scrollY≈667`）；四度控件与预览正常 |

- 4 个页面 `document.readyState=complete`、`document.fonts.status=loaded`；`pageerrors=0`；控制台仅有良性警告（HTTP 页面含密码框、字体 preload 提示），无 error；每页 10 个资源全部 200，无失败请求；无横向溢出（4 页均 `scrollWidth === clientWidth = 1268`）。
- 凭据保护：camofox API key 仅从宿主环境读取并放入 HTTP 鉴权请求头；访问 URL 为展示站地址，不含 key；截图是页面视口（无浏览器 chrome / URL 栏），PNG 无文本 / EXIF 块；全仓扫描未发现该密钥值或任何鉴权凭据。
- 与 `docs/screenshots/` 的关系：后者是 2026-12-24 的 1440×900 验收快照（保留为历史记录，含整理前文案）；`dist/screenshots/` 是清理后的实拍复验，二者用途不同。
