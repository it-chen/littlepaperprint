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

## 每日循环补跑（2026-12-19 11:04，资源 ?v=20261219e，未 push）

冻结解除后补跑。做了：
1. 验收小瑕疵三处 + 全站同类扫：mode-toggle 按钮 `white-space:nowrap`（「Chinese name」折两行根源）且译名缩短为 Chinese/中国語；非激活 toggle 字色 `--muted`→`--ink-2`（mode/lang/sheet-zoom 三处同步，日文界面「英語」太淡同类）；字体选择器改两列等宽 grid（Font/Weight 下拉等宽、手动框同宽、读取按钮整行），六个写字页同受益。
2. v1.0 Teacher Kit 班级批量上线（name-tracing 内置）：勾选「班级批量（老师用）」粘贴名单（一行一个、最多 40 人、每名截 24 字、textarea maxlength 2000），每人一页 `.sheet-page` 分页（末页 auto 防空白页、屏幕虚线分隔），英/中/日三模式与蓝红蓝/字体/字重全兼容；空名单/超限/页数三语 notice；批量时单名框禁用、ふりがな不套用到全班；FAQ 与首页卡片、meta 同步改实（不再说「开发计划中」）。
3. i18n：新增 2 条 + FAQ 答案改写，TEXT_I18N 由 i18n-parts 重新合并（735 条，三语齐全断言过）。

严格自审八角度：视觉（toggle/等宽已修）、交互（批量开关状态、名单解析去空行/截断模拟过）、i18n（735 条完整性）、打印（sheet-page 分页规则核对、print 段未动）、SEO（meta/FAQ/首页卡片同步、死链 0、sitemap 齐）、无障碍（notice role=status、按钮 aria-pressed 原有）、性能（40 页 DOM 量级可控、fitSheets 仅按宽缩放不压扁长预览）、数据（本轮无假日数据改动）。node --check 全过（app/holidays+22 页内脚本）、本地 http 全 200。

未验证（需 parent 真实浏览器）：批量 40 页打印预览分页与末页无空白、窄屏 mode-toggle 三钮一行、字体两列 grid 在 tool-split 窄面板观感、日文界面 toggle 字色。
下一版候选：oshitaku 补强 ＞ 台湾注音 / US long weekends；app.js 按语言拆分；i18n 校验脚本。

## 四条标准补齐（?v=20261219k，2026-12-20）
远程他人更新至 20261219j：移动汉堡抽屉、tool-split 双列（habit/name）、面板内滚打印粘底、月份 active、lede 展开、四页 shareBtn 短键 URL 分享等。
本次补齐：1) 工作台布局推广全部 15 工具页（tool-split/cal-layout），移动端预览前置首屏可见；2) 打印全页核对，修分页子页 margin/padding 叠加、break-inside 缺口、about/contact/privacy 标题打印；3) 通用状态层：控件 localStorage 持久化+URL 参数优先还原、复制配置链接（11 页新增，四页已有 shareBtn）、彩色/黑白省墨切换、纸面页脚极淡小字每页、恢复值校验 clamp；privacy 三语同步。
未验证：真实浏览器注入控件观感、40 页打印分页、页脚满页溢出、grayscale 打印、剪贴板。
规则修正（用户 2026-12-20）：【可选优化建议】不再等确认——与 ChatGPT/Gemini 讨论过且有价值的，主动执行（主人翁精神）；报告末尾仍附建议并标注已讨论/将主动执行。花钱/域名/删除/账号安全仍停等拍板。

