# AdSense 就绪清单（littlepaperprint）

更新：2027-01-01（用户宪章：Etsy 全停，Google AdSense 为唯一变现门；终极目标最火热打印站）

发布商：pub-6692924070883919（与 TestNihongo 同账号 neuabu@gmail.com；TestNihongo 已于 2026-12-28 提交重新申请、状态「正在准备」待审）

## 已就绪

- [x] **ads.txt**：2026-12-29 新增于站点根 `google.com, pub-6692924070883919, DIRECT, f08c47fec0942fa0`，部署目录须包含（见 AGENTS.md 部署清单）。加站前先放 ads.txt 是 Google 推荐顺序，审核爬虫会查。
- [x] **隐私政策**：privacy.html 三语，含 GA4、Cloudflare Web Analytics、Workers AI 说明（v1.8.4 补齐）。2026-12-30 已补广告 Cookie/个性化广告披露与 opt-out 链接（Google Ads Settings + aboutads.info），删「不投放广告/无追踪」表述。
- [x] **关于/联系页**：about.html、contact.html 三语，工具清单已更新（v2.6 补餐单/场景清单/Jan·Feb 月历/留言页）。
- [x] **内容厚度**：108 页（36 模板×三语），每工具页有说明段+FAQ+相关工具内链，非纯工具壳；FAQ JSON-LD 本地化。v2.6 修 7 页导航不一致、补 related 内链（February 入链 1→6 等）、request 页补三语说明+FAQ（此前全站最薄、无 FAQ JSON-LD），首页季节格改一月口径（Jan/Feb/habit 上首页）。
- [x] **技术基础**：自定义域名+HTTPS、www 301、sitemap 已提交 Search Console 且抓取成功、canonical/hreflang、移动端布局、GA4 已接入。
- [x] **版权**：涂色线稿原创 SVG；假名笔顺 KanjiVG CC BY-SA 已署名；系统字体栈、无未授权字体文件；假日数据官方来源。

## 现状与风险

- **索引/流量**：GSC 2026-12-21–25 展示 269、点击 5、平均排名 17.9、62 查询词；索引报告滞后（显示已索引 0 为 12-21 旧数据，有展示即已入索引）。流量仍小，是加站时机的主要变量。
- **薄页/doorway 风险**：场景入口页只做独立意图（packing/school），grocery/daily 未拆；月份页只做 January、February 看数据止损。保持克制，避免 scaled thin content 被判低价值（TestNihongo 2026-11-28 曾因此被拒）。
- **工具站通病**：纯生成器页面正文占比低，审核可能判「低价值内容」。对策：每页说明段讲真实使用场景/规范（如拼音占格、标签纸对位），FAQ 回答真实问题，持续加厚高流量页。
- **AI 内容**：Workers AI 只生成用户自用清单内容、不发布为页面内容，无 AI 批量页面风险。
- **广告位**：尚未放任何广告代码；通过后再加，首选 Auto ads 或工具页说明段下方，避免遮挡打印区与控件（误点风险）。

## 加站提交步骤（用户本人操作点）

1. 登录 AdSense（neuabu@gmail.com）→ 网站 → 添加网站 → littlepaperprint.com。
2. 按提示确认所有权（ads.txt 已就位；若要求放代码片段，把片段发 Muse 加入全站 head 后部署）。
3. 勾选确认并点「申请审核」——最后一击用户本人点，Muse 陪走流程走到提交前停。
4. 等待审核（通常几天、最长 2–4 周）；期间不重复提交、不大改站结构。
5. 通过后：Muse 加广告代码+隐私页补广告披露，部署验证；后台开启 ads.txt 状态确认。

## 建议时机判断

- **现在可提交**：ads.txt、隐私/关于/联系、内容厚度、技术基础均达标；与 TestNihongo 同账号，账号本身已在审。
- **更稳的时机**：等 GSC 已索引页数明确爬升（报告更新后确认 25+ 页）或日展示稳定三位数，再提交，降低「低价值/流量不足」被拒概率；被拒需整改后重申，损失数周。
- **建议**：先观察 1–2 周索引与展示曲线（12 小时循环每轮报漏斗），January 2027 页与场景页索引后展示若明显爬升即提交；最迟 2027-01 中旬前提交，赶 1–4 月入园入学流量季前过审。最终提交时点由 Muse 按数据判断并通知用户本人操作。
