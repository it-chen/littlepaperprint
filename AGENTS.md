# AGENTS.md — Little Paper Print（仓库 littlepaperprint）操作手册

给后续接手这个仓库的 agent（和人）看的正本。改代码、加工具、更新数据前先读完。

## 用户宪章（2026-12-29 终极指令）

- **Etsy 全停**（备货/开店/上架均停，12-29 review 的 Etsy 先备货共识作废）；**Google AdSense 为唯一变现门**，终极目标做成最火热的打印站。
- **Muse 为站主人**，ChatGPT/Gemini 为助手；三方以 Web 专家、SEO 专家、运营专家、营销专家角色自主运营，讨论频率/内容/升版频率自定（现每 12 小时一轮），只向用户报最终结论。
- 三方搞不定的问题上 X 取经；**仅在需要用户提供个人信息/账户信息时通知介入**（如 AdSense 加站提交最后一击、广告代码片段确认）。
- 汇报口径：先报变现门与漏斗（索引/展示/点击/收入），产出数字不作进展。

## 多 agent 协作铁律（2026-12-23 用户定）

本站与姊妹站 TestNihongo 均有多个 agent 在维护。**所有修改必须写进本 AGENTS.md**（改了什么、为什么、影响哪些文件/配置、验证结果），不写等于没改。动手前先读本文件并同步远程最新代码；改完同步更新本文件与相关 docs，再部署验证。禁止只改代码不留记录，禁止拿旧本地覆盖远程。

## 变更记录（倒序，最新在上）

- 2027-01-02 v2.9 打印设置模块 + 两页加厚 + 过时承诺清理（12 小时循环晚轮，ChatGPT+Gemini 四视角碰撞共识 B 第一/D 暂缓，见 docs/review-2027-01-02-evening.md；不新增页、不建独立指南页）：打印设置指南模块（三语 data-lang-block，同一核心文本+每页一句专属开头）挂 name-tracing/timetable/checklist/habit-chart 四页 doc 区（纸张 A4/Letter 一致性、100% vs 适合页面、方向自动、背景图形、关页眉页脚、另存 PDF、双面翻转边、先打一页、症状对照裁边/变小/描红太淡）；name-tracing 新增「入学前 4 周练名字安排」、timetable 新增「开学第一周和前一晚收书包」（三语，审计最薄的两张季节页，采 ChatGPT 只做 2 页的克制版，Gemini 4 页版未采）；english-lines/flashcards/name-tracing 三处「开发计划中」旧承诺改留言征集口径（词库同步改键与三语值），删词库两条孤儿条目（教师批量/涂色季节主题，1061→1059 条）。留言箱 KV req: 为空。资源 ?v=20270102c→d（37 根模板含 404），108 页。验证（本地）：build-i18n 108 页、check-i18n 全过未抬阈值、node --check app.js/i18n-dict 过、三语烘焙页新节与无跨语泄漏核对；自审抓修 name-tracing 词库 zh 值未随键更新致 zh 页仍显示旧承诺，已修。**教训/规矩：改 TEXT_I18N 键必须同步检查 zh 值，zh 烘焙页显示的是 zh 值而非键原文。** 未验证：390 窄屏、打印实物、iOS——部署后线上验收。影响文件：name-tracing.html、timetable.html、checklist.html、habit-chart.html、english-lines.html、flashcards.html、assets/i18n-dict.js、37 根模板（仅 ?v=，含上述页）、生成目录 zh/ja/en、sitemap.xml、docs/review-2027-01-02-evening.md+roadmap+keywords、AGENTS.md。

- 2027-01-02 v2.8.2 四线三格占格高度拉伸校准（v2.8.1 换默认字体栈后线上验收未完全通过：拼音页 b d h k l f 顶端仅略越第二线、t 基本齐第二线、英文大写只占中格）：根因是字体天然度量（字号=行高×0.62，x 高≈0.45–0.55em、升部≈0.66–0.76em）无法同时让中格字母填满中格、高字母填满中上格，课本范写本就是拉伸字形。修复：`.eline .txt` 加 `transform:translateY(.05em) scaleY(1.32);transform-origin:0 100%`（绕盒底拉伸、translate 把缩放后基线放回第三线；基线距盒底≈0.17em，(1.32−1)×0.17≈0.054em）。PIL 逐字母量测（Liberation Serif，H=行高，第二线=0.333H、第一线=0.667H、第四线=基线下 0.333H）：a/o/e/m 顶 0.385H、b/d/h/k/l 顶 0.568H（上格上半部）、f 顶 0.577H 且脚踩第三线不进下格、t 顶 0.462H 明确进上格、英文大写顶 0.54H 占中上格、p/g/q/y 尾基线下 0.17H 不到第四线、j 占三格、i 点 0.54H、ā 0.50H、ǚ 0.66H 不越第一线；sans 度量下高字母更高、中格字母越第二线更多，属字体差异。纯 CSS 修复，五页共用 .eline（pinyin-lines/english-lines/name-tracing/weekly/kindergarten）与字体选择器自选字体、打印 CSS 同样受益。**教训/规矩：四线三格占格验收要量高度不只看方向——中格字母顶贴第二线、高字母顶进上格上半部、大写占中上格，三者同时满足才算过；改字号系数/scaleY/字体栈任一须重新逐字母量测。** 资源 ?v=20270102b→c（37 根模板含 404），108 页。影响文件：assets/style.css、37 根模板（仅 ?v=）、生成目录 zh/ja/en、sitemap.xml、AGENTS.md。

- 2027-01-02 v2.8.1 四线三格默认字体占格修复（用户复核小红书拼音图后要求网站生成效果再确认，浏览器实测抓到）：排版代码本身正确（基线落第三线、字号按行高缩放，切 Georgia/楷体后全部预设占格正确），但 `.eline .txt` 默认字体栈 `"Comic Sans MS","Segoe Print","Bradley Hand",cursive,sans-serif` 在无 Comic Sans 的环境（iOS/Android/Linux 等）回退到手写体，其升部≈x 高度，致 b d h k l 及 zh/ch/sh 的 h 只占中格（规范应占中上格）、f 脚伸进下格（规范占中上格、脚踩第三线；占满三格的是 j）、t 勉强进上格；p g q y（中下格）、j（三格）、i/ü/声调（上格）原本正确。修复：默认栈改为 `"Comic Sans MS",Georgia,"Times New Roman","Kaiti SC","STKaiti","KaiTi",serif`——Comic Sans MS 在 Windows/macOS 升部正常保留首位（外观不变），缺失时回退 Georgia/楷体/serif 均为正常升部；删 Segoe Print/Bradley Hand/cursive 回退。a 字形取舍：拼音课本 a 为单层 ɑ 形，Georgia/楷体拉丁 a 为双层，但占格正确优先于 a 形似，且 Win/Mac 默认仍是手写感 Comic Sans；无单层 a 又升部正常且跨平台预装的字体可选，故接受双层 a 回退。字体选择器用户自选字体（--practice-font）不受影响，但其 Comic Sans/手書き预设在无 Comic Sans 环境同样可能回退手写体、占格不准，属用户自选。**教训/规矩：四线三格（pinyin-lines/english-lines 共用 .eline）默认字体必须升部正常，禁止 cursive/手写体进默认栈；新增字体选项或改字体栈前先验占格（b d f h k l t 中上、f 不进下格、p g q y 中下、j 三格、a o e m 中格）。** 资源 ?v=20270102a→b（37 根模板含 404），108 页。影响文件：assets/style.css、37 根模板（仅 ?v=）、生成目录 zh/ja/en、sitemap.xml、AGENTS.md。

- 2027-01-02 v2.8 入园入学季集群强化（12 小时循环上午轮，承接 01-01 晚三方共识 E，见 docs/review-2027-01-02.md；不新增页、不建聚合 hub）：name-labels 三语新增「贴的顺序与防脱落」、oshitaku 三语新增「入园入学前 4 周练习计划」、school-supplies-checklist 三语新增「4 周倒排表」、emergency-card 三语新增「什么时候该重打一张」；补 name-labels/oshitaku 中英说明厚度（此前单段、明显薄于日文）；related 补全：oshitaku +开学清单/紧急联络卡、school 清单 +oshitaku/姓名描红（各 7 条上限）。留言箱 KV req: 为空。资源 ?v=20270101b→20270102a（37 根模板含 404），108 页。验证（本地）：build-i18n 108 页、check-i18n 全过未抬阈值、node --check app.js 过、三语烘焙页新节标题序列核对（自审抓 school ja/en 节误入中文块，已修正复核）、related 计数 7/7 无自链。未验证：390 窄屏、打印实物、iOS——部署后线上验收。影响文件：name-labels.html、oshitaku.html、school-supplies-checklist.html、emergency-card.html、37 根模板（仅 ?v=，含上述页）、生成目录 zh/ja/en、sitemap.xml、docs/review-2027-01-02.md、AGENTS.md。

