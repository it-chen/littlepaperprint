# 严格 reviewer 全站审查（2026-12-19）

四路并行审计（视觉/无障碍、交互/极端输入、i18n/SEO、打印/数据/性能）+ 集中修复。资源版本 ?v=20261219a。未 push，等 parent 推送后真实浏览器复核。

## 用户实测优先项（单列）
1. 控制区字段高度不统一（habit-chart 五框）：style.css 全站统一 --control-h:42px，input/select 同高、textarea 分档固定高、checkbox/range/btn/mode-toggle 42px、label 上置同行底线对齐、数字框三档宽度。
2. 四线三格组距：english-lines/name-tracing 英文/kindergarten/weekly 组距=1.5 格高（inline margin 0.5×行高，CSS 兜底 1.6 格），基线红/蓝红蓝不变；english 默认总高 273.5mm≤277mm 一页。

## 已修（按严重度）
- 打印：sheet-wrap max-height 打印重置（多页截断风险）、print-color-adjust:exact（休/班徽章白字消失）、@page 随参数同步+beforeprint 重设（Ctrl+P 方向错）、about/contact/privacy 不再打空白页、index hero/卡片不打印、尾部 margin 清零。
- 崩溃/数据：数字框 JS clamp+回写、textarea maxlength+slice+防抖（10万 repeats 生成46MB DOM 已封）、预设覆盖 confirm、onReady 不冲表单恢复、calendar 年份 clamp/事件逐行校验列行号、US observed 跨年（2027-12-31 修复实跑验证）。
- 版式溢出：japanese 竖版分页（原 1192mm 裁切）、田字格/拼音空白模板按尺寸算行列、eline 长文本缩字号、habit/oshitaku 长名换行、calendar 事件超量 +N 提示、空输入给空白模板、截断提示、无关控件禁用、去 input+change 双绑、月份导航保焦点。
- 视觉/无障碍：header 1024 紧凑断点+移动 2×2 nav（原平板溢出/面板遮挡）、btn.secondary 定义、muted 对比 4.34→5.42、控件边框 1.62→3.39、focus outline 恢复、iOS 输入 16px、触摸目标≥40px、reduced-motion、lede 移动不截断、hero 防横滚、doc 居中、预览适宽/100% 切换+键盘可滚 region、skip link+main 地标、aria-pressed/current/label、tablist 改 group、coloring SVG aria-hidden、notice role=status。
- i18n/SEO：静态 sheet 三地页放行翻译（63 条死译文复活）、genkou 英文 doc 补齐、calendar 通知/起始月/闪卡回退三语、kindergarten/habit/name 默认跟界面语言、genkou 字体选择器、canonical/OG/theme-color/favicon 全站、charset 两页修复、FAQ schema 不一致删除、sitemap lastmod、文案实事求是（年間1枚/同一张日历/首页卡片过期三处）、title 同步机制、DICT 死键删除。

## 数据核对（全过）
JP2027 16祝日+1振替=17、全年休120、3連休6回、GW5連休；CN2027 休117、春节9天请4休13、国庆请1休8、调休5天；TW2027 24天、121天、0補班、春節7天请2休11；US 11+observed。拼假表逐行算术无误。

## 未修（需决策/大工程）
1. 分语言 URL + hreflang（ja/en 不可索引、title 三语堆砌超长 6 页、首页卡片 JS 生成爬虫看不到）——架构级，需 parent/用户定。
2. app.js 256KB（TEXT_I18N 占89%）按语言拆分懒加载——收益大但改加载机制，建议下一版。
3. 草稿持久化（刷新丢输入）——与隐私口径需页面明示后做。
4. 薄内容页 coloring/flashcards 等 doc 扩充；og:image 需做图；TEXT_I18N 精确匹配维护脆弱（建议加校验脚本进流程）；多地区假日叠加（差异化功能，未做）。

## 需真实浏览器复核
390px header/nav 面板、平板 header、控制区等高实测、四线组距观感、打印预览（12月日历多页、english 默认、japanese 竖版大格、徽章颜色）、键盘 Tab 焦点、iOS 输入放大、预览 100% 切换、字体授权弹窗。

## 他人 review 更新（2026-12-19 上午，资源 ?v=20261219c）+ 后续修复（?v=20261219d）

用户换人 review 后代码更新一遍并已上线，本地已同步远程最新版。更新内容：
- 移动端导航：2×2 网格改为汉堡抽屉 + 手风琴分组，header 一行放下 logo/三语切换/汉堡钮。
- 双列布局推广：habit-chart、name-tracing 加 `tool-split`（与 calendar 的 `cal-layout` 同构，左控制 320px / 右预览），面板限高内部滚动、打印按钮 `.panel-cta` 粘面板底常驻，不再遮挡下方 doc。
- calendar 月份跳转当前月 `active` 高亮 + `aria-current`；预览框无内滚时跳转改整页滚动。
- lede 两行截断改为点击展开（`.lede-toggle`）；预览缩放切换改分段按钮组（适宽/100%）。
- 首页 axis 区去框简化；privacy 三语标题改实义（不再是「中文/日本語/English」）。
- name-tracing「一行重复写满」全模式可用（中文/日文十字格也整行重复），模式钮文案缩短、页眉冒号随语言。

窄屏（780px 竖屏）真实浏览器验收结论：汉堡抽屉在、顶栏不裁切、卡片单列对齐、无横向滚动、预览整张装下、月份跳转可用——移动端基本项已验；桌面双列（tool-split/cal-layout）待宽屏复核。

验收新抓三处，本次修复（?v=20261219d）：
1. name-tracing 滑杆标签撞字：`.flabel` 原 `white-space:nowrap`，英文长标签溢出压到相邻字段。改允许换行 + 字距收窄，全站 11 处 range 标签同受益。
2. 下拉框文字截断（habit「One week (7 da」、name「Standard (red b」）：窄屏字段 flex-basis 150→164px、select 内边距收紧 + `text-overflow:ellipsis`，app.js 新增 select `title` 同步完整选项文案（切换/换语言时更新），截断时悬停/长按可读全文。
3. 顶栏半透明滚动透字：header 背景 rgba .92 + blur 改为不透明 `var(--paper)`。
