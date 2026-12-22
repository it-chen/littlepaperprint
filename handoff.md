# Handoff — Little Paper Print (`printable-tools`)

更新日期：2026-12-22

## 1. 项目与仓库状态

- **线上地址**：https://it-chen.github.io/printable-tools/
- **GitHub 仓库**：https://github.com/it-chen/printable-tools
- **本地路径**：`/Users/zaizai/.gemini/antigravity/scratch/printable-tools`
- **当前分支 / HEAD**：`master`（与 `origin/master` 同步）→ `14d692d`
- **当前静态资源版本**：`?v=20261219j`（全站 22 个 HTML 页）
- **核心约束**（详见 `AGENTS.md`）：
  - 纯静态 HTML/CSS/JS，无构建步骤，须同时兼容 `file://` 与 GitHub Pages 子路径 `/printable-tools/`。
  - **禁止引入外部 CDN 依赖**；字体使用系统字体栈或已核验授权字体（不擅自打包未核验授权的字体文件）。
  - **纯前端本地生成，不上传用户输入**；保持免费、免注册、无水印。
  - 练习格/纸张尺寸一律用 `mm` 精确设定；打印只输出 `.sheet`，非打印元素加 `no-print`。
- **用户协作偏好**：修改代码后**直接 `git commit && git push` 同步到 GitHub `master`**，无需再询问确认。

---

## 2. 本轮对话完成内容（按提交时间线）

| Commit | 版本 | 主要内容 |
| :--- | :--- | :--- |
| `488008f` | `20261219c` | **UI/UX 审查与核心修复**：修复 `assets/app.js` 中 `initNav()` 的 hover/click 竞态；全站注入移动端汉堡按钮与手风琴抽屉（375px 单行 55px 顶栏，不溢出）；`name-tracing.html` 与 `habit-chart.html` 推广双栏工作台（`.tool-split` + `.panel-cta`）；预览缩放改为 `[ 适宽 | 100% ]` 分段控件；截断说明加显式 `展开说明 / 收起` 按钮（`.lede-toggle`）；`calendar.html` 月份按钮加激活态高亮与兼容滚动；`name-tracing.html` 中/日模式开放 `一行重复写满`；清理 `habit-chart.html` / `privacy.html` / `name-tracing.html` 英文文案与全角冒号；本机字体读取加加载状态提示。 |
| `fb5593a` / `293a9ea` | `20261219d` / `e` | *（另一 AI 提交，已拉取合并）* 修复滑杆标签撞字、下拉框截断加 `title`、顶栏改不透明底色、加深非激活 toggle 对比度、字体选择器改两列等宽 grid；上线 **v1.0 Teacher Kit 班级批量姓名描红**（`name-tracing.html`，最多 40 人每人一页）。 |
| `0e026c6` | `20261219f` | **竞品对标高 ROI 功能升级**（详见 `docs/competitor-upgrades-2026-12-19.md`）：<br>• `calendar.html`：新增**双地区假日叠加**（`#region2`）、**全年 1 页总览**（`months="year"`，横版 4×3 / 竖版 3×4 + 图例）、**ISO 周数**（`#showWeekNum`）、**右侧 14 行虚线备忘栏**（`#showNotes`）。<br>• `name-tracing.html` / `tianzige.html` / `english-lines.html`：新增**渐进淡出描红**（`#fadeOut` → `PT.fadeOpacity`）与**格线配色主题**（`#gridTheme`：标准 / 护眼绿 `theme-green` / 黑白省墨 `theme-mono`）。<br>• `assets/app.js`：`PT.cellSVG()` 与 `.eline .guide` 接入 CSS 变量；新增**无后端 URL 分享链接** `PT.initShare()` 并接入上述 4 页；补齐 `DICT` 三语词条。 |
| `c28d6d4` | `20261219g` | **所见即所得 A4/Letter 纸张尺寸预览**：`.sheet` 最小高度改为精确物理纸张尺寸（A4 竖 `210×297 mm` / 横 `297×210 mm`、Letter 竖 `215.9×279.4 mm` / 横 `279.4×215.9 mm`）；预览工具栏左侧新增实时纸张规格标签（`.sheet-paper-badge`）。 |
| `b7dd88f` | `20261219h` | **多页溢出高度取整 + 页数提示**：新增 `snapSheetPages(sheet)`，超出一页时将 `.sheet` 高度向上取整为完整 A4/Letter 的整数倍，工具栏标签同步显示页数（如 `A4 竖版 · 210×297 mm · 2 页`）；`beforeprint` 重置 `minHeight`。 |
| `3a90b99` | `20261219i` | **多页立体分隔 + 写字行末空格自动补满**：页间改为桌面底色间隔（`8mm`）+ 上下投影；`tianzige.html`（默认 4）、`pinyin-tianzige.html`（默认 5）、`japanese.html` 横版（默认 5）默认勾选「空格补满整行（`#fillRow`）」，按 A4 可用宽度 `190mm` 自动补齐末尾空格。 |
| `14d692d` | `20261219j` | **真实分页卡片与每页 10mm 页眉/页脚安全边距**：新增 `paginatePreview(sheet)`（`assets/app.js`），单页练习工具内容超出一页可印高度（`纸张高度 - 20mm`）时按完整行拆分为独立的 `.sheet-page` 卡片，避免行被分页线劈开，并确保每页都有真实的 10mm 顶部/底部留白与独立纸张阴影；`@media print` 重置屏幕阴影/边距/背景。 |

