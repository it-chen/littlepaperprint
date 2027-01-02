# 工具 Roadmap / Backlog

大方向已定：多国多语言、三轴独立、免费吃 SEO 流量。优先级按「需求强度 × 实现成本 × 与现有引擎复用度」排。P0=下一批，P1=随后，P2=有流量数据后再定。

**2026-12-15 三方 review 后调整**（见 `docs/review-2026-12-15.md`）：不持续增加工具数量，经营几个能稳定获得搜索流量的具体需求入口。核心三工具（田字格 / 四线三格 / 日语假名）+ 姓名描红重点投入；日历保留季节性投入（2027 窗口）；塗り絵**冻结开发**（页面保留观察数据，不删）；闪卡**降级维护**。SEO 页面围绕具体需求而非产品架构，高意图落地页先做 8–12 个高质量页，防 scaled content 风险。

## 已上线（MVP，2026-12-15）

- 节假日日历（JP/CN/TW/US，自定义日期，月历/12 个月）
- 田字格/米字格/回宫格/方格练字纸
- 英文四线三格
- ひらがな・カタカナ练习（横/竖）
- 幼儿塗り絵（10 张原创线稿）——v0.2 起冻结开发，只观察数据
- 识字闪卡（ABC/数字/拼音/あいうえお/自定义）——降级维护
- 姓名描红（英/中/日三语，v0.2，2026-12-15）
- About / Contact / Privacy 三页（AdSense 就绪，v0.2）

## 已建成待集成（2026-12-15，用户要求主动加工具）

- 原稿用紙ジェネレーター `genkouyoushi.html`（400/200字詰め、縦/横、文章流し込み+簡易禁則ぶら下げ、なぞり書き）——页面已建，待 parent 集成导航/首页卡片/sitemap/app.js 词条后上线
- 幼儿数学练习纸 `math.html`（10/20以内加减法横式竖式+答案页、数字描红）——同上待集成
- 习惯打卡表 `habit-chart.html`（一周/一月、星星/勾选/贴纸格、三语预设、奖励目标）——同上待集成

## P0 下一批

| 工具 | 理由 |
|---|---|
| 拼音田字格（自动注音+看拼音写汉字） | 中文圈已验证的大需求词；需拼音词库与多音字处理，注音数据授权先确认 |
| 日语書き順段階表示（KanjiVG） | 日本竞品标配、本站已在页面上承诺；KanjiVG CC BY-SA 署名接入 |
| 课程表生成器 | 开学季刚需，中日英三语版式，复用表格渲染 |
| 高意图 SEO 落地页 8–12 个 | 围绕具体需求词（如空白四线三格、2027 日本祝日日历中文版）；控制数量质量，防 doorway 风险 |

## P1 随后

| 工具 | 理由 |
|---|---|
| 运笔练习（线条描摹：直線・波線・ぐるぐる） | 学龄前控笔训练，与塗り絵同人群导流 |
| 迷宫生成器 | 幼儿益智打印常青品类，算法生成难度可调 |
| 数字连线（dot-to-dot） | 同上，生成简单 |
| 找不同 / 影子配对 | 观察力训练，与用户既有幼儿游戏素材可复用思路 |
| 时钟练习（读时间/画指针） | 小学数学必备练习纸，中日英通用 |
| 九九乘法表（打印+填空练习） | 中日共同需求（九九の表），常青 |
| 钱币认识（人民币/日元/美元硬币纸币） | 跨国组合优势：按居住国选货币 |
| 剪刀练习（剪纸线条） | 幼儿园手工刚需，与运笔同批 |
| 点阵画 / 像素涂色（按数字涂色） | 塗り絵的进阶版，生成算法简单 |
| 姓名贴生成器（入园入学用品） | 日本入园季强需求；只做纸质打印版，不碰实体 → v1.3 已上线 name-labels.html（2026-12-21） |
| 注音卡 / 注音田字格（台湾） | 台湾市场空白，复用闪卡与田字格引擎 |