- 2027-01-01 v2.7 核心练字页内容加厚 + AdSense 自查（12 小时循环晚轮，ChatGPT+Gemini 四视角碰撞共识 D>E，见 docs/review-2027-01-01-evening.md；不新增页，证书/March 日历过审前不做、家庭周计划延后）：english-lines/tianzige/pinyin-tianzige/pinyin-lines 各加一节实用安排（周安排/描红四步退阶/听写前一周/声母分组练法）+1 条 FAQ，三语 TEXT_I18N 新增 18 条（词库经 JSON 解析重写、1061 条，构建烘焙替换 1266）；修过时文案两处（tianzige FAQ 教师批量已上线指路 name-tracing、coloring FAQ 季节图案承诺改留言征集，与涂色冻结口径对齐）。自查：KV req: 留言为空、v2.6 线上已确认（?v=20270101a/ads.txt 200，旧「未部署」注结清）、ads.txt/robots/sitemap/about/contact/privacy 线上 200、sitemap 108 URL、en/ja FAQ JSON-LD 无中文残留、无占位文案。资源 ?v=20270101a→b（36 根模板+404），108 页。验证（本地）：build-i18n 108 页、check-i18n 全过未抬阈值（中途自审抓词库新条目嵌套进末条目致 en 残留，修复后通过）、node --check app.js/i18n-dict 过、en/ja 烘焙页新内容核对。未验证：390 窄屏观感、打印实物——部署后线上验收。影响文件：english-lines.html、tianzige.html、pinyin-tianzige.html、pinyin-lines.html、coloring.html、assets/i18n-dict.js、36 根模板+404（仅 ?v=，含上述页）、生成目录 zh/ja/en、sitemap.xml、docs/review-2027-01-01-evening.md+roadmap、AGENTS.md。

- 2027-01-01 v2.6 内链补全 + 首页季节格一月口径（12 小时循环，ChatGPT+Gemini 四视角碰撞共识 D+E-lite，见 docs/review-2027-01-01.md；不新增生成器、不做 March 日历/证书）：① 修 7 页全站导航不一致——oshitaku 分组错位（生活条目混入写字组）、habit-chart 写字组重复 checklist/餐单、pinyin-lines 的 english-lines href 误指自身、pinyin-tianzige 缺 pinyin-lines、checklist/labels/name-labels 场景页链接混入导航，全部恢复标准导航（写字7/日历7含Jan+Feb/生活9/主题包5，场景页不进导航），current/has-current 保留，程序校验 36 模板 nav href 序列全同（28 条）。② related 补全：calendar +February、四地全年页 +January/February、checklist/labels/name-labels 补 packing/school、timetable/emergency 补餐单+school；每页 related ≤7 条（calendar 删田字格/四线/日语、checklist 删 oshitaku/入园包、labels 删入园包腾位），request 删 related 自链。related 入链 February 1→6、school 1→6、packing 2→5、餐单 2→4、January 2→6。③ 首页：TOOLS 补 Jan/Feb/packing/school/moving 五卡（三语，首页搜索可达，不进 SECTIONS 网格；TOOLS 共 31=全部工具）；季节格改 8 卡 Jan/Feb/habit/calendar(span2)/四地全年页，seasonTitle/Desc 三语改一月口径（「一月先打这几张」），habit 卡文案提 2027 新年目标预设；style.css #gridWrite 末卡 span3→span2 修 card6 旁 2 列空洞并改注释（平板 span2/移动 span1 不变）。④ request.html 加厚：表单后 .doc 三语 data-lang-block（可留言模板类型/排期与可选邮箱通知/隐私删除 + FAQ 3 条），FAQ JSON-LD 三语随 build 生成。⑤ about 三语工具清单补餐单、packing/school/moving 场景清单、Jan/Feb 2027 月历、留言页。资源 ?v=20261231c→20270101a（36 根模板+404）。108 页（36×3）。验证（本地，未 commit 未部署）：build-i18n 108 页、check-i18n 全过未抬阈值、node --check app.js 与 index 页内脚本过、nav 序列 36 页全同、related 入链复算如上且全站 ≤7 无重复无自链、三语烘焙页季节标题/request FAQ/about 清单核对且 request 无跨语泄漏、en/calendar related 含 February 链接、本地 http 抽查 /、/en/、ja/request、en/february 均 200。未验证：390 窄屏季节格 8 卡与 gridWrite 末卡横排观感、真实浏览器视觉、打印实物——部署后线上验收。影响文件：index.html、request.html、about.html、calendar.html、四地全年页、checklist.html、labels.html、name-labels.html、timetable.html、emergency-card.html、oshitaku.html、habit-chart.html、pinyin-lines.html、pinyin-tianzige.html、assets/app.js、assets/style.css、36 根模板+404（仅 ?v=，含上述页）、生成目录 zh/ja/en、sitemap.xml、docs 四件+review-2027-01-01.md、AGENTS.md。

- 2026-12-31 v2.5 搬家清单场景页 moving-checklist.html（12 小时循环晚轮，ChatGPT+Gemini 四视角碰撞共识 A，见 docs/review-2026-12-31-evening.md）：仿 packing-list 范式，三语 data-lang-block H1/lede/CTA/doc/FAQ 4 条、静态英文 sheet 兜底+JS DATA 三语渲染；5 组时间线（搬家前4周/前2周/前1周/前一天与当天/搬入后）共 33 项（7+7+7+6+6，三语同数），含日本家庭手续（解约通知期限、転出届/転入届 14 天、水电煤气停开、邮局転送、幼儿园/学校转园转学、银行保险地址变更）三语各自本地化；sheet 底部箱号反查小表 BOX-01～06（箱号/房间/内容/易碎勾选，JS 三语渲染），item padding 收紧至 .82mm 保一页。CTA：打印、自定义（checklist.html?scene=moving）、搬家箱标签（labels.html 纯链——pt-state 通用 restore 在有保存 textarea 文本时抑制 select 的 input 事件，?preset=moving 对老用户会出现预设名与标签内容不一致，故不用深链，与 v2.0 scene 参数教训同源）。checklist.html 新增 moving 预设（三语时间线分组，与场景页同源 33 项）+预设下拉选项（TEXT_I18N 新增 3 条：选项/H1/lede，H1/lede/meta/doc 三语同步改五种预设）+?scene=moving 走现有通用 scene 逻辑（PRESETS[scene] 命中即 loadPreset，无需改逻辑）；related 互链：moving 页链 checklist/labels/emergency/packing，checklist/labels/packing related 加 moving。DICT navMoving 三语（搬家清单/引っ越しリスト/Moving Checklist，未加全站导航，沿 packing/school 场景页惯例）、PAGE_META 三语、sitemap 优先级 0.9 名单加 moving-checklist.html，资源 ?v=20261231b→c（36 根模板含 404）。108 页（36×3）。验证（本地，未 commit 未部署）：build-i18n 108 页、check-i18n 全过未抬阈值、node --check app.js/i18n-dict/build-i18n 与 moving/checklist/labels/packing 页内脚本全过、三语烘焙页 H1/canonical/FAQ 4 条核对、en 页可见文本汉字残留 6（logo 印+语言切换）、sitemap moving 三语 priority 0.9、checklist 三语 moving 选项与 H1 烘焙正确。未验证：390 窄屏单列观感、打印实物一页装下（仅 mm 估算）、真实浏览器视觉与 ?scene=moving 在有保存清单时的覆盖实测——部署后线上验收。影响文件：moving-checklist.html（新）、checklist.html、labels.html、packing-list.html、assets/app.js、assets/i18n-dict.js、scripts/build-i18n.mjs、36 根模板（仅 ?v=，含上述三页）、生成目录 zh/ja/en、sitemap.xml、docs 四件+review-2026-12-31-evening.md、AGENTS.md。

- 2026-12-31 v2.4 打印需求留言板块 request.html（用户明确要求，参照 TestNihongo 留言）：访客留言想要什么打印工具/模板，可选填邮箱（非强制）做好后通知、可选称呼、蜜罐字段防垃圾、提交成功/失败三语页内提示（失败不假装成功）。后端扩展现有 Worker `lpp-ai-helper` 新增 `POST /api/request`（严格 Origin、限流 5/IP/天+100/全局/天 hashed IP、内容 2–1000 字、邮箱格式校验、存 KV `lpp-ai-rl` 前缀 `req:` JSON{ts,lang,name,email,message,status:new}，绝不公开回显）。Worker 经 Cloudflare API multipart PUT 部署（保留 AI/AI_GATEWAY_ID/RL bindings，modified 2026-12-31T02:20Z）；**注意：现有 CF token 无 KV 读写权限（API 401），留言读取目前只能用户在 Cloudflare 控制台 Workers→KV→lpp-ai-rl 看 `req:` 前缀，或给 token 加 Workers KV Storage Edit 后 Muse 可代查/删除/发通知**。入口：全站页脚「留言许愿」+首页 about 上方克制卡片+contact 页三语互链；privacy 三语补留言/邮箱用途保存删除并修正「不收集邮箱」绝对表述；DICT navRequest/req* 三语、PAGE_META 三语，资源 ?v=20261231b，105 页（35×3）。验证：node --check app.js/worker/build 过、build-i18n 105 页、check-i18n 全过未抬阈值、Worker 假 KV 极端输入实测（空/超长/坏邮箱/蜜罐不存/坏 Origin 403/限流 429）全过、线上 /api/health 正常+真实测试留言提交成功（内容标注 test，因 token 无 KV 权限未能删除，待控制台删）。未验证：390 窄屏、iOS、真实浏览器视觉（子任务无浏览器，curl 验收三语页）。影响文件：request.html（新）、index.html、contact.html、privacy.html、assets/app.js、assets/style.css、scripts/build-i18n.mjs、workers/ai-helper/worker.js、35 根模板（页脚+?v=）、生成目录 zh/ja/en、sitemap.xml、AGENTS.md。