相关文档：
- `docs/competitor-upgrades-2026-12-19.md`（本轮竞品升级与预览优化记录）
- `docs/review-strict-2026-12-19.md`（历史严格审查记录）
- `docs/roadmap.md`（路线图与 Backlog）

---

## 3. 核心结论（UI/UX 与竞品对标）

1. **视觉与定位优势**：暖白方格纸 + 衬线标题 + 红色印章 Logo 的文具质感与「打印工具」高度契合，首页 18 张工具卡片均用纯 CSS/SVG 缩略图，零破图且加载快。
2. **竞品对标差异化方向**：
   - 本站强项不是和 `ちびむすドリル` 比静态 PDF 数量，而是**「纯前端实时定制 + 跨国多语言家庭（三轴独立）+ 免费无水印」**。
   - **最值得做且已落地**：日历双地区假日叠加、全年 1 页总览/ISO 周数/备忘栏、无后端 URL 分享链接、描红渐进淡出、护眼绿/黑白省墨主题、精确 A4/Letter 多页分页预览。
   - **刻意不做**：海量静态插画素材库、Word/Excel 重依赖导出、云端账号系统（会破坏本地隐私信任）、未核验授权的外部字体。

---

## 4. 待验证事项与后续候选

### 需要真实浏览器复核（优先）
- **`b7dd88f` / `3a90b99` / `14d692d` 三次提交尚未在真实浏览器截图验收**：
  - 在 `tianzige.html`、`pinyin-tianzige.html`、`english-lines.html`、`name-tracing.html`（单页与班级批量）、`japanese.html`（横版与竖版）中验证多页拆分 `.sheet-page` 的效果：
    - 每页是否确实留出了 10mm 页眉/页脚安全边距且无行被劈开；
    - 纸张之间的 `8mm` 桌面底色间隔与立体阴影是否自然清晰；
    - 工具栏纸张规格标签与总页数显示是否正确；
    - 切换 `100%` / `适宽` 时以及 `Ctrl+P` / 打印预览下是否不产生多余空白页。
  - 验证 `tianzige.html` / `pinyin-tianzige.html` / `japanese.html` 的「空格补满整行」在拖动格子大小滑杆时是否始终对齐右边距。
  - 验证 `1440×900` 桌面首屏左侧控制栏内的 `打印 / 保存 PDF` 主按钮是否仍在可视区域内（在 `calendar.html` 新增控件后尤其需要确认）。

### 后续功能 / 工程 Backlog
1. **推广统一工作台与新功能到其余写字页**：`pinyin-tianzige.html`、`japanese.html`、`genkouyoushi.html`、`math.html` 尚未全部接入 `.tool-split`、渐进淡出、格线主题和 `PT.initShare()`。
2. **`oshitaku.html` 补强**：纯大图模式（面向不识字幼儿）、年龄场景预设、虚线裁剪框（做磁贴任务卡）、URL 分享链接。
3. **日历微调**：`calendar.html` 年历单页模式下，预览区缩放容器高度在之前验收中曾留有下方多余空白，可按需微调；另外可评估是否加入六曜 / 农历 / 节气或 US long weekends 落地页。
4. **工程化与 SEO**：`assets/app.js` 体积较大（`TEXT_I18N` 占比高），后续可考虑按语言拆分；补齐 i18n 校验脚本；分语言 URL + `hreflang` 属于架构级改动，需单独决策。
5. **交互细节备注**：本地环境未安装 `node`，因此无法跑 `node --check`，主要靠本地 `python3 -m http.server` + 真实浏览器控制台检查 JS 错误。