## P2 有数据后再定

| 工具 | 理由 |
|---|---|
| 农历/节气日历、六曜カレンダー | 中日用户明确需求；农历算法与数据需验证准确性 |
| 学年日历专题页（JP 4月/US 9月/CN 学期） | 日历长尾页，靠 SEO 数据决定 |
| 教师批量名单（全班姓名一键生成） | 付费/留存功能候选；竞品已有免费版，先看流量 |
| 地图填色（日本都道府県/中国省份/美国州） | 地理学习打印物；地图数据授权需确认 |
| 折纸图 / 纸模展开图 | 亲子手工品类，与塗り絵导流 |
| 汉字笔顺分解（Make Me a Hanzi） | 授权确认后才可做，见 AGENTS.md |
| 双面闪卡镜像对齐 | 闪卡体验升级，非刚需 |
| 更多节假日地区（HK/SG/KR/UK/CA/AU） | 纯数据工作，按 Search Console 地区流量决定顺序 |
| 更多界面语言（繁中独立界面/韩语） | 同上，看流量 |
| 常见姓名预生成长尾页（SEO） | printthesheet 已验证打法；需先有姓名描红工具 |

## 运营事项（非工具）

- GA4 + Search Console 接入（用户账号），4–6 周后用真实查询词修订 `docs/keywords.md`。
- 每年 11 月：更新 CN/TW 次年假日数据 + 日历年份页文案（见 AGENTS.md 数据维护）。
- AdSense 申请时机：About/Contact/Privacy 已于 v0.2 补齐；待内容页与流量达标后再申请，避免重蹈低价值内容审核。
- 数据事件：接入 GA4 后埋 pdf_download_success（打印点击）事件，与 Search Console 查询词一起复盘（review 建议）。

## 产品形态页（2026-12-15 idea 碰撞第二轮押注，已建成待集成）

- 入园入学准备包 `kindergarten.html`（6 页组合包：三版本清单含日本上履き・給食袋/自我介绍卡/名字描红/数字1–10/三语情绪卡/老师卡）——免费样本，待 parent 集成导航/首页/sitemap/app.js 词条
- Weekly Print Club `weekly.html`（首期 Animals 三语同主题 5 页，THEME 对象换期）——后续主题与整季合集包为验证后事项
- 多语言护照 `passport.html`（免费样本 3 页：封面/我的语言/学习印章）——完整版 12 页为验证后事项
- 变现（2026-12-29 宪章）：Google AdSense 唯一变现门，Etsy/Gumroad 数字包全停；先过 AdSense 审核（见 docs/adsense-readiness.md），再以流量与广告收入为唯一漏斗优化；不做订阅、不自建支付

## v0.6 SEO 反向优化（2026-12-15）

- 全站 title/meta/H1 按 docs/seo-keyword-reverse.md 反向改版（reward chart/お支度ボード/名字描红/全46字/年長〜小学1年生/打印模板免费下载等真实查询措辞；未实现功能不写进标题）。
- 新页 pinyin-tianzige.html（拼音田字格：96字预设+自定义+看拼音写词语）、calendar-taiwan-2027.html（連假一覽+請假攻略内容页）。
- 下一步缺口（按调研排序）：お支度ボード日文落地强化、KanjiVG 書き順、一年级看拼音写词语现成页、math 扩100以内、注音描寫。

## v0.7 日本2027祝日・連休页（2026-12-16）

- 新页 calendar-japan-2027.html：2027祝日一覧（16+振替1）+3連休6回/GW5連休+有給攻略（4/30有給1日で7連休、9/21-22有給2日で6連休），数据核对内閣府・国立天文台暦要項；calendar.html 内链+sitemap 同步。
- 理由：日历 12-1 月季节峰值（Trends printable calendar 平均54、日本カレンダー印刷年末回升），台湾页已做、日本版缺位；答案型内容页导流生成器。
- 下一步候选：お支度ボード日文落地强化、name tracing 蓝红蓝线+班级名单、KanjiVG 書き順、math 扩100以内、注音描寫、中国2027调休内容页。