- 2026-12-31 v2.3 habit-chart 2027 新年目标预设（12 小时循环，承接 12-30 review 排序「新年目标不单独建页、habit 预设 1/1–3 承接」）：预设下拉新增三语 🎍 2027 目标（早起/运动20分钟/读书/少刷手机/语言练习/存钱，成人向扩人群），选中自动切一月 31 天版；界面语言切换时保持预设家族（2027 预设切语言仍为 2027 版，不回落儿童预设）；doc 三语新增「先打卡一个月」段+FAQ 1 条（TEXT_I18N 5 条），related 加 checklist/weekly-meal-planner 顺手第二张。资源 ?v=20261231a。验证：build-i18n 102 页、check-i18n 全过（自审抓词库插入括号错位致 en 残留 95，修复后通过，未抬阈值）、node --check app.js/i18n-dict 过。影响文件：habit-chart.html、assets/i18n-dict.js、34 根模板（仅 ?v=）、生成目录 zh/ja/en、sitemap.xml、docs 三件+review-2026-12-31.md、AGENTS.md。

- 2026-12-30 v2.2 一周餐单 weekly-meal-planner.html（12 小时循环晚轮）：横版一页 7 天×早/午/晚/备注 contenteditable 表格+底部 12 格采购清单栏；三语示例周、恢复示例/清空空白/周一⇄周日开始（内容随星期移动不錯位）、localStorage pt-mealplan-v1 按语言各存一份不上传、格子截 60 字/采购 40 字、粘贴纯文本、Enter 收起、打印 A4 横版；CTA 跳 checklist 购物清单，doc 讲一锅多吃排餐法+与 checklist/habit/timetable/emergency 联动，FAQ 4 条三语。全站导航生活组 checklist 后（33 模板+新页，404 无导航）、首页 gridLife 第 9 卡（桌面末卡 span3 横排、平板末卡改 span1 防空洞、移动重置，style.css 同步）、checklist related 加餐单、DICT navMealPlan 三语、PAGE_META 三语、sitemap 0.9，资源 ?v=20261230b→c。线上验收抓修：sheet 漏 landscape 类致表格溢出纸面，已加 landscape+单元格 keep-all 断行+起始日按钮文案随状态切换，重新部署复验。Gemini 四视角碰撞本轮因 AI Studio spend cap 403 未跑成（需用户调高上限），合并判断见 docs/review-2026-12-30-evening.md。验证：build-i18n 102 页（34×3）、check-i18n 全过、node --check app.js 与页内脚本过、三语烘焙页 title/H1/canonical 核对。影响文件：weekly-meal-planner.html（新）、index.html、checklist.html、assets/app.js、assets/style.css、scripts/build-i18n.mjs、33 根模板（导航+?v=）、生成目录 zh/ja/en、sitemap.xml、docs 四件、AGENTS.md。

