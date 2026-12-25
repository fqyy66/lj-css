# 展示站说明（Showcase）

展示站是随 [澜钧·唯度设计](../README.md) CSS 库附带的一个简单静态演示，用于直观查看组件、主题与场景效果；它不是库的核心部分。库本身（源码 `src/`、产物 `dist/`、用法与设计系统）见根 [README](../README.md)。

## 页面

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 品牌宣言、名称释义、一尺四度、钧瓷五色、组件精选、造物入口、工坊试片、快速开始 |
| 组件库 | `/components.html` | 33 组件与模式、38 段可复制代码、可运行示例、设计约定、侧栏索引与搜索 |
| 唯度造物 | `/patterns.html` | 观澜·潮汐观测台 / 钧物·窑器选物 / 唯度·品牌提案 三组真实场景 |
| 唯度工坊 | `/playground.html` | 四度窑变实验室：色度、明度、圆度、疏密实时预览，随机窑变、预设配方、CSS 导出与复制 |
| 404 | 任意未知路径 | 品牌化迷航页 |

## 截图

| 首页 | 组件库 |
| --- | --- |
| ![首页](screenshots/01-home-hero.png) | ![组件库](screenshots/07-docs-buttons.png) |
| **造物 · 钧物窑器选物** | **唯度工坊** |
| ![钧物选物](screenshots/10-patterns-junwu.png) | ![唯度工坊](screenshots/12-playground-workbench.png) |

`screenshots/` 共 19 张：15 张 1440×900 页面快照（`01`–`15`）与 4 张 1280×720 实拍（`camofox-01`–`04`）。部分早期快照中的演示文案与当前版本略有差异，以源码为准。

## 场景与交互

- **首页 `/`**：名称释义、一尺四度、釉色试片、字体样本、组件精选 bento、造物预览、窑变试片、快速开始；全部为真实 HTML / CSS / JS，不是截图。
- **造物 `/patterns.html`**：三组用唯度组件搭出来的真实界面——「观澜 · 潮汐观测台」（玄澜数据台）、「钧物 · 窑器选物」（素绢器物铺）、「唯度 · 品牌提案」（编辑式提案）。含 tabs、规格选择、加购 Toast、预约 Modal 等真实交互，不依赖外链图片或图表库。
- **工坊 `/playground.html`**：四度窑变。色度 5 釉色 × 明度 2 主题 × 圆度 0–24 × 疏密 3 档；预设窑方、随机窑变、实时 CSS 导出、复制与本地记录。预览容器用 `data-lj-theme` + CSS 变量独立生效，不影响整页。
- **组件库 `/components.html`**：33 个组件与模式、38 段可复制代码，支持侧栏索引、搜索与交互演示。

## 本地运行

```bash
git clone https://github.com/fqyy66/lj-css.git
cd lj-css

node scripts/serve.mjs      # 本地预览：http://127.0.0.1:8081
node scripts/check.mjs      # 静态完整性检查（页面、链接、锚点、资源、复制目标…）
```

`scripts/serve.mjs` 是一个零依赖预览服务器：把 `site/` 映射为 `/`、`dist/` 映射为 `/dist/`，并提供 `/healthz` 健康检查；默认监听 `0.0.0.0:8081`，可用 `PORT=… HOST=… node scripts/serve.mjs` 覆盖。它只用于本地预览，不作为生产服务器。

## 部署

展示站是纯静态页面，不需要后端或构建工具；页面使用根绝对路径 `/dist/...` 与 `/assets/...`，因此部署后的站点根目录需要同时包含展示站页面、`assets/` 与 `dist/`。

### 1. 生成部署目录

```bash
node scripts/build.mjs        # 如修改过 src/，先重建核心库
node scripts/build-site.mjs   # 生成 public/：site 页面与资源 + dist/（不含本说明与 screenshots/）
```

`public/` 已加入 `.gitignore`，是可直接上传的静态站点根目录：

```text
public/
├─ index.html / components.html / patterns.html / playground.html / 404.html
├─ robots.txt
├─ assets/          # CSS、JS、字体、图标、favicon
└─ dist/            # lanjun.css、lanjun.js、build.json（页面以 /dist/... 引用）
```

本地验证部署产物：

```bash
python3 -m http.server 8080 -d public   # 或 npx serve public
# 打开 http://127.0.0.1:8080/
```

### 2. 部署到静态托管

- **GitHub Pages**：将 `public/` 发布到 `gh-pages` 分支（或在 Pages 工作流中运行 `node scripts/build-site.mjs` 并上传 `public/`），在仓库 Settings → Pages 选择该分支。注意：页面使用根绝对路径，GitHub Pages 的**项目子路径**（`https://<user>.github.io/<repo>/`）会导致 `/dist/`、`/assets/` 404；请绑定自定义域名，或改用用户站点（`https://<user>.github.io/`），或把页面中的路径改为带项目前缀。
- **Cloudflare Pages / Netlify / Vercel 等**：构建命令 `node scripts/build-site.mjs`，输出目录 `public`；绑定自定义域名或部署在域名根路径。`404.html` 会被这些平台自动用作 404 页面。
- **Nginx**：

  ```nginx
  server {
    listen 80;
    server_name example.com;
    root /var/www/lj-css/public;
    index index.html;
    error_page 404 /404.html;
    location / { try_files $uri $uri/ =404; }
  }
  ```

  生产环境请配置 HTTPS；`assets/`、`dist/` 文件名未带 hash，更新后注意刷新缓存。

> 若必须部署在子路径（如 `/lj-css/`），需要把 HTML 中的 `/dist/`、`/assets/` 改为带前缀的路径（或由反向代理重写），否则资源会 404。

## 已知限制

- 展示站是纯前端演示：订阅、加购、预约等不产生外部副作用，不涉及后端、账号或支付。
- 页面使用根绝对路径，部署在域名根最省事；子路径部署需调整路径或重写（见上）。
- 开发与测试以 Chromium 为主；Safari / Firefox 未实机验证。
- 中文字体为站内用字子集；新增文案含新字时需重新子集化，见根 README「文档与许可」与 `scripts/subset-fonts.py`。
- 截图中的部分早期演示文案与当前源码略有差异，以源码为准。

## 许可

展示站代码与库同以 Apache-2.0 发布（[LICENSE](../LICENSE)）；字体 OFL 1.1、图标 Feather MIT / Lucide ISC，详见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) 与 [docs/licenses/](../docs/licenses/)。