## v0.8 お支度ボード日文专用页（2026-12-17）

- 新页 oshitaku.html：朝の支度/夜の支度 絵つき手順カード（番号+絵文字+チェック丸、名前入り、手順自由編集）+1週間チェック表模式，复用 habit 引擎思路；全站导航+首页卡片+sitemap+app.js navOshitaku 三语词条同步。
- 理由：12-16 三方 review 共识第 1 位；1–3月入園・入学季窗口；habit-chart 混排页承接不了日文お支度意图，专用页吃「お支度ボード 無料 テンプレート」。
- 下一步候选（12-17 review 排序，见 docs/review-2026-12-17.md）：v0.9 中国2027调休・拼假内容页 ＞ v1.0 name tracing 蓝红蓝+班级批量（Teacher Kit 形态一并评估）＞ oshitaku 补强（纯图模式/年龄场景预设/URL 分享）＞ 台湾注音 / US long weekends；KanjiVG 与数学扩100以内正式冻结。

## v0.9 中国2027放假调休・拼假页（2026-12-18）

- 新页 calendar-china-2027.html：7个法定假日放假调休一览（春节9天、国庆7天、劳动节5天、端午/中秋各1天不调休）+5个调休上班日+拼假攻略（春节请4休13、国庆请1休8、劳动请1休6）+FAQ 结构化数据，数据依国办发明电〔2026〕10号、全年休息117天；calendar.html 内链+首页卡片+sitemap 同步。
- 理由：12-17 三方 review 共识第 1 位；日历 12-1 月季节峰值，台湾/日本年份页已做、中国版缺位；模板现成、数据已录入，成本最低。
- 下一步候选（12-17 review 排序）：v1.0 name tracing 蓝红蓝+班级批量（Teacher Kit 形态一并评估）＞ oshitaku 补强（纯图模式/年龄场景预设/URL 分享）＞ 台湾注音 / US long weekends；KanjiVG 与数学扩100以内冻结。

## v1.0 姓名描红班级批量 Teacher Kit（2026-12-19 每日循环补跑）
- name-tracing.html 内置班级批量：勾选后粘贴全班名单（一行一个、最多 40 人、每名截 24 字），每人一页 `.sheet-page` 分页打印，英/中/日三模式、蓝红蓝、字体选择全兼容；名单本地处理不上传；超限/空名单三语提示。
- 理由：12-17 共识 v1.0；name tracing 是三市场已验证强需求，老师批量是竞品付费/留存点且本站免费差异化，复用现有引擎成本低；4 月入学季前就位。
- 同轮小修：mode-toggle 按钮 nowrap+字色加深（全站 toggle 同步）、字体/字重下拉等宽网格、模式钮译名缩短（Chinese/中国語）。
- 下一步候选：oshitaku 补强（纯图模式/年龄预设/URL 分享）＞ 台湾注音 / US long weekends；app.js 按语言拆分；i18n 校验脚本进流程。KanjiVG 与数学扩100以内冻结不变。

## v1.2 2027美国联邦假日・长周末页（2026-12-20 每日循环）
- 新页 calendar-us-2027.html：11 联邦假日+observed（6/18 Juneteenth、7/5 Independence、12/24 Christmas、12/31 New Year 2028）、9 个三天长周末表（可打印）、PTO 攻略（圣诞请4休10、Veterans/Thanksgiving 请1休4、Memorial/Labor 请4休9）、FAQ+结构化数据；数据依 5 U.S.C. §6103 与 OPM 日程、与 holidays.js 规则逐日核对一致。全站导航+首页卡片+季节主推+calendar 内链+sitemap 同步，资源 ?v=20261220a。
- 理由：日历 12-1 月峰值内补齐四地区最后一块；英文市场最大、生成器已支持 US、模板现成成本最低；oshitaku 年龄预设/纯图模式按规则先与 ChatGPT/Gemini 讨论再推进（本轮 review 提问）。
- 下一步候选：oshitaku 补强（讨论后）＞ 台湾注音；app.js 按语言拆分；i18n 校验脚本。KanjiVG/数学100/涂色/闪卡冻结不变。