- 2026-12-30 v2.1 February 2027 日历页 + AdSense 就绪补齐（12 小时循环）：新增 february-2027-calendar.html（2/1 周一/28 天/2/28 周日，静态月历 Presidents' Day 2/15 标注、空白/US/JP/CN/TW 五预设直达生成器 2 月、四地区假日对照 CN 春节 2/5–13+2/14 调休/JP 2/11・2/23/TW 2/4–10・2/28、FAQ 5 条、zh/ja 摘要，与 January 互链）；修 January 页缺全站导航/header 未闭合与 JSON-LD 误抄美国全年 FAQ（Gemini 指出、实测属实）；全站导航加 navFeb2027 三语（34 模板）；privacy.html 三语补 AdSense 广告 Cookie/个性化广告披露+opt-out、删「不投放广告/无追踪」；PAGE_META 三语、sitemap 优先级 0.9，资源 ?v=20261230a。月份页止于 2 月，3 月后看 GSC 展示再定防 doorway。验证：build-i18n 99 页（33×3）、check-i18n 全过、node --check app.js 过。影响文件：february-2027-calendar.html（新）、january-2027-calendar.html、privacy.html、assets/app.js、scripts/build-i18n.mjs、34 根模板（导航+?v=）、生成目录 zh/ja/en、sitemap.xml、docs 四件、AGENTS.md。
- 2026-12-29 AdSense 就绪第一步（用户宪章）：新增根目录 ads.txt（google.com, pub-6692924070883919, DIRECT, f08c47fec0942fa0，与 TestNihongo 同发布商）；新增 docs/adsense-readiness.md 就绪清单（已就绪项/风险/加站步骤/时机判断：观察 1–2 周索引展示、最迟 2027-01 中旬前提交）；roadmap 变现顺序改 AdSense 唯一、删 Etsy/Gumroad 数字包优先项；AGENTS.md 顶部加宪章。**部署清单更新：Direct Upload 目录须包含 ads.txt**（根 *.html、ja/zh/en、assets、_headers、_redirects、favicon.svg、robots.txt、sitemap.xml、manifest.webmanifest、ads.txt）。
- 2026-12-29 v2.0 checklist 场景入口页 packing-list.html + school-supplies-checklist.html（每日循环，承接 12-28 review 合并判断：只做 2 个有独立搜索意图的入口，grocery/daily 等 GSC 冒词再拆防稀释）：旅行打包 37 项六组（证件/衣物/洗漱药品/电子/孩子用品/出门前确认）与开学入园 32 项五组（文具/生活用品/衣物鞋/文件/贴名准备），三语 H1/lede/doc/FAQ 各自 data-lang-block（烘焙后每语只留本语，FAQ JSON-LD 随之本地化）、一页两列可打印纸面（静态英文兜底、JS 按界面语言重渲染、姓名日期线+4 空白行、分组彩条）、三 CTA（直接打印/自定义/一人一份 copies=4）。checklist.html 新增 ?scene=travel|school 深链：PT.onReady 后 60ms loadPreset，显式场景链接优先于 localStorage 保存清单（通用 restore 的 select input 在有文本恢复时被抑制，单靠 ?preset= 会出现预设名与清单内容不一致，故用 scene 参数）；copies 等 URL 参数照常生效。互链：checklist related 加两场景页、labels related 加 packing、name-labels related 加 school，场景页 related 带顺手第二张（labels/name-labels/emergency/timetable，治 12-28 review 指出的单 PV 漏斗）。DICT navPacking/navSchoolSupplies 三语、PAGE_META 三语、sitemap 优先级 0.9（build-i18n 名单同步）、keywords/roadmap/print-scenes 同步。资源 ?v=20261229a。验证（本地）：build-i18n 96 页（32×3）、check-i18n 全过未抬阈值、node --check app.js 与三页页内脚本全过、三语烘焙页 H1/canonical/FAQ 4 条逐页核对、本地 http 抽查 200。自审抓修：packing 文案初稿写 38 项实为 37 项，已改三语。线上验收（桌面真实浏览器）：en packing 两列 37 项一页装下、CTA 不折行、无中文残留；ja school 纸面全日文；checklist?scene=travel&copies=4 自动切旅行预设+4 份渲染正常。自审抓修：ja 纸面标题末字「ト」单独折行，.sc-title 8mm→7.2mm+keep-all 后重新部署。未验证：390 窄屏单列观感（验收工具无视口模拟）、打印实物、scene 深链在有保存清单时的覆盖实测。影响文件：packing-list.html、school-supplies-checklist.html（新）、checklist.html、labels.html、name-labels.html、assets/app.js、scripts/build-i18n.mjs、31 个根模板（仅 ?v=）、生成目录 zh/ja/en、sitemap.xml、docs 三件、AGENTS.md。
- 2026-12-28 v1.9.3 拼音四线三格 pinyin-lines.html（用户指出中国拼音也有四线三格打印需求，一年级拼音书写规范即四线三格；此前只有拼音田字格+英文四线）：预设声母表23/单韵母+复韵母/前鼻+后鼻韵母/整体认读16/四声调（āáǎà…ǖǘǚǜ 全套）/空白四线三格/自定义，范写→描红（深浅/渐进淡出）→空白行，复用 english-lines 四线渲染（组距=0.5倍总高=1.5格高、第三线标红、行高9–24mm、护眼绿/省墨、页眉、分享链接、字体选择器）；数字调自动标调（ma1→mā、liu2→liú、gui1→guī、nv3→nǚ、ju4→jù，标调顺序 a>o/e>i/u并列标后、j/q/x/y 后 ü 去点、轻声5不标，19例假DOM实测全过），极端输入截断（2000字/60行/行120字）。doc 讲占格规范（中格为主、b/d/h/k/l 上伸、p/q 下伸、声调标上格）+标调/ü 规则+FAQ 4条；与 pinyin-tianzige/english-lines 互链（两页 related 加链）。全站导航写字组拼音田字格之后（30模板）+首页 gridWrite 第4卡（7卡：桌面 large+1/1+1+1/末卡span3、平板 large行+2+2+末卡span2，铺满无空洞；ā 四线样张图标）+DICT navPinyinLines 三语+TEXT_I18N 31条+PAGE_GUIDE 预设卡+PAGE_META 三语（en: Pinyin Four-Line Practice Paper）+sitemap 优先级0.9+keywords/print-scenes 同步。**不接 AI 助手**（拼音生成准确性把握不大，AI_TOOLS 未加本页）。资源 ?v=20261228b。验证：build-i18n 90页（30×3）、check-i18n 全过未抬阈值（自审抓 en 残留一条 FAQ 未进词库+新页导航重复/related 自链，已修）；node --check app.js/页内脚本全过。未验证：390窄屏、打印实物、声调字形在各系统字体下的占格观感（部署后线上验收）。影响文件：pinyin-lines.html（新）、index.html、assets/app.js、assets/i18n-dict.js、assets/style.css、scripts/build-i18n.mjs、pinyin-tianzige.html、english-lines.html、29个根模板（导航+?v=）、404.html（仅?v=）、生成目录 zh/ja/en、sitemap.xml、docs 两件、AGENTS.md。
- 2026-12-28 v1.9.2 January 2027 日历词承接（用户 12-27 拍板优先于 v2.0 checklist 场景入口页，checklist 顺延不取消）：盘点结论为此前无 January 2027 专属承接（仅全年生成器+四地区年份页，en 页正文无 January 2027 落地意图）。新增 january-2027-calendar.html 英文主承接页（calendar january 2027 / january calendar 2027 / free printable january 2027 calendar 意图）：H1+lede 直答 2027-01-01 星期五、31 天、1/31 星期日；静态可打印 1 月月历（周日起始、US 假日 1/1 New Year's Day 与 1/18 MLK Day 标注、Letter 横版一键打印）；空白/US/JP/CN/TW 五个预设直达 calendar.html 1 月单月（短参 y/sm/m/r/ws/p/o，CN 预设含 1/31 调休上班提示）；四地区 1 月假日对照表+打印/另存 PDF 步骤（明示无单独 PDF 下载、走浏览器 Save as PDF，不夸大）+FAQ 5 条+zh/ja data-lang-block 摘要。全站导航日历组加 navJan2027 三语（29 模板）、calendar.html 相关工具加内链、PAGE_META 三语、sitemap 优先级 0.9。资源 ?v=20261228a。验证：build-i18n 87 页（29×3）、check-i18n 全过（自审抓 en 残留 50>25：相关链接中日标题+假日原名改英文后通过，未抬阈值）；日期星期经 date 核对（1/1 Fri、1/11 Mon、1/18 Mon、1/31 Sun）。GSC 基线（2026-12-21–25 数据）：全站展示 269/点击 5、2027 calendar japan 展示 10 居首，January 2027 词组尚无展示记录（新页，待索引后按查询词观察展示/点击/排名）。影响文件：january-2027-calendar.html（新）、assets/app.js（DICT）、scripts/build-i18n.mjs（PAGE_META+优先级）、29 根模板（导航+?v=）、calendar.html（内链）、生成目录 zh/ja/en、sitemap.xml、docs 三件+review-2026-12-28.md、AGENTS.md。
- 2026-12-27 v1.9.1 线上验收修复：真实浏览器验收（桌面）通过核心功能（冰箱卡/书包卡8张/卡片语言切日文界面保持中文/en 无中文残留/首页8卡无空洞），抓到面板双列下拉选项截断（冰箱大卡…/彩色（红…/Fridge ca…），缩短选项文案三语（冰箱大卡/书包卡 85×55/跟随界面/彩色/省墨黑白，TEXT_I18N 同步），资源 ?v=20261227b，build 84 页+check-i18n 全过，重新提交部署。未修/未验证：首屏需面板内滚动才见姓名输入与打印钮（字段多、面板内滚为既有范式）、390 窄屏、打印实物裁切、iOS 日期观感、控制台报错（验收环境无通道）。
- 2026-12-27 v1.9 紧急联络卡 emergency-card.html（每日循环，赶 1–4 月入园入学季）：冰箱大卡（一页1张大字、全字段、过敏红框、监护人电话大字、A4 卡高270mm/Letter 254mm 一页不溢）/书包卡（85×55mm 虚线裁切、2列×4行一页8张含4mm间隔174×232mm、A4/Letter 均不溢、只印姓名/出生年月血型/过敏前两行/监护人电话/学校电话关键项）双版式；字段全可选、留空手写线（整页空白=手写版）、maxlength 截断+XSS 转义+长文本自动缩字（ec-dense/ec-denser、书包卡长电话缩字不藏数字）；卡片语言独立于界面（跟随/中文/日本語/English，中文界面填日文卡给幼儿园）；**隐私硬要求**：18 个个人字段（姓名/出生/血型/过敏/健康/监护人/学校/医院/住址/备注/更新日期）全部 `data-no-state`，不进 localStorage/URL 分享链接（手工拼 URL 参数亦被 pt-state 忽略），仅版式/卡片语言/纸张/配色走 pt-state；不接 AI 助手（AI_TOOLS 未加本页）；页面明示不保存、刷新即消失、只填必要信息、妥善保管。彩色红标题条/省墨黑白、更新日期默认今天、清空填写按钮、面板双列紧凑字段。集成：全站导航生活习惯组 checklist 之后（27 模板+新页）+首页 gridLife 第8卡（桌面 large(span2)+1/3/3 正好铺满、末卡改普通卡；平板2列 large行+2+2+2+末卡 span2 横排；移动1列重置；红标题条卡片样张 SVG 图标）+DICT navEmergency 三语+TEXT_I18N 49条（assets/i18n-dict.js）+PAGE_GUIDE 预设卡（新 gt-emergency 缩略图，预设只动版式/卡片语言/配色）+scripts/build-i18n.mjs PAGE_META 三语+keywords/roadmap/print-scenes 同步。资源 ?v=20261227a（全站28模板+404）。验证结果（本地，未部署未提交）：node --check app.js/i18n-dict/抽出的 emergency-card+index 页内脚本全过；build-i18n 重生成 84 页（28模板×3）、check-i18n 全过（en emergency han+kana=13，仅 logo/语言切换/英文正文举例日文卡名，未抬阈值）；假 DOM 实测（空字段手写线、更新日期默认今天、中文界面日文卡面、XSS 转义、过敏截120字+长文本缩字、书包卡8张且不含住址、mm 预算 A4/Letter 均 fit、长过敏提示、省墨+Letter 英文卡254mm）；本地 http 抽查 zh/ja/en emergency-card+首页+根模板+assets 均200；data-no-state 审计 18 个人字段全齐、4 非个人 select 走 pt-state。未验证：真实浏览器视觉（面板双列首屏、首页8卡网格观感、390窄屏）、打印预览/实物裁切尺寸、iOS 日期输入观感——部署后线上验收。影响文件：emergency-card.html（新）、index.html、assets/app.js、assets/i18n-dict.js、assets/style.css、scripts/build-i18n.mjs、27 个根模板（导航+?v=）、404.html（仅 ?v=）、生成目录 zh/ja/en、sitemap.xml、docs 三件、AGENTS.md。
- 2026-12-26 v1.8.4.1 Worker `ai-v5` 重新部署 + 清单 AI 标题自动同步：① 通过 Cloudflare API 重新部署 `lpp-ai-helper`（`141bae6`，`modified_on: 2026-12-26T10:27:13Z`，缓存键 `ai-v5`）。② 线上 `curl` 复测全过：`zh` `checklist`（`"带5岁孩子去北海道滑雪3天"`）分组、条目与备注全部为纯中文（`# 滑雪装备` / `滑雪服|防风防水` 等），二次请求命中缓存（`x-lpp-cache: HIT`, `"cached": true`）；`ja` `checklist`（`"5歳児と沖縄2泊3日旅行"`）全为日文；`zh` `habit-chart`（`"5岁男孩睡前好习惯"`）全为中文。③ 修复 `checklist.html` AI 填入后标题不随主题更新的小瑕疵：在 `assets/app.js` 的 `AI_TOOLS["checklist.html"]` 增加 `titleTarget: "listTitle"`，AI 返回成功时自动将主题（按 `maxlength=30` 截断）写入 `#listTitle` 并触发 `input`/`change`。资源 `?v=20261226f`，`node --check assets/app.js`、`build-i18n.mjs`（81 页）、`check-i18n.mjs` 全过。影响文件：`assets/app.js`、27 个根模板 + `404.html`（仅 `?v=`）、生成目录 `zh/` `ja/` `en/`、`sitemap.xml`、`AGENTS.md`。注：Worker `ai-v5` 已在线生效；静态页 `?v=20261226f` 待下次 Direct Upload `--branch main` 发布。
- 2026-12-26 v1.8.4 review（Muse）：同步远程后 Direct Upload 静态页 121 文件上线（原注待部署），线上实测 www→apex 301 生效、首页搜索正常、AI 助手可生成；抓到 bug：zh checklist AI 生成分组中文但条目全英文（checklist system prompt 示例为英文锚定模型，labels/flashcards 已本地化示例唯 checklist/habit/oshitaku 未严格）。已修 worker.js：checklist 本地化示例+strictly、habit/oshitaku 加 strictly、缓存键 ai-v4→ai-v5。Worker 已由对方重部署（v1.8.4.1，含标题随 AI 主题更新，?v=20261226f）；Muse 补部署静态页后线上复测：zh 生成条目全中文、标题随主题更新，两项结案。
- 2026-12-26 v1.8.4 全面审查 + Cloudflare 免费档能力全开（$0）+ 性能/SEO/体验/AI 助手升级：① **Cloudflare Zone 免费档线上已生效**：`always_use_https=on`、`min_tls_version=1.2`、`early_hints=on`、`0rtt=on`、`speed_brain=on`、`browser_cache_ttl=0`（Respect Existing Headers）、HSTS（180天 `includeSubDomains` + `nosniff`）；Single Redirect 规则集（`www→apex` **301 永久重定向已修复生效**，`/` 按 `Accept-Language` 302 跳转 `/ja/`、`/zh/`、默认 `/en/`）；Cache 规则集（`/assets/*` 1年、`/favicon.svg`+`/manifest.webmanifest` 7天）；Response Header Transform 规则集（`X-Frame-Options: SAMEORIGIN`、`Permissions-Policy`、`nosniff`、`Referrer-Policy`）。② **Workers AI 免费档助手上线（`workers/ai-helper/worker.js`）**：部署 Worker `lpp-ai-helper` 绑定路由 `littlepaperprint.com/api/*`，使用免费模型 `@cf/zai-org/glm-4.7-flash`（`enable_thinking:false`，零数据留存 / Zero Data Retention）+ AI Gateway `lpp-ai-gateway` + `caches.default` 24h 边缘缓存 + KV `lpp-ai-rl` 隐私安全限流（仅存 IP SHA-256 哈希，15次/IP/天、500次/全局/天）；严格 Origin CORS 校验、按语言 few-shot 提示词与输出清洗/去重，支持 7 工具（checklist/labels/flashcards/english-lines/tianzige/habit-chart/oshitaku）。前端以默认折叠的 `<details class="ai-box">` 注入 `.panel`，不挤压首屏编辑区、仅点击生成时发请求。③ **JS 减重 76%**：将 `TEXT_I18N`（288.1 KB）拆出至 `assets/i18n-dict.js`，`assets/app.js` 从 379.2 KB 降至 91.1 KB；根模板保留 `i18n-dict.js` 兼容 `file://`，`build-i18n.mjs` 生成 `/zh/`、`/ja/`、`/en/` 时自动剥离该脚本。④ **Clean-URL 运行时修复 + 匿名 GA4 事件**：新增 `normFile()` 修复 Cloudflare Pages 无 `.html` 路径下 `initPageGuide()` 失效及 `aria-current`/`pt-state` 键值不一致（保留旧键读取兼容）；在 `PT.printSheet`/`preset_apply`/`share_link_copy`/`ink_saver_toggle`/`ai_suggest` 埋入纯匿名聚合事件（绝不含用户文本）。⑤ **体验与缺陷修复**：修复 `labels.html` 英文默认预设 Medium/Small 尺寸下断词（`Docume/nts`）与裁切/重叠（重写基于单词宽度的 `maxTokenUnits`/`wrapLineCount`/`fitWrapFont`，增大副标题垂直间距，`.lb-main` 改为 `word-break:normal;overflow-wrap:break-word`）；首页新增即时跨三语搜索栏 `#toolSearch`（`/` 聚焦、`Esc` 清除，覆盖全部 23 卡片）；调整 `#gridMore` `flashcards.html` 图标字号防压线。⑥ **SEO / 社交 / 规范完善**：生成 `assets/og-card.png`（1200×630 纸与墨风格）、新增 `manifest.webmanifest`、新增三语品牌 `404.html`（不进 `zh/ja/en` 与 `sitemap`；工具链带 `.html` 兼容本地与 Pages）；升级 `build-i18n.mjs` 生成无 `.html` 的 clean canonical/hreflang/sitemap URL，注入 `manifest`/`preload`（配合 103 Early Hints）/`og:image`/`twitter:card`，并自动为全部 81 页生成本地化 JSON-LD（共 150 块，含 69 块 `FAQPage` + `WebSite`/`BreadcrumbList`，修复 5 页非源语言 JSON-LD 串语）；修复 `privacy.html` 残留 `GitHub Pages` 并补齐 GA4/CF Web Analytics/Workers AI 说明，更新 `contact.html`/`about.html` 过时工具清单，修复 `calendar-us-2027.html` 中日段未加 `data-lang-block` 及英文「调休」残留并将 `check-i18n.mjs` 阈值由 `190` 收紧至 `15`。资源 `?v=20261226e`。验证：Cloudflare live `curl -sI` 确认 301/302/Cache/HSTS/Security Headers 生效；`/api/health` 与 `/api/ai-suggest` 实测 `checklist`/`tianzige`/`labels ja`/缓存 HIT/403 Origin 拦截通过；`node --check` 全过、`build-i18n.mjs` 重生成 81 页、`check-i18n.mjs` 全过、81 页 JSON-LD 严格校验通过；本地浏览器（`1280×800` 与 `390×844`）复验搜索、`labels.html` Medium+Small 无断词重叠、`checklist.html` AI 面板展开、`404.html` 及零控制台报错通过。影响文件：`workers/ai-helper/*`（新）、`assets/i18n-dict.js`（新）、`assets/og-card.png`（新）、`manifest.webmanifest`（新）、`404.html`（新）、`assets/app.js`、`assets/style.css`、`index.html`、`labels.html`、`privacy.html`、`contact.html`、`about.html`、`calendar-us-2027.html`、`scripts/build-i18n.mjs`、`scripts/check-i18n.mjs`、27 个根模板（`i18n-dict.js`+`?v=20261226e`）、生成目录 `zh/` `ja/` `en/`、`sitemap.xml`、`AGENTS.md`。注：静态页待用户 Direct Upload `--branch main` 发布上线（CF Zone/Rules/Worker 已在线生效）。
- 2026-12-26 v1.8 清单生成器 checklist.html（每日循环，review-2026-12-25 共识候选 B）：购物/旅行打包/开学・入园物品/每日携带物品四预设（三语各一份、预填约80%、未编辑时界面语言切换自动跟随预设语言、已编辑不覆盖，切换预设前 confirm）、一行一项 textarea（# 分组、| 备注、最多200项、单行截60字、超限三语提示）、单列/双列、大字行高（9/11.5mm 固定行高精确分页、分组标题占整行且不孤行页尾、续页带标题）、按人打1–4份（每份姓名+日期线）、末尾0/4/8/12行空白手写行、空列表一页空白勾选清单、分组彩色/省墨黑白、A4/Letter 自动分页（.sheet-page）；localStorage 记偏好+列表、URL 参数分享均走通用 pt-state（textarea 静态留空、JS 按语言填预设，避免 ja/en 生成页静态中文残留）。全站导航（生活习惯组 labels 之后）+首页 gridLife 第7卡（桌面末卡 span2 横排、平板末卡恢复普通卡，铺满无空洞；checklist 卡片勾选清单样张图标）+DICT navChecklist 三语+TEXT_I18N 34条+PAGE_GUIDE 预设卡（新 gt-check 缩略图）+PAGE_META 三语+keywords/roadmap/print-scenes 同步。资源 ?v=20261226d（全站统一）。验证结果（部署前）：build-i18n 重生成 81 页（27 模板×3）、check-i18n 全过（en checklist han+kana=12，未抬阈值；中途 FAQ「约52项」改54后 TEXT_I18N 键失配被 check-i18n 抓到、已同步修正）；node --check app.js/build-i18n/抽出的 checklist 页内脚本全过；假 DOM 极端输入实测（默认购物25项1页、250项截200+提示、4份 Letter 大字单列分页、空列表空白54行、XSS 转义、分组标题不孤行）；本地 http 抽查 200。浏览器工具无法访问 localhost，视觉验收部署后线上进行：预览/首页7卡网格/en 界面通过，自审抓修 en 残留三处（标题 placeholder、「标准」「省墨（黑白）」选项未进 TEXT_I18N，补5条含 textarea placeholder）与面板首屏编辑区被汇总框挤压（textarea 9→4行、汇总文案缩短、删面板隐私行、打印/恢复按钮并排（注入的省墨/复制链接行整行换行、按钮 nowrap 防竖排）），?v=20261226d 重新部署复验。未验证：390 窄屏、打印预览分页实物。影响文件：checklist.html（新）、index.html、assets/app.js、assets/style.css、scripts/build-i18n.mjs、27 个根模板（导航+?v=）、生成目录 zh/ja/en、sitemap.xml、docs 三件、AGENTS.md。
- 2026-12-25 v1.7 标签生成器 labels.html（每日循环，review-2026-12-24 共识候选 C）：收纳整理/文件档案/厨房调料/搬家纸箱四预设（三语各一份、预填约80%，搬家含房间・编号・内容・易碎・优先开箱字段感，未编辑时界面语言切换自动跟随预设语言、已编辑不覆盖，切换预设前 confirm）、一行一签 textarea（最多200个、单行截60字、| 分隔主副标题、每种1/2/4枚、总枚数上限600，超限三语提示）、大92×58（A4/Letter每页8枚）/中61×38（18枚）/小45×28mm（A4 36/Letter 32枚）虚线裁切 2mm 间隔、淡彩同名同色/省墨全白、长文本自动缩字换行、空列表一页空白签手写、A4/Letter 自动分页（.sheet-page）；普通纸剪贴与市售标签纸双用法说明（先试打对位、不承诺面付け一致）；耗材联盟版式位预留（.supply-note 三语+HTML 注释，无真实联盟链接，等账号拍板）；localStorage 记偏好+列表、URL 参数分享均走通用 pt-state（textarea 静态留空、JS 按语言填预设，避免 ja/en 生成页静态中文残留）。全站导航（生活习惯组 timetable 之后）+首页 gridLife 第6卡（末卡桌面 span3 横排、平板 span2、移动重置，铺满无空洞；labels 卡片矩形标签样张图标）+DICT navLabels 三语+TEXT_I18N 31条+PAGE_GUIDE 预设卡（新 gt-tags 缩略图）+PAGE_META 三语+keywords/roadmap/print-scenes 同步。资源 ?v=20261225a（全站统一，含 v1.6.2 的 20261224b 样式修复）。验证结果（本地，未部署）：build-i18n 重生成 78 页（26 模板×3）、check-i18n 全过（en labels han+kana=6，仅 logo/语言切换，未抬阈值）；node --check app.js/build-i18n/抽出的 labels+index 页内脚本全过；假 DOM 极端输入实测（空列表空白签18枚、200行中号12页、200×4 截600枚34页+提示、250行截200、超长行缩字4.7mm、副标题独行/XSS 转义、六种尺寸×纸张每页枚数与文案一致、ja 搬家预设、dirty 取消切换回滚）；本地 http 抽查 labels 三语页+首页三语 200。未验证：真实浏览器视觉（首页末卡横排观感、390 窄屏、打印预览分页）、市售标签纸实物对位。影响文件：labels.html（新）、index.html、assets/app.js、assets/style.css、scripts/build-i18n.mjs、26 个根模板（导航+?v=）、生成目录 zh/ja/en、sitemap.xml、docs 三件、AGENTS.md。
- 2026-12-24 v1.6.2 多页预览伪分页条横切修复（用户截图报 `flashcards.html` 中 Kk/Ll 断开）：`assets/style.css` 里 `@media screen` 禁用 `.sheet` 伪分页条（297mm 渐变条纹）的 `:has(...)` 选择器原仅含 `.cal-month` / `.sheet-page`，漏掉了 `.fc-page`、`.pp-page`、`.color-page`、`.genkou-page`、`.math-page`，导致闪卡第 2 页 `Kk / Ll` 卡片中间被伪分页条横切且页脚浮到 `Ii / Jj` 顶部。现已将全部 7 类分页子元素统一纳入 `@media screen` 真实纸张分页（`background-image:none`、独立白纸 `10mm` 内边距、`297mm`/Letter/横版高度、纸间 `8mm` 间距、页脚固定 `bottom:3.2mm`），并将紧凑页脚偏移收进 `@media print` 避免覆盖屏幕样式。资源 `?v=20261224b`，`build-i18n.mjs` 重生成 75 页，`check-i18n.mjs` 全过；本地浏览器（`zh/flashcards.html`、`zh/coloring.html` 整套 10 页）复验通过。影响文件：`assets/style.css`、25 个根模板（仅 `?v=`）、生成目录 `zh/` `ja/` `en/`、`sitemap.xml`、`AGENTS.md`。
- 2026-12-24 v1.6.1：线上真实浏览器验收抓到 ja 全站跳过链接仍为中文「跳到主要内容」（TEXT_I18N ja 值未译），改为「メインコンテンツへスキップ」，重生成 75 页、check-i18n 全过、重新部署。www 仍未 301（待用户控制台规则或扩 token 权限，canonical 兜底）；窄屏 390 观感本次浏览器工具无法模拟，未验证。
- 2026-12-24 v1.6 课程表/時間割生成器 timetable.html（每日循环，review-2026-12-23 共识候选 A）：三语预设（日本小学月〜金6限/中国小学上午4节+午休+下午3节/English elementary Mon–Fri 6 periods，预填约80%）、预览单元格 contenteditable 直接改（空位手写、长名自动缩字换行）、同科目自动淡彩同色/省墨全白、携带物品提醒行（持ち物/Bring）、周一至周五/周六、节数4–8、午休行第4节后可开关、标题/姓名班级、A4/Letter 横竖 mm 排版一页打印、localStorage 记控件（通用 pt-state）+格子（pt-timetable-v1，try/catch）；表头语言随预设（日文课表在中文界面仍日文表头），未编辑时界面语言切换自动跟随预设。全站导航（生活习惯组 name-labels 之后）+首页 gridLife 第5卡（移除旧4卡 last-child span2 规则，桌面3列 large+4、平板2列 large行+2+2 正好铺满）+DICT navTimetable+TEXT_I18N 38条+PAGE_GUIDE 预设卡（含 gt-tt 缩略图）+PAGE_META 三语+keywords/roadmap/print-scenes 同步。资源 ?v=20261224a，build-i18n 重生成 75 页，check-i18n 全过（未抬 en 阈值）。影响文件：timetable.html（新）、index.html、assets/app.js、assets/style.css、scripts/build-i18n.mjs、25 个根模板（导航+?v=）、生成目录 zh/ja/en、sitemap.xml、docs 三件。
- 2026-12-23 v1.5.3：用户截图问标题里「色/处/见」字体是否专门设计——实为 --serif 字体栈把日文明朝（Hiragino Mincho）排在中文宋体前，iPhone 上中文标题被日文字形渲染。改为按 html[lang] 分语言字体栈（zh 宋体优先、ja 明朝优先、en Georgia 优先，sans 同理）。?v=20261223d，重生成部署。
- 2026-12-23 v1.5.2：用户截图指出英文版 japanese 页有整段日文（書き順の段階表示 section+控件选项+FAQ 一条未进词库，check-i18n 的 japanese.html 阈值 420 太宽没拦住）。补 TEXT_I18N 15 条三语，en/japanese 假名残留 199→1（练习字あ）；check-i18n japanese 阈值收紧 420→20。资源 ?v=20261223c，重生成 72 页，校验全过，部署验证。教训：阈值按实测+小余量定，不许留大口子。
- 2026-12-23 v1.5.1 UI/UX 审查与打磨（frontend-design + ui-ux-pro-max）：① 修复 `#gridLife` 桌面/平板空洞（末张 `name-labels` 改 `span 2` 横排，与 `oshitaku` 凑满 3 列；平板 2 列同样 `span 2` 横排）与 `#gridPacks` 空洞（桌面移除首卡 `.large`，三张等宽 1 行铺满；平板末卡 `span 2` 横排）；② 缩略图去 emoji 与裁切修复：`name-labels.html` 改为 6 枚圆角粉彩姓名贴 SVG 样张，`calendar.html` 改为红字宋体「暦」+ 假日圆点日历格，`#gridMore` 图标统一 76px 拉伸等高、修右边框、`coloring` 猫线稿缩放至 `56px`、`flashcards` 改为 `Aa / あ・田` 竖排不截断；③ Hero 眉标去重与三语纯净化：移除与品牌名/EN H1 重复的眉标，改为三语单语利益点（`#heroEyebrow`）与四项单语卖点（`#heroAxis`），同步清理 `en` 日历卡片文案里的「调休」残留；④ EN 双 CTA 单行并排（收紧 `.hero-cta` 间距与 `.btn.hero-btn` 内边距/字距，`white-space:nowrap`）；⑤ 移动端顶栏触控高度达标：`<=640px` 下 `.logo`、`.lang-toggle` 按钮、汉堡菜单均提至 `>=44px`，`<=380px` 微调字号防截断，`<=1024px` 语言切换提至 `40px`；⑥ 顺手修复桌面分栏 `.panel` 在 800px 视口高下底部隐私声明截断问题（`max-height:max(660px,calc(100dvh - 180px))`、`.controls min-height:160px`），并为 `name-labels.html` 预设卡补专属贴纸缩略图 `.gt-labels`。资源 `?v=20261223b`，`build-i18n.mjs` 重生成 72 页，`check-i18n.mjs` 全过；本地浏览器（桌面 1280×800 与移动 390×844）实测通过。影响文件：`index.html`、`assets/style.css`、`assets/app.js`、24 个根模板（仅 `?v=`）、生成目录 `zh/` `ja/` `en/`、`sitemap.xml`、`AGENTS.md`。
- 2026-12-23 v1.5 收尾+SEO 修复（每日循环）：www→主域名 301 尝试（`_redirects` 域名规则已加，但 2026-12-23 线上实测 www 仍 200 直开、未跳转——Pages 自定义域名下该规则不生效；Cloudflare token 仅 zone:read，rulesets/pagerules API 均 403。待用户在 Cloudflare 控制台加 Single Redirect 规则 www→apex，或给 token 加 Zone Rulesets Edit 后由 Muse 配置。canonical 已全指向 apex，重复索引风险已缓解）；修复 en/ja 首页静态中文残留（hero 标题/正文/双 CTA/关于段此前只靠页内 JS 换字、静态抓取为中文，补 TEXT_I18N 9 条，含 calendar 美国段与 calendar-china 跨地区段的现文案键——旧键与现文案不一致导致未替换）；新增 `scripts/check-i18n.mjs` 校验脚本（en 残留阈值 allowlist、ja/zh 正文量、canonical/hreflang、死链，build 后必跑）；新增 `docs/print-scenes.md` 打印场景矩阵盘点（已覆盖/未覆盖候选 A–F）。资源 `?v=20261223a`，build-i18n 重生成 72 页+sitemap（lastmod 2026-12-23），check-i18n 全过。影响文件：`_redirects`、`assets/app.js`、24 个根模板（仅 ?v=）、`scripts/check-i18n.mjs`、`docs/print-scenes.md`、`docs/roadmap.md`、生成目录 zh/ja/en、sitemap.xml。
- 2026-12-23：Pages 项目 production_branch=main 与仓库默认分支 master 不一致——**不是故障，不要改**。项目是 Direct Upload、未绑 Git（API 查证 source 为空），push 到 master 本来就不会触发任何部署（不存在 Preview/Production 之分）；production_branch 只是 Direct Upload 的分支标签，部署命令统一 `--branch main` 与之对齐即为生产部署。若将来改绑 Git 或改 production_branch，必须同步改所有部署命令与本记录。
- 2026-12-23：GA4 接入（属性 Little Paper Print，测量 ID `G-3VCE1RDM45`，全站 96 页 gtag，隐私页同步更新，实时报告已收数）；与 TestNihongo 双向互链（japanese 页正文链定级测试、全站页脚 Sister site，三语词库 `sisterSite`/`jlptTest`，重新生成 72 页后部署验证）。
- 2026-12-23：域名 littlepaperprint.com 上线 Cloudflare Pages（项目 littlepaperprint，Direct Upload 105 文件，绑主域名+www，SSL Active）；Search Console 域名属性验证成功、sitemap 已提交（初次抓取失败疑 DNS 传播，待复查）。GitHub Pages 方案废弃。
- 2026-12-23 用户方向修正：**不做入园聚合中心**，本站是打印站，横向铺「需要打印的场景」（日历/练习纸/姓名贴/作息表/清单/标签/证书/计划表等），每个场景一个可搜可打的工具页；kindergarten 页保留不升级为中心。
- 2026-12-22：仓库改名 printable-tools→littlepaperprint；三语 URL 隔离 /zh/ /ja/ /en/ 上线（根模板+build-i18n.mjs 生成，严禁手改生成文件）；v1.4 oshitaku 年龄预设+纯图模式；v1.3 姓名贴页；v1.2 美国 2027 日历页。

