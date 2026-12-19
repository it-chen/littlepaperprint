# 竞品对标功能升级记录（2026-12-19）

本轮基于中、日、欧美头部打印工具竞品（TimeAndDate、CalendarLabs、ちびむすカレンダー、カレナビ、一份爱 an2.net、WorksheetWorks、Education.com）的功能对标，在不违背 `AGENTS.md` 三条红线（**零外部 CDN 依赖、纯前端本地生成不上传、免费无水印**）的前提下，落地了 4 类高 ROI 核心升级。

---

## 一、改修原因与竞品依据

| 功能点 | 借鉴竞品 | 为什么做 |
| :--- | :--- | :--- |
| **日历双地区假日叠加** | TimeAndDate | 海外华人、在日外国人、国际学校家庭的核心刚需是「居住国 + 母国」双假日同屏对照（例如日本祝日 + 中国春节/调休），此前本站只能单选一国，未能充分兑现「三轴独立」的差异化优势。 |
| **A4/Letter 全年 1 页总览、周数 (W)、右侧备忘栏** | ちびむすカレンダー / カレナビ | 贴书桌/冰箱的年历总览（1 页看全年 12 个月）、跨国/职场常用的 ISO 周数、家庭月历右侧手写备忘区，都是竞品高频刚需版式，且完全复用现有 `holidays.js` 数据。 |
| **无后端 URL 分享链接（Share Link）** | 现代无后端工具 | 老师或家长配好一份双假日日历、练习纸后，通过 URL 参数一键复制分享给微信群/LINE 群，对方打开即得相同配置。零服务器成本、不收集任何隐私，兼具自然传播价值。 |
| **描红「渐进淡出模式」+ 格线配色（护眼绿 / 黑白省墨）** | Education.com / WorksheetWorks / 一份爱 an2.net | 单一固定透明度不利于孩子逐步撤除辅助；渐进淡出（首行范字 → 较深描红 → 逐行变浅 → 纯空白）更符合书写习得曲线。护眼绿与黑白省墨配色直击家庭喷墨/黑白激光打印机痛点。 |

### 本轮刻意未照搬的竞品特征
- **海量静态插画库**（如 ちびむす 的季节涂色/手工图）：维护成本高，与生成器定位不符。
- **Word/Excel 导出与云端账号**：会引入重型依赖或违背「数据不离开浏览器」的隐私承诺。
- **外部/未核验授权字体包**：严守 `AGENTS.md` 规范，不引入未确认授权的虚线字体文件或外部 CDN。

---

## 二、具体修改内容

### 1. 共享能力与样式（`assets/app.js`、`assets/style.css`）
- **`assets/app.js`**
  - `DICT`（中/日/英）新增共享词条：`shareLink`、`shareCopied`、`shareFailed`、`notesTitle`、`weekCol`。
  - `PT.cellSVG(type)` 改为读取 CSS 自定义属性 `var(--grid-outer,#8a94a6)` 与 `var(--grid-dash,#c3cad6)`，向后兼容全站既有页面，并让护眼绿/黑白省墨主题同时作用于预览与 `@media print`。
  - 新增 **`PT.fadeOpacity(baseOpacity, index, total)`**：统一的渐进淡出透明度计算函数（从略深于基准值平滑递减至约 8%–16%）。
  - 新增 **`PT.initShare(btnId, statusId, getParams, applyParams)`**：页面加载时从 `URLSearchParams` 还原配置；点击分享按钮时更新地址栏并写入剪贴板（含 `execCommand` 回退与 3.5s 内联提示）。
- **`assets/style.css`**
  - 新增 `.panel-cta` 纵向排布与 `.btn.share-btn` / `.share-status` 样式。
  - 新增日历副地区假日样式（`.hname-2`、`.holiday-2`、`.badge.r2`）、ISO 周数列（`.wnum-h` / `.wnum`）、右侧手写备忘栏（`.cal-body-row` / `.cal-notes` / `.note-line`）。
  - 新增全年 1 页总览网格样式（`.cal-year-head`、`.cal-year-grid` 横版 4×3 / 竖版 3×4、`table.cal-mini-t`、`.cal-year-legend`）。
  - 新增练习纸配色主题：`.sheet.theme-green`（护眼绿）与 `.sheet.theme-mono`（黑白省墨）；`.eline .guide` 接入 `--eline-line` / `--eline-base` / `--eline-red` CSS 变量。