## v1.3 お名前シール・姓名贴（2026-12-21 每日循环）
- 新页 name-labels.html：4 尺寸（大70×25 水筒・文具箱/中50×18 ノート・お道具箱/小35×12 えんぴつ・クレヨン/極小25×9mm）、单名整张铺满（A4 每页 20/39/95/168 枚、Letter 18/36/90/161 枚，2mm 间隔、虚线裁切、mm 精确）、班级名单模式（最多 40 人、每人 2/4/6/10 枚、多页分页）、班级/组别小字、图标 emoji、圆角/直角、淡彩底色（省墨兼容）、长名自动缩字号、空名示例占位；普通纸剪贴与市售标签纸双用法说明（标签纸先试打对位，不承诺面付け一致）。全站导航（生活习惯组 oshitaku 之后）+首页卡片（gridLife）+sitemap+DICT navNameLabels 三语+PAGE_GUIDE 预设卡同步，资源 ?v=20261221a。
- 理由：2026-12-20 三方 review 共识第 1 位（ChatGPT 第1、Gemini 第2）；1–4 月入园入学季窗口；与 kindergarten/oshitaku/name-tracing 同场景集群互链，承接「お名前シール 無料 テンプレート」。
- 下一步候选：oshitaku 补强（纯图模式/年龄预设，已讨论）＞ 入园入学聚合包 F（D/A 就位后）＞ 台湾注音 / 课程表；i18n 校验脚本自动化。KanjiVG/数学100/涂色/闪卡冻结不变。

## v1.4 oshitaku 年齢プリセット・純図分龄（2026-12-22 每日循环）
- oshitaku.html 新增年龄预设（2〜3歳絵だけ6ステップ／4〜6歳絵＋ことば／小学生時刻つき）+ 显示模式独立切换（絵だけ／絵＋ことば／ことば＋時刻，行头「7:00」自动解析为时刻徽章）；朝/夜/1週間三模式全覆盖，纯图模式大图标56px+大チェック圈，相关工具补 name-labels 内链；title/meta/H1/lede/说明/FAQ 三语同步，TEXT_I18N 新增 11 条，资源 ?v=20261222a。
- 理由：2026-12-21 三方 review 共识下一版 A（ChatGPT 第1、Gemini 第2）；1–4月入園・入学季，2–3岁纯图是竞品静态模板弱、生成器可差异化的点，且同一手順随成长切换显示提升复用/回访。
- 下一步候选：升级 kindergarten 为入园聚合中心（场景串联+进度表，不另开页）＞ F 多语言紧急联络卡（聚合包内候选）＞ 课程表（4月中/8–9月峰前）；i18n 校验脚本自动化。KanjiVG/数学100/涂色/闪卡冻结不变。域名三选一仍待用户拍板，SC/GA 仍等用户账号。

## v1.5 www 301 + i18n 残留修复 + 校验自动化（2026-12-23 每日循环）
- www→主域名 301（_redirects 域名规则）；en/ja 首页 hero/CTA/关于段静态中文残留修复（补 TEXT_I18N 9 条，含 calendar/calendar-china 现文案键）；新增 scripts/check-i18n.mjs（en 残留阈值、canonical/hreflang、死链，build 后必跑）；docs/print-scenes.md 打印场景矩阵盘点（候选 A 课程表 B 清单 C 标签 D 证书 E 计划表 F 注音，待 review 排序）。
- 理由：已承诺收尾项（www 301、i18n 校验自动化、场景矩阵）；双主机重复索引与英文首页中文正文直接伤 SEO/AdSense 审核观感，修复成本低、季节流量期前必须干净。
- 下一步候选：按 review 排序做新打印场景页（课程表/清单/标签等）；Search Console sitemap 抓取复查结果见 docs/review-2026-12-23.md。KanjiVG/数学100/涂色/闪卡冻结不变。