## 产品定位

多国多语言可定制打印工具站。核心差异化是**三轴独立**：

1. **界面语言**（中文 / 日本語 / English，可扩）
2. **节假日地区**（JP / CN / TW / US，可扩）
3. **练习纸类型**（田字格 / 四线三格 / ひらがな / 塗り絵 / 闪卡，可扩）

目标用户是海外/多语言家庭（海外华人、在日外国人、国际学校家庭）：他们需要「本地假日 + 母语练习纸」的组合，现有竞品全是单语言绑定本国内容，没人服务这个组合。竞品与关键词调研见 `docs/keywords.md` 和仓库外调研报告（2026-12-15）。

变现假设：免费 + AdSense 流量生意。竞品全部免费不限量无水印，**不要加付费墙/水印/注册墙**，那是自杀。信任标配不可缺：浏览器本地生成（隐私）、矢量清晰、mm 精确、100% 打印说明。

2026-12-15 三方 review 共识（见 `docs/review-2026-12-15.md`）：三轴独立是架构优势不是 SEO 优势——**页面文案围绕具体需求**（田字格打印、姓名描红、2027 日历带假日），不要围绕「多语言平台」叙事。核心三工具（田字格/四线三格/日语假名）+ 姓名描红重点投入；塗り絵冻结、闪卡降级维护，不要持续增加工具数量。每个工具页底部有相关工具内链区（核心五工具互链），页脚统一带 About/Contact/Privacy，新页面必须沿用。