## 实测问题修复（?v=20261219l，2026-12-20，未 push）
1. 普通控件刷新不记住（只有省墨记住）：根因是状态层把 URL 里任意非跟踪参数（如验收的 ?nocache=）当作分享链接，整表跳过 localStorage 还原。改逐控件合并：URL 参数（控件 id）优先、旧短键分享参数只赢其映射控件、未知参数不影响还原、其余由保存值填充；change 立即保存、input 防抖 150ms、pagehide flush，还原前抑制保存防默认值覆盖。Node DOM stub 模拟五场景全过（nocache 还原/URL 优先/短键/改值存读/分享 ink）。
2. 英文界面中文残留新控件：面板全站审计缺 15 条（田字格空格补满整行/格线配色/渐进淡出/标准/护眼绿/黑白省墨，日历主副地区/周数/备忘栏/12个月/全年总览/不叠加，英文四线、名字描红、拼音田字格、假名页同类），补 TEXT_I18N 三语 735→750，断言三语齐全且 app==i18n-parts 合并、面板 CJK 缺词 0 页。
3. 分享链接不带省墨：PT.initShare 统一注入 ink=0|1（四页旧 shareBtn 全覆盖），通用复制链接原已带 ink；还原端通用层读 ?ink= 生效。
4. 左栏底部固定栏切标签半行：桌面双列面板改 flex 列、仅 .controls 内滚、.panel-cta 改静态页脚不再覆盖滚动内容。
验证：node --check app/holidays+22 页内脚本、本地 http 全 200、i18n 断言、持久化模拟。未验证：真实浏览器刷新保持与面板滚动观感（parent 验收）。

## 外部 UI/UX+留存意见落实（?v=20261219m，2026-12-20，未 push）
1. 首屏人话+场景标签+一键预设卡：核心 7 页（calendar/name-tracing/tianzige/habit-chart/oshitaku/english-lines/japanese）由 app.js PAGE_GUIDE 通用层注入——一句用途（serif 大字）、标签（A4/Letter·免注册无水印·便利店直打，三语）、2-3 张预设卡（CSS 缩略小样：日历/格子/四线/星星/流程/省墨，无外部图），点击套用现有控件并 dispatch input/change（select 先行防预设覆盖文本、省墨同步 pt-ink、状态持久化与分享链接照常）。name-tracing「整周计划」以同名 5 页批量实现。
2. 预览画布：sheet-wrap 底色改中性浅灰 #EDEBE4+网格，纸张投影保留，画布上方加「白纸里的内容才会打印」注记（三语）；移动端预览适宽（fitSheets 原有）+ ≤640px 底部悬浮打印条（safe-area、body 留白、打印隐藏）。
3. 下一步推荐闭环：7 页预览下方 next-step 卡（日历→oshitaku/习惯表、描红→入园包/奖励表、田字格→拼音/名字等，三语），与原 related 区并存（related 在 doc 后、next 紧贴预览）。
4. 冻结边角降权：coloring/flashcards 移出首页主题包大卡区，降为 04「更多小工具」小卡行（不删页、导航保留）；核心工具权重不变。
5. 语言 URL 隔离：本轮不迁移，评估写入 docs/i18n-url-isolation-eval-2026-12-20.md——终局选 /ja/ /zh/ /en/ 烘焙生成（TEXT_I18N 作词库），等域名拍板后与换域名同批做。
自审：预设值全部落在现有控件合法域（select 选项/数值范围逐项核对）、极端输入不新增入口、i18n 新文案全三语（PAGE_GUIDE/GUIDE_UI/GUIDE_TAGS + DICT secMore）、打印隐藏 guide/next/canvas-note/悬浮条、桌面 grid 行位与移动 order 同步调整防重叠。
未验证：真实浏览器预设点击成品观感、移动悬浮条与预览适宽、首页小卡行观感（parent 验收）。

## 实测回归修复（?v=20261219n，2026-12-20，未 push）
1920×959 实测五处：
1. 左面板右列截断+横滚、name 模式按钮只剩黑白条：根因 `.controls` 双列布局改纵向时继承 `flex-wrap:wrap`，面板限高后控件 wrap 成第二列溢出右缘；mode-toggle 在面板 flex 列中被 shrink。修：split 下 controls `flex-wrap:nowrap;overflow-x:hidden`、面板子项不 shrink（仅 controls 滚动）、field/select `min-width:0`、mode 按钮省略号兜底。面板内宽 276px、模式钮约 92px/个。
2. 日历首屏整月破：guide 注入在 fitSheets 初算之后、未重算缩放，预览被顶下折叠线。修：initPageGuide 后 rAF refit + 语言切换 refit；guide 紧凑化（句 16px、标签 24px、预设卡横排 54px 高、desc 桌面隐藏）。数值：预览顶约 530px、可用高 417px、zoom 0.490、整月 550×389px 首屏完整。
3. 用途句位置：guide 改插标题正下方、lede 之前（grid row 3/4、移动 order 同步），lede 桌面 clamp 1 行。
4. 画布：底色 #EDEBE4→#D9D5C9、网格加深、纸影加深（打印去影）；打印提示小方框改圆形 i 图标。
5. 下一步卡太远：预览框 max-height 799px→min(600px,100dvh-190px)，next margin 26→16，紧贴预览。
验证：node --check app/holidays、本地 http 抽查 200、布局数值计算如上。未验证：真实浏览器五处观感（parent 验收）。