## v1.6 课程表/時間割生成器（2026-12-24 每日循环）
- 新页 timetable.html：三语预设（日本小学月〜金6限/中国小学上午4节+午休+下午3节/English elementary Mon–Fri 6 periods，预填约80%）、预览表单元格直接编辑（contenteditable，空位可手写）、同科目自动淡彩同色/省墨全白、携带物品提醒行（持ち物/Bring，review idea 池差异化点）、星期周一至周五/周六、节数4–8、午休行第4节后可开关、标题/姓名班级、A4/Letter 横竖版 mm 排版一页打印、localStorage 记偏好+课表内容（通用 pt-state 记控件、本页 pt-timetable-v1 记格子）。全站导航（生活习惯组 name-labels 之后）+首页卡片（gridLife 第5卡，移除旧4卡的 last-child span2 空洞修正，桌面3列/平板2列正好铺满）+DICT navTimetable 三语+PAGE_GUIDE 预设卡+PAGE_META 三语同步，资源 ?v=20261224a，build-i18n 重生成 75 页，check-i18n 全过（en 残留未抬阈值）。
- 理由：2026-12-23 review 唯一两边共识靠前（ChatGPT/Gemini 均第2）的候选 A；补学校打印场景空白，卡 2027 年 2–3 月中国开学与 4 月日本入学/新学期窗；只做小学版输入→排版→打印，不做复杂排课（review 坑位提醒）。
- 下一步候选：B 清单生成器（购物/旅行/开学三预设场景页起步，内容预填80%）；E 计划表若做须差异化。KanjiVG/数学100/涂色/闪卡冻结不变。

## v1.7 标签生成器 labels.html（2026-12-25 每日循环）
- 新页 labels.html：收纳整理/文件档案/厨房调料/搬家纸箱四预设（三语各一份、预填约80%，搬家含房间・编号・内容・易碎・优先开箱字段感）、一行一签 textarea（最多200个，| 分隔主副标题）、大92×58（A4/Letter每页8枚）/中61×38（18枚）/小45×28mm（A4 36/Letter 32枚）虚线裁切、每种1/2/4枚、淡彩同名同色/省墨全白、长文本自动缩字换行、空列表空白签手写、A4/Letter 自动分页；普通纸剪贴与市售标签纸双用法（先试打对位、不承诺面付け一致）；耗材联盟版式位预留（.supply-note+注释，无真实链接，等账号拍板）。全站导航（生活习惯组 timetable 之后）+首页卡片（gridLife 第6卡，末卡桌面 span3 横排/平板 span2 铺满）+DICT navLabels+TEXT_I18N 31条+PAGE_GUIDE 预设卡（gt-tags 缩略图）+PAGE_META 三语同步，资源 ?v=20261225a，build-i18n 重生成 78 页，check-i18n 全过（未抬阈值）。
- 理由：2026-12-24 review 唯一两边前二的候选 C；复用 name-labels 尺寸引擎边际成本最低，人群扩至租房/主妇/办公，卡 3–4 月搬家季+大扫除/新学期收纳，标签纸耗材联盟位强。
- 下一步候选：B 清单生成器（购物/旅行打包/开学三预设+每日携带物品清单）；E 计划表若做只做餐单+家庭周计划差异化。KanjiVG/数学100/涂色/闪卡冻结不变。