## 架构

- 纯静态站，**无构建步骤**。plain HTML/CSS/JS，相对路径，必须同时能在 `file://` 和 GitHub Pages 子路径（`/printable-tools/`）下工作。
- **不许引入外部 CDN 依赖**（离线可用、无授权意外、加载快）。字体用系统字体栈。
- **多语言 URL 隔离（`/zh/`、`/ja/`、`/en/`）**：根目录 `*.html` 为单源模板，`assets/app.js` 的 `DICT`/`TEXT_I18N` 为词库；改模板或词库后运行 `node scripts/build-i18n.mjs` 重新生成 `zh/`、`ja/`、`en/`（84 页）、`sitemap.xml` 和 `robots.txt`。**严禁手改 `zh/`、`ja/`、`en/` 内的生成文件**。
- 部署：代码托管于 GitHub（`it-chen/littlepaperprint`，默认分支 `master`），线上服务托管于 **Cloudflare Pages** 项目 `littlepaperprint`（Direct Upload，**未绑 Git，push 不会自动部署**；部署须手动 Direct Upload 全量快照，自定义域名 `https://littlepaperprint.com/` + www）。根目录 `_headers` / `_redirects` 为 Cloudflare Pages 配置。上线前本地验证（见下）。

```
index.html            首页（语言切换 + 工具卡片）
calendar.html         节假日日历生成器
tianzige.html         田字格/米字格/回宫格/方格
pinyin-tianzige.html  拼音田字格（一年级生字预设/看拼音写词语，v0.6）
calendar-taiwan-2027.html 2027台湾行事曆連假・請假攻略内容页（v0.6）
calendar-japan-2027.html 2027日本祝日・連休・有給攻略内容页（v0.7）
calendar-china-2027.html 2027中国放假调休・拼假攻略内容页（v0.9）
english-lines.html    英文四线三格
japanese.html         ひらがな・カタカナ练习
name-tracing.html     姓名描红（英四线/中田字格/日十字格，v0.2）
genkouyoushi.html    原稿用紙（400/200字詰め、縦横、流し込み）
math.html            幼儿数学（10/20以内加减法+答案页、数字描红）
habit-chart.html     习惯打卡表（一周/一月、星星奖励）
oshitaku.html        お支度ボード（朝/夜手順カード+1週間チェック、v0.8；v1.4 年齢プリセット 2-3歳絵だけ/4-6歳絵+ことば/小学生時刻つき）
name-labels.html     お名前シール・姓名贴（4尺寸/单名整张/班级名单、v1.3）
timetable.html       课程表/時間割（日6限/中7节/英6 periods三预设、单元格直接编辑、携带物品行、v1.6）
labels.html          收纳标签（收纳/文件/厨房/搬家纸箱四预设、一行一签、3尺寸虚线裁切、v1.7）
checklist.html       清单生成器（购物/旅行打包/开学物品/每日携带四预设、分组勾选、按人分份、v1.8）
emergency-card.html  紧急联络卡（冰箱大卡/书包卡85×55双版式、卡片语言独立、个人字段不保存、v1.9）
kindergarten.html    入园入学准备包（6页组合包）
weekly.html          Weekly Print Club 每周主题包
passport.html        多语言护照免费样本（3页）
coloring.html         幼儿塗り絵（原创 SVG 线稿，冻结开发只观察数据）
flashcards.html       识字闪卡（降级维护）
about.html / contact.html / privacy.html  AdSense 就绪三页（三语正文）
assets/style.css      共享样式 + 打印样式（@media print 只印 .sheet）
assets/app.js         i18n 字典、语言切换、PT.printSheet、PT.cell 练习格
assets/holidays.js    节假日规则与逐年数据（见下）
docs/keywords.md      关键词地图（工具 × 语言）
docs/roadmap.md       工具 backlog 与优先级
sitemap.xml / robots.txt
```

