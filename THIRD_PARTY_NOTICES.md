# 第三方许可与致谢 / Third-Party Notices

本仓库的原创代码（`src/`、`scripts/`、`site/` 中的 HTML / CSS / JS 与文档）以 Apache License 2.0 发布，详见 [`LICENSE`](LICENSE)。以下第三方资源按其各自许可随仓库分发（与本项目 Apache-2.0 并存）。

## 字体（SIL Open Font License 1.1）

展示站自托管以下字体。中文 Noto 字体为按全站用字子集化后的修改版；各字体的版权声明与 OFL 1.1 全文随附于 [`docs/licenses/`](docs/licenses/)。

| 字体 | 用途 | 随仓库文件 | 上游 | 许可全文 |
| --- | --- | --- | --- | --- |
| Noto Serif SC | 中文标题 / 宋体 | `site/assets/fonts/noto-serif-sc-subset.woff2` | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Serif+SC) | [`OFL-NotoSerifSC.txt`](docs/licenses/OFL-NotoSerifSC.txt) |
| Noto Sans SC | 中文正文 / 黑体 | `site/assets/fonts/noto-sans-sc-subset.woff2` | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+SC) | [`OFL-NotoSansSC.txt`](docs/licenses/OFL-NotoSansSC.txt) |
| Cormorant Garamond | 西文标题 | `site/assets/fonts/cormorant-garamond-latin.woff2`、`cormorant-garamond-italic-latin.woff2` | [Google Fonts](https://fonts.google.com/specimen/Cormorant+Garamond) | [`OFL-CormorantGaramond.txt`](docs/licenses/OFL-CormorantGaramond.txt) |
| Manrope | 西文正文 / 界面 | `site/assets/fonts/manrope-latin.woff2` | [Google Fonts](https://fonts.google.com/specimen/Manrope) | [`OFL-Manrope.txt`](docs/licenses/OFL-Manrope.txt) |
| IBM Plex Mono | 等宽铭牌 / 代码 | `site/assets/fonts/ibm-plex-mono-400-latin.woff2`、`ibm-plex-mono-500-latin.woff2` | [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Mono) | [`OFL-IBMPlexMono.txt`](docs/licenses/OFL-IBMPlexMono.txt) |

- 中文子集仅覆盖展示站当前用字；新增汉字后请按 [`README.md`](README.md) 的说明重新子集化（`scripts/subset-fonts.py`，需要自行安装 `fonttools` 与 `brotli`；下载缓存写入 `.cache/`，不进入版本控制），或替换为完整字体。
- 字体文件未修改内部版权与许可元数据；子集化仅裁剪字形集合。
- 版权行说明：随附的 OFL 文本逐字取自 Google Fonts 上游 `OFL.txt`。其中 Noto Serif SC 的 OFL 版权行为 `Copyright 2012 Google Inc.`，而字体文件内嵌版权为 Adobe（2017–2024）；Manrope 的 OFL 版权行为 2018，而字体内嵌为 2019。两者均为上游字体与其许可文本的既有差异，不改变 OFL 1.1 授权；字体文件内嵌的版权与许可元数据保持完整，如有疑问以字体内嵌声明及上游仓库为准。

## 图标

`site/assets/icons.svg` 是 24px 线性 SVG sprite，其中部分图标路径改编自以下开源图标集（统一为 24px 线性风格，部分路径经重写、合并或改用等效命令）；其余图标（如 `i-tide` 潮汐度盘、`i-wave` 波浪、`i-ruler` 度尺、`i-sparkles` 星芒等）为本项目自绘。

| 来源 | 版权 / 许可 | 许可全文 |
| --- | --- | --- |
| [Feather Icons](https://github.com/feathericons/feather) | Copyright (c) 2013-2023 Cole Bemis · MIT | [`LICENSE-Feather-Icons.txt`](docs/licenses/LICENSE-Feather-Icons.txt) |
| [Lucide](https://github.com/lucide-icons/lucide) | Copyright (c) Lucide Icons and Contributors · ISC | [`LICENSE-Lucide.txt`](docs/licenses/LICENSE-Lucide.txt) |

- 举例：`i-copy`、`i-bell`、`i-shield`、`i-external` 等源于 Feather；`i-mail`、`i-calendar`、`i-trash` 等取自 / 改编自 Lucide；两套图标集在部分图标上同源，具体以许可全文与上游为准。未使用的 `i-github` 已移除。
- 除上述图标 sprite 外，`site/assets/favicon.svg` 及页面中的潮汐度盘、器型、纹样、曲线为本项目原创绘制，随项目以 Apache-2.0 许可提供。
- 未引入第三方图表库、图片素材、字体 CDN、分析脚本或追踪像素；页面无外链图片。

## 运行时依赖

- 浏览器端：零第三方依赖；`dist/lanjun.css` 与 `dist/lanjun.js` 均为本项目原创。
- 构建 / 校验 / 预览：仅使用 Node.js 内置模块（`scripts/build.mjs`、`scripts/check.mjs`、`scripts/serve.mjs`）。
- 字体子集化（可选，仅开发时）：Python + `fonttools` + `brotli`，不随仓库分发。

## 演示内容

品牌名「澜钧·唯度设计 / LANJUN WEIDU DESIGN」、文案、人物、活动（2027.01.17 · 杭州 · 澜屿艺术中心）、配送与工具品牌泛称，以及展示用域名（`tide.lanjun.example`、`junwu.lanjun.example`、`lanjun.example`）均为虚构示例，仅用于展示组件与界面场景，不代表真实主体、活动或联系渠道。联系邮箱使用 RFC 2606 保留域名 `.example`（如 `hello@lanjun.example`），不会投递到真实主体。如用于真实业务，请替换为实际信息。