## v1.8 清单生成器 checklist.html（2026-12-26 每日循环）
- 新页 checklist.html：购物/旅行打包/开学・入园物品/每日携带物品四预设（三语各一份、预填约80%）、一行一项（# 分组、| 备注、最多200项）、单列/双列、大字行高、按人打1–4份（每份姓名+日期线）、末尾4–12行空白手写行、长清单自动分页（续页带标题、分组标题不孤行）、分组彩色/省墨黑白、A4/Letter、localStorage+URL 分享走通用 pt-state（textarea 静态留空、JS 按语言填预设）。
- 理由：review-2026-12-25 两边前二的候选 B；横向铺打印场景补「清单」空白，旅行按家庭成员分份为差异化，每日携带承接 timetable 携带物品行/oshitaku 互链，开学预设卡 1–4 月入园入学季。
- 下一步候选：E 家庭周计划（餐单+采购清单联动差异化）与紧急联络卡（冰箱+书包双尺寸）二选一按季节；F 台湾注音顺手再做。KanjiVG/数学100/涂色/闪卡冻结不变。

## v1.9 紧急联络卡 emergency-card.html（2026-12-27 每日循环）
- 新页 emergency-card.html：冰箱大卡（一页1张大字、全字段、过敏红框、监护人电话大字）/书包卡（85×55mm虚线裁切、一页8张、只印关键项）双版式；字段全可选、留空手写线（整页空白=手写版）；卡片语言独立于界面（跟随/中文/日本語/English，中文界面填日文卡给幼儿园）；个人字段全部 data-no-state 不进 localStorage/分享链接（仅版式/纸张/卡片语言/配色走 pt-state）、不接 AI 助手、页面明示不保存刷新即消失；彩色红标题条/省墨黑白、A4/Letter、更新日期默认今天。
- 理由：赶 1–4 月入园入学季（幼儿园必交紧急联络信息），与 name-labels/oshitaku/checklist/kindergarten 同集群互链；卡片语言独立是本站三轴差异化在安全场景的落点。下一步候选：E 家庭周计划（餐单+采购清单联动差异化）。KanjiVG/数学100/涂色/闪卡冻结不变。

## v1.9.2 January 2027 日历落地页（2026-12-28，用户 12-27 拍板优先项）
- 新页 january-2027-calendar.html：英文主承接 calendar january 2027 等爆发词（Trends 热度59/+70%），静态可打印1月月历（US假日标注）+空白/US/JP/CN/TW 预设直达生成器1月单月+四地区1月假日对照+FAQ；三语 PAGE_META/nav/sitemap 同步，87页。
- 理由：年末日历峰+January 2027 词组真爆发，现有页无专属承接；单页高质量入口不做批量 doorway。v2.0 checklist 场景入口页顺延不取消，为下一轮候选。

## v2.0 checklist 场景入口页（2026-12-29 每日循环，12-28 review 合并判断）
- 新页 packing-list.html（旅行打包 37 项六组）与 school-supplies-checklist.html（开学/入园 32 项五组）：三语 H1/lede/doc/FAQ 独立块、静态可打印一页两列清单（JS 按界面语言重渲染纸面）、CTA 直达 checklist.html?scene=travel|school 自定义与 copies=4 一人一份；checklist 新增 ?scene= 深链（显式场景链接优先于本地保存清单）；checklist/labels/name-labels related 互链；DICT navPacking/navSchoolSupplies、PAGE_META 三语、sitemap 优先级 0.9，96 页。
- 理由：只做两个有独立搜索意图的场景入口（packing list / school supplies checklist），grocery/daily 等 GSC 冒出具体词再拆，防 doorway 稀释（Gemini 止损意见）；场景页带「顺手第二张」互链（labels/name-labels/emergency/timetable）治单 PV 漏斗（12-28 review 共识）。
- 下一步候选：家庭周计划（餐单+采购联动）＞搬家套件（labels+checklist 组合入口）；February 2027 页看 January 页 GSC 展示决定、无展示止损。KanjiVG/数学100/涂色/闪卡冻结不变。