约定：

- 每个工具页结构：`<head>` 标题/meta 含目标关键词 → header（四组下拉导航 + 三语切换，移动端汉堡抽屉+手风琴，复制现有页的）→ `.panel.no-print` 控制区 → `.sheet-wrap > .sheet` 预览/打印区 → `.doc.no-print` 说明正文 + FAQ → footer → `assets/app.js` + 页内脚本。
- 桌面双列：calendar 用 `main.tool.cal-layout`、habit-chart/name-tracing 用 `main.tool.tool-split`（左控制 320px 面板限高内滚、打印钮 `.panel-cta` 粘底，右预览）；新工具页优先沿用 tool-split。面板不要 `position:sticky` 浮到全宽 doc 上（2026-12-18 实测遮挡）。
- 控制区统一规范：双列面板 `.controls` 必须 `flex-wrap:nowrap`（纵向 wrap 会生成溢出第二列，2026-12-20 实测截断）；单行控件 `--control-h:42px` 等高、label 上置、range 标签用 `.flabel` 包裹（允许换行，禁止 nowrap 溢出撞字）、select 窄屏省略号 + title 全文（app.js 自动同步）。
- 打印：只有 `.sheet` 区域进纸。控制区、说明、导航一律加 `no-print`。纸张/方向用 `PT.printSheet(paper, orientation)` 设置 `@page`。
- 尺寸一律用 mm 单位写进 inline style，保证打印物理尺寸准确。
- 用户输入只在浏览器内处理，页面上要明示（`data-i18n="privacy"`）。不许加任何把用户输入发到服务器的功能。
- i18n：共享 UI 文案走 `assets/app.js` 的 DICT + `data-i18n` 属性；页面专属文案在页内脚本里按语言切换，或以主要受众语言写静态正文（SEO 需要可抓取文本，不要把正文全藏进 JS 字典）。语言偏好存 localStorage `pt-lang`，注意 `file://` 下可能抛错，已做 try/catch，新代码沿用。