## 面板固定区遮挡修复（?v=20261219o，2026-12-20，未 push）
实测：name-tracing 初始 Tracing rows 标签下半被底部固定 Print 区切、滚动后 Class set 复选框被顶部固定模式按钮区切。根源：split 面板为 flex 列（顶部 mode-toggle 固定 + 中间 .controls 内滚 + 底部 .panel-cta 固定），滚动内容在内滚区上下边缘硬切，观感如被固定区遮挡；.controls 原 padding-bottom 16px、无 scroll-padding，末项/焦点跳转贴边。
修（全站 cal-layout/tool-split 15 页同受益）：.controls 加 scroll-padding-top 16px/bottom 36px、padding-top 6px/bottom 36px（首尾控件可完整滚离固定区）、padding-left 2px（复选框/焦点描边不贴边裁切）、padding-right 8px；.field 加 scroll-margin-top/bottom 同值（键盘焦点/程序滚动不贴固定区）；加 local/scroll 背景滚动阴影——仅当固定区下还有内容时出现，提示可滚而非遮挡。移动端面板不内滚、CTA 静态，不受影响；打印未动。
验证：node --check app/holidays 过、本地 http 22 页+assets 全 200、CSS 括号平衡、?v= 45 处 bump 旧版 0 残留。未验证：真实浏览器 name-tracing 初始/滚动后标签完整观感与滚动阴影（parent 验收）。

## 每日循环（2026-12-20，?v=20261220a）
本版：新增 calendar-us-2027.html（2027 美国联邦假日・9 长周末・PTO 攻略，英文主承接+中日段），四地区年份页齐。全站导航 navCalUS 三语、首页卡片+季节主推、calendar 内链、sitemap 同步。
严格自审：数据由 holidays.js US 规则逐日算出并与 5 U.S.C. §6103/OPM 口径核对（11 假日、observed 4 日、9 长周末、圣诞请4休10 算术复核）；自抓两处导航漏加（台湾页 current 变体、新页自引用挡住批量脚本）已修、全站 23 页 navCalUS 齐；node --check app/holidays+全部页内脚本过；本地 http 全 200；死链 0（1 处 JS 模板假阳性）；?v= 47 处统一 20261220a、旧版 0 残留；FAQ 结构化数据与可见 FAQ 一致。
未验证：真实浏览器新页观感与打印表分页（parent/线上验收）、窄屏、键盘、iOS 放大、40 页 Teacher Kit 分页（沿用未验证清单）。