## v2.1 February 2027 日历页 + AdSense 就绪补齐（2026-12-30 12小时循环）
- 新页 february-2027-calendar.html：2/1 周一、28 天、2/28 周日；静态可打印月历（Presidents' Day 2/15）+空白/US/JP/CN/TW 预设直达生成器 2 月+四地区假日对照（CN 春节 2/5–13、2/14 调休；JP 2/11・2/23；TW 2/4–10・2/28）+FAQ 5 条+zh/ja 摘要；与 January 页互链，navFeb2027 三语、PAGE_META、sitemap 0.9，99 页。月份页止于 2 月，3 月后看 GSC 展示再定（防 doorway）。
- 修 January 页缺陷（Gemini 四视角指出、实测属实）：缺全站导航/header 未闭合、JSON-LD 误抄美国全年 FAQ——已补导航、换本页 FAQ、加 February 内链。
- 隐私页三语补 Google AdSense 广告 Cookie/个性化广告披露与 opt-out 链接（Google Ads Settings + aboutads.info），删「不投放广告/无追踪」矛盾表述；ads.txt 随本轮部署（此前 429 未上线、线上 404）。
- 下一步候选（Gemini 排序）：家庭周计划（餐单+采购联动 checklist）＞新年目标追踪（1 月初窗口、轻量）＞搬家套件入口（1 月中下旬）＞证书。KanjiVG/数学100/涂色/闪卡冻结不变。

## v2.2 一周餐单 weekly-meal-planner.html（2026-12-30 晚 12 小时循环）
- 新页 weekly-meal-planner.html：横版一页 7 天×早/午/晚/备注可编辑表格+底部 12 格采购清单栏；三语示例周（中：一锅多吃/日：作り置きリメイク/英：cook-once-eat-twice）、恢复示例/清空空白/周一⇄周日开始切换（内容随星期移动）、localStorage 按语言各存一份（pt-mealplan-v1，不上传）、格子 60 字/采购 40 字截断、粘贴纯文本、Enter 收起；CTA 跳 checklist 购物清单。全站导航生活组 checklist 后（33 模板）、首页 gridLife 第 9 卡（桌面末卡 span3 横排、平板末卡 span1、移动重置）、DICT navMealPlan 三语、PAGE_META 三语、sitemap 0.9，102 页。
- 理由：12-30 上午 review 排序第 1（家庭周计划餐单+采购联动）；常青周复访场景（每周日晚打印下周），与 checklist 购物预设闭环；计划表场景空白补齐。Gemini 碰撞本轮因 AI Studio 消费上限 403 未跑成，合并判断见 docs/review-2026-12-30-evening.md。
- 下一步候选：habit-chart「2027 新年目标」预设（1/1–3 窗口轻量承接，不单独建页）＞搬家套件入口（1 月中下旬）＞证书。KanjiVG/数学100/涂色/闪卡冻结不变。

## v2.3 habit-chart 2027 新年目标预设（2026-12-31 12小时循环）
- habit-chart 新增三语 🎍 2027 目标预设（成人向：早起/运动/读书/少刷手机/语言/存钱），选中自动切一月版，语言切换保持预设家族；doc 三语「先打卡一个月」+FAQ，related 加 checklist/餐单。102 页，?v=20261231a。
- 理由：12-30 review 排序第 2 的 1/1–3 窗口轻量承接，不单独建页防 doorway；成人向扩 habit 页人群与复访。下一步候选：搬家套件入口（1 月中下旬，labels+checklist 组合）＞证书；March 2027 日历页看 Jan/Feb GSC 展示再定。KanjiVG/数学100/涂色/闪卡冻结不变。