## 如何加一个工具

1. 复制一个现有工具页改名，改 title/meta（带目标关键词，见 `docs/keywords.md`）。
2. 控制区 + `.sheet` 渲染逻辑写在页内脚本；共享能力（练习格 `PT.cell`、转义 `PT.esc`、打印 `PT.printSheet`）不要重复实现。
3. 首页 `index.html` 的 TOOLS 数组加卡片（三语文案）；所有页面的导航加链接；`assets/app.js` DICT 三语加导航词条。
4. 页内必须有说明正文 + 3–5 条 FAQ（SEO/AdSense 规则，见下）。
5. `sitemap.xml` 加 URL；`docs/keywords.md` 加该工具的关键词行；`docs/roadmap.md` 把它从 backlog 移到已上线。
6. 本地验证（见下）后才 push。

## 如何加一个国家/地区（节假日）

在 `assets/holidays.js` 里实现 `xxHolidays(year)` 返回 `{ "YYYY-MM-DD": {name, type} }`，注册进 `Holidays.get` 和 `regions`，`calendar.html` 的地区下拉加选项。

- 能用法规规则算的（固定日期、第 n 个星期几）就用规则，任意年份可用，参考 JP/US 实现。
- 逐年行政决定的（调休、補班、彈性放假）**只能逐年录入官方公布数据**，参考 CN/TW 实现；`hasCurated()` 必须如实返回，未录入年份 UI 要警告，绝不猜测标注。
- type 取值：`holiday` / `off`（CN 休）/ `work`（CN 班）/ `makeup`（TW 補假）/ `observed`（US）。新语义先想清楚徽章怎么显示再加。

## 节假日数据维护（重要）

数据错一次，用户就不回来了。规则：

- **只认官方来源**：日本内閣府「国民の祝日」、中国国务院办公厅节假日安排通知（gov.cn）、台湾行政院人事行政總處「政府行政機關辦公日曆表」、美国 5 U.S.C. §6103 / OPM。新闻站、聚合站只能作线索，录入前与官方原文核对。
- **每年 11 月**做年度更新：中国次年调休通常 10–11 月公布；台湾次年辦公日曆表通常年中公布；日本春分/秋分在前一年 2 月官报正式公布（规则里的天文近似值要与官报核对，差一天就改成硬编码覆盖）。
- 录入时在 `holidays.js` 注释里写明来源文号和公布日期（现有 CN/TW 已示范）。
- 开源数据（holiday-cn、taiwan-holidays 等）可作交叉核对，但不能替代官方核对；引用其数据时注意其许可证。

## 授权规则（重要）

- **KanjiVG**（日语書き順数据）：CC BY-SA 3.0。用了必须署名（© Ulrich Apel）且衍生数据同方式共享。接入書き順功能时，页面上要放署名，数据文件保留许可证说明。
- **Make Me a Hanzi**（汉字笔顺）：开源项目，接入前查其当前许可证（数据含 Arphic 字体衍生部分，条款需逐项确认），确认前不要上线笔顺分解功能。
- **字体**：只用系统字体或 SIL OFL 等明确可商用嵌入的字体（如 Klee One、Zen Maru Gothic、BIZ UD 系）。描红/点线字体尤其要查授权，不许拿来路不明的字体文件进仓库。
- **线稿/图片**：塗り絵线稿必须是原创（本站 SVG 均为手写原创）或明确可商用的素材；不许描摹现有卡通形象（版权角色一律不碰）。
- Emoji 可用系统 emoji 字符，不打包第三方 emoji 图片集。

## SEO 规则

- 每个工具页必须有**可抓取的说明正文 + FAQ**（竞品普遍有长篇教程；纯工具壳在 Google 和 AdSense 眼里是低价值内容，这是 TestNihongo 审核被拒的教训）。
- title/meta description 带目标关键词（查 `docs/keywords.md`），三语关键词自然混排，不堆砌。
- 日历做**年份页**：每年 11 月前确保次年日历内容就绪（标题/文案含年份），这是季节流量最大入口。后续可拆 `/calendar-2028.html` 等静态年份落地页。
- 长尾预生成页（常见姓名描红页、连假说明页）是已验证打法，见 roadmap。
- 新页面上线后同步 sitemap.xml；域名变更时全局替换 sitemap/robots 里的占位域名 `https://it-chen.github.io/littlepaperprint/`。

## 打印质量规则

- 格子/行高用 mm 精确设定，打印 100% 时尺子量得准；页面上必须提示「实际大小/100%，不要适合页面」。
- 线条用矢量（CSS border / SVG），不许用位图凑数。描红字用浅色文字而非图片。
- 每月/每张图分页用 `page-break-after: always`，最后一页 `auto`，避免打出空白页。
- 改打印相关代码后，至少用浏览器打印预览检查一遍（或导出 PDF 量尺寸）。

## 本地验证

```bash
cd printable-site
node --check assets/app.js && node --check assets/holidays.js   # JS 语法
python3 -m http.server 8000   # 然后逐页打开检查渲染与控制台报错
```

页内脚本改动后，把脚本抽出来 `node --check` 或直接在浏览器控制台确认无报错。节假日规则改动后，抽查已知年份：如 2027 日本振替休日（3/22？以官报为准核对）、2027 中国春节连休与调休上班日、2027 台湾補假日。

## 路线图

见 `docs/roadmap.md`。大方向已定（用户授权不用逐项等决策）：先把 MVP 工具做扎实吃 SEO，按 Search Console 真实查询词决定扩哪个国家/工具，不拍脑袋扩功能。

## 设计验收与缓存（2026-12-18 教训）

- 每版上线后必须用真实浏览器打开线上页验收视觉与交互（导航、hero、网格空洞），不能只靠本地代码检查；ChatGPT/Gemini review 看不到页面，不替代设计验收。
- 改 assets/style.css 或 assets/*.js 后，必须同步 bump 全部 HTML 里资源 URL 的 `?v=` 版本号，否则浏览器吃旧缓存、用户与验收看到的都是未修版。

## 主动协作规则（2026-12-20 用户修正）
每版交付报告末尾附【可选优化建议】2-3 条，并标注哪些已与 ChatGPT/Gemini 讨论/将主动执行。**不等用户确认**：讨论过且有价值的直接做（主人翁精神）；仅花钱、买域名、删除内容、账号安全停等拍板。
四条产品标准：工作台布局全站（左参数右真实比例预览、移动上下堆叠预览前置）；打印优先（@media print 隐 UI、A4/Letter、10-15mm 边距、防截断）；默认细节（URL 参数同步、localStorage 记偏好、彩色/省墨切换、边界优雅降级、纸面页脚极淡小字）；严格 reviewer 自审。