## 每日循环（2026-12-21，?v=20261221a）
本版 v1.3（2026-12-20 三方 review 共识第 1 位）：新增 name-labels.html「お名前シール・姓名贴」，赶 1–4 月入园入学季。4 尺寸（大70×25 水筒・文具箱/中50×18 ノート・お道具箱/小35×12 えんぴつ・クレヨン/極小25×9mm，2mm 间隔、虚线裁切、mm 精确）、单名整张铺满、班级名单模式（最多 40 人、每人 2/4/6/10 枚、sheet-page 多页分页，做稳了未砍）、班级/组别小字、图标 emoji 15 种、圆角/直角、淡彩底色 6 色（省墨 grayscale 兼容）、A4/Letter、长名自动缩字号（CJK=1em/拉丁≈0.56em 估宽+省略号兜底）、空名/空名单三语示例占位（灰字+面板提示）。普通纸剪贴与市售标签纸双用法写入说明与 FAQ（标签纸面付け各品牌不同、先试打对位，不承诺对齐）。集成：全站 24 页导航（生活习惯组 oshitaku 之后、navNameLabels 三语）、首页 TOOLS 卡片+gridLife、sitemap（priority 0.9）、keywords/roadmap v1.3 节、AGENTS 架构表、PAGE_GUIDE 预设卡 3 张（入園セット/えんぴつ小/省墨）+next-step、FAQ 5 条+JSON-LD 与可见一致、related 内链 kindergarten/oshitaku/name-tracing/habit-chart。资源 ?v=20261220b→20261221a 全站 49 处、旧版 0 残留。未 push（parent 推送+线上验收）。
枚数算术（可用宽 A4 190/Letter 195.9mm、高预算 272/254mm、间隔 2mm）：A4 大 2×10=20（网格142×268mm）、中 3×13=39（154×258）、小 5×19=95（183×264）、極小 7×24=168（187×262）；Letter 大 18、中 36、小 90、極小 161。网格高均 ≤268mm < 打印 min-height 276mm，不溢出空白页；大/中网格居中、左右留白（尺寸按规格不拉伸）。
严格自审八角度：视觉/移动（tool-split+guide 沿用、h1 短、控件全走 42px 全局规范未自设高度）；交互极端（空名示例、41 人截断+三语提示、名单空行过滤、XSS 转义、state 恢复时 mode 可见性靠 change 监听兜底——通用层在 text 同恢复时跳过 select input，本页 input+change 双监听）；i18n（新页 62 个静态文本节点+placeholder+title 全 TEXT_I18N 覆盖、英文译文 CJK 残留 0、doc 日/中/英 data-lang-block、面板通知三语、示例名随语言；顺手补 crumb「Little Paper World／／」2 条恒等词条，全站 crumb 缺口清零；TEXT_I18N 750→810 条、三语齐全、app==i18n-parts 合并断言过）；打印（仅 .sheet、sheet-page 分页、label break-inside avoid、底色 print-color-adjust exact、页脚极淡小字每页、Ctrl+P 走 lastPage）；SEO/死链（title/meta 带 お名前シール 無料 テンプレート/名前シール 印刷 入園+姓名贴打印+name labels printable kids、死链 0、sitemap XML 合法）；无障碍（label 包裹、notice role=status、图标 aria-hidden）；性能（无外部资源、班级最大 400 枚 DOM 可控）；数据（枚数算术+Node DOM stub 模拟 19 场景全过：8 种尺寸×纸张枚数、40×4=160 枚 5 页、截断、示例、长名缩字、转义）。node --check app/holidays+21 页内脚本全过、本地 http 24 页+assets 全 200。
自抓修复：集成脚本 zh/ja navOshitaku 锚点同文撞车（改带 navHabit 上下文锚点后重跑，导航/bump 已先行完成未重复）；验证首轮 3 FAIL 经核为 JS 模板死链假阳性、crumb 恒等词缺口（已补）、DICT 正则误算语言键（实际三语 70 键一致）。
未验证（需 parent 真实浏览器/线上）：新页视觉观感（大/中网格居中留白、guide 预设卡、窄屏面板与预览）、真实打印分页与虚线/底色实印、标签纸实物对位、键盘焦点遍历、iOS 放大、本机字体授权弹窗、40 页 Teacher Kit 分页（沿用清单）。极端长名在極小尺寸字号触底 2mm 后省略号截断（FAQ 已引导大/中尺寸）。
下一版候选：oshitaku 补强（纯图模式/年龄预设，已讨论将主动执行）＞ 入园入学聚合包 F ＞ 台湾注音/课程表；i18n 校验脚本自动化（本轮验证脚本可入仓）。KanjiVG/数学100/涂色/闪卡冻结不变。
线上验收修复（?v=20261221b）：真实浏览器发现 name-labels 左控制区被压成约55px——panel max-height 420px 内固定区（常显 infoNotice+空 notice+CTA+privacy）吃满。修全站：panel max-height 改 max(600px,100dvh-240px)、.controls min-height 240px、.notice:empty 隐藏；小尺寸标签文字垂直不居中（.nl-text 改 flex column 居中）。其余验收：导航/首页卡片/三语标题/输入改名/小尺寸95枚/班级模式/图标/英文无中文残留均正常。
复核再修（?v=20261221c）：控制区高度已恢复（约220px、calendar/name-tracing 未受影响），但小尺寸+班级小字两行被裁——flex column 内 <br> 成额外 flex item 撑高。去掉 <br>，名字/小字字号上限再收（0.36h/0.20h）。