## v2.5 搬家清单场景页 moving-checklist.html（2026-12-31 晚 12 小时循环）
- 新页 moving-checklist.html：5 组时间线（搬家前4周/前2周/前1周/前一天与当天/搬入后）33 项三语，含解约/転出届・転入届/水电煤气/转园转学手续，底部箱号反查表 BOX-01～06；CTA 打印/自定义（checklist ?scene=moving）/搬家箱标签（labels 纯链，?preset= 对老用户不可靠不用）。checklist 新增 moving 预设（三语同源 33 项）成五预设，related 四页互链，navMoving/PAGE_META/sitemap 0.9 同步，108 页，?v=20261231c。
- 理由：ChatGPT+Gemini 四视角碰撞共识 A（ChatGPT A>D>C>B，Gemini A>D>B>C），赶 1 月中下旬至 3–4 月搬家季，复用 packing 场景页+checklist+labels 三个现成引擎、边际成本低；不做证书/March 日历（见 docs/review-2026-12-31-evening.md）。下一步候选：证书（D）与 March 2027 日历页（C）看 Jan/Feb 页 GSC 展示再定。KanjiVG/数学100/涂色/闪卡冻结不变。

## v2.6 内链补全 + 首页季节格（2027-01-01 12小时循环）
- 不新增生成器：修 7 页全站导航不一致（oshitaku 分组错位/habit 重复条目/pinyin-lines href 误指/pinyin-tianzige 缺条目/checklist·labels·name-labels 场景页混入导航）；related 补全（February 入链 1→6、school 1→6、packing 2→5、餐单 2→4，每页 ≤7 条）；首页季节格改 8 卡一月口径（Jan/Feb/habit/日历生成器/四地全年页），Jan/Feb/packing/school/moving 补进 TOOLS 首页搜索可达；request 页三语说明+FAQ 加厚（FAQ JSON-LD 随之生成）；about 工具清单更新；gridWrite 末卡 span3→span2 修空洞。108 页，?v=20270101a。见 docs/review-2027-01-01.md。
- 理由：ChatGPT D>E>A>C>B、Gemini E>A>D>C>B 共识 D+E-lite；内链只修漏斗不造流量，季节意图用首页季节格承接不建 hub 页（防低价值聚合）。
- 下一步候选：A 家庭周计划（待 1 月餐单/清单数据）＞ 证书（B）/ March 2027 日历（C，看 Jan/Feb GSC 展示再定）。KanjiVG/数学100/涂色/闪卡冻结不变。

## v2.7 核心练字页内容加厚 + AdSense 自查（2027-01-01 晚 12 小时循环）
- english-lines/tianzige/pinyin-tianzige/pinyin-lines 各加一节实用安排+1 条 FAQ（三语），修 tianzige/coloring 两处过时文案；108 页，?v=20270101b。见 docs/review-2027-01-01-evening.md。
- 理由：ChatGPT+Gemini 共识 D>E，离 AdSense 变现门最近的是现有页质量而非新工具；证书/March 日历过审前不做，家庭周计划延后。
- 下一步候选：E 入园入学季集群强化（季节文案+互链+首页季节格，不建聚合 hub）。KanjiVG/数学100/涂色/闪卡冻结不变。

## v2.9 打印设置模块 + 姓名描红/课程表加厚（2027-01-02 晚 12小时循环）
- 打印设置指南模块（三语，同一核心+每页专属开头）挂 name-tracing/timetable/checklist/habit-chart 四页 doc 区：A4/Letter 一致性、100% vs 适合页面、方向自动、背景图形、关页眉页脚、另存 PDF、双面翻转边、症状对照。不建独立指南页（等留言/GSC 出现打印设置类查询再建，防薄页）。
- name-tracing 新增「入学前 4 周练名字安排」、timetable 新增「开学第一周和前一晚收书包」（三语）；english-lines/flashcards/name-tracing 三处「开发计划中」旧承诺改留言征集口径，词库删两条孤儿条目。108 页，?v=20270102d。见 docs/review-2027-01-02-evening.md。
- 理由：ChatGPT+Gemini 共识 B 第一、D 暂缓；A 采 ChatGPT 克制版只做审计最薄的两张季节页。下一步候选：C 首页任务分流微调（等季节格数据）或 habit/japanese 选择性加厚；证书/March 日历/家庭周计划仍延后。KanjiVG/数学100/涂色/闪卡冻结不变。