### 2. 日历生成器（`calendar.html`）
- `#months` 新增选项：`全年 1 页总览`（`value="year"`），输出单页 12 个月缩略矩阵及地区颜色图例（自动禁用周数/备忘栏）。
- 新增 **`#region2`（叠加副地区）**：可叠加任意另一地区节假日（如主日本 JP + 副中国 CN），副地区以青色徽章（如 `CN`）与独立底色区分；两地若存在未录入年份均会在 `#dataNotice` 中合并提示。
- 新增 **`#showWeekNum`（显示周数 W）**：在月历最左侧添加 ISO 8601 周数列（`W1`–`W53`）。
- 新增 **`#showNotes`（右侧备忘栏）**：在每月表格右侧添加 14 行虚线手写备忘区。
- 接入 **`PT.initShare`**：支持一键分享当前年份、起始月、版式、主副假日地区、自定义日期等全部参数。

### 3. 核心写字与姓名描红工具（`name-tracing.html`、`tianzige.html`、`english-lines.html`）
- 均新增 **`#fadeOut`（渐进淡出描红）**：开启后描红行按 `PT.fadeOpacity` 逐行变浅，从「看范字 → 强引导 → 弱引导 → 空白独立写」自然过渡。
- 均新增 **`#gridTheme`（格线配色）**：支持「标准 Standard / 护眼绿 Eye-care Green / 黑白省墨 B&W Ink-saver」。
- 均接入 **`PT.initShare`**：可将当前练习内容、格子大小、描红模式、配色等打包成 URL 一键分享（`name-tracing.html` 中单个孩子姓名模式完整支持 URL 参数还原）。

---

## 三、验证与版本管理
- 静态资源缓存版本号统一从 `?v=20261219e` 更新至 `?v=20261219f`。
- 本地起服务通过真实浏览器验证桌面端与移动端核心交互、零控制台报错、并截图检查视觉效果（详见后续验证记录）。

---

## 四、补充优化：所见即所得 A4/Letter 纸张比例预览（`?v=20261219g` → `?v=20261219h`）
- **原因**：原先 `.sheet` 仅设定了纸张宽度而 `min-height: 120mm`，内容少时预览纸张会被压扁成矮纸条；超过 1 页时，第二页也只按剩余内容高度撑开，看起来像一张「小画面」。
- **改动**：
  - `assets/style.css`：将 `.sheet` 屏幕预览最小高度改为精确物理纸张尺寸（A4 竖版 `210×297 mm`、A4 横版 `297×210 mm`、Letter 竖版 `215.9×279.4 mm`、Letter 横版 `279.4×215.9 mm`）；单页工具每满一页显示一条浅红分页参考线，多页工具（日历 12 个月 / 班级批量）改用页间虚线分隔；`@media print` 强制重置 `min-height: 0` 与 `background-image: none`，绝不影响实际打印分页。
  - `assets/app.js`：在预览工具栏左侧新增纸张规格标签（如 `A4 竖版 · 210×297 mm · 2 页`）；新增 **`snapSheetPages(sheet)`**，当内容超出 1 页时自动将 `.sheet` 的 `minHeight` 向上取整为完整物理纸张高度的整数倍（如 2 页 = `594mm`），让第 2 页及后续每一页都呈完整 A4/Letter 比例；`beforeprint` 时重置 `minHeight` 确保打印不受影响。

---

## 五、纸张立体分隔与练字行末自动补满（`?v=20261219i` → `?v=20261219j`）
- **多页立体分隔（`assets/style.css`）**：多页预览时（无论是单页溢出产生的分页带，还是日历 12 个月 / 班级批量 `.sheet-page`），页间改为桌面底色间隔 + 上下阴影，视觉上清晰区分成独立的多张纸张；`@media print` 下完全移除。
- **真实分页与每页 10mm 页眉/页脚安全边距（`assets/app.js`、`assets/style.css`）**：新增 `paginatePreview(sheet)`，当练习纸（田字格、拼音田字格、四线三格、姓名描红、日语横版）内容超过单页可印高度（`纸张高度 - 20mm`）时，自动按完整行拆分为独立的 `.sheet-page` 卡片，避免行被分页线劈开，并确保第 2 页及后续每一页都拥有真实的 10mm 顶部页眉留白和 10mm 底部页脚留白，以及独立的纸张间隔与阴影。
- **写字练习空格补满整行（`tianzige.html`、`pinyin-tianzige.html`、`japanese.html`）**：默认开启「空格补满整行（`#fillRow`）」，按 A4 可用宽度 `190mm` 与当前格子边长自动计算末尾空格数并顶满整行（关闭后可手动指定空格数）；默认空格数同步更新（田字格 4、拼音田字格 5、日语练习横版 5）。
