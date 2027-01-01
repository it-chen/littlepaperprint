# Review 2027-01-01 晚（12 小时循环，v2.7）

## 四视角碰撞排序

- ChatGPT：D（内容加厚+390 验收+AdSense 自查）> E（入园入学季集群）> C（March 日历）> F（打印指南集群）> B（证书）> A（家庭周计划）。
- Gemini：D > E > A > C > B > F（打印指南并入 D，不单列）。
- 共识：本轮不新增页，做 D；下一轮 E；B 证书与 C March 日历在 AdSense 过审前不做（C 等 Jan/Feb GSC 展示）；A 家庭周计划延后到过审后拆 MVP。核心判断一致：36 模板/108 页已够，离变现门最近的是现有页质量与审核风险，不是新工具数量。

## 审计发现（实测）

- 留言箱 KV `req:` 为空，无新需求。
- v2.6 已上线（线上 ?v=20270101a、ads.txt 200），AGENTS 里「未 commit 未部署」为白天轮次的旧注，本轮已核实结清。
- 核心练字页说明正文最薄：english-lines / tianzige / pinyin-tianzige / pinyin-lines 的 doc 段明显短于新场景页（moving 4961 字量级 vs 练字页 600–700），且 FAQ 只有 3–4 条——正对 AdSense「低价值内容」风险与 SEO 厚度。
- 过时文案：tianzige FAQ 称教师批量「还在开发计划中」，实际 name-tracing 班级批量 v1.0 已上线；coloring FAQ 承诺季节图案开发中，与涂色冻结口径冲突。
- AdSense 自查：ads.txt/robots/sitemap/about/contact/privacy 线上均 200；sitemap 108 URL；en/ja FAQ JSON-LD 无中文残留（程序校验）；无 TODO/Lorem/敬请期待类占位文案。

## 决策：D（v2.7）

- 四个核心练字页各加一节实用安排（english-lines 一周三张安排、tianzige 描红四步退阶、pinyin-tianzige 听写前一周排法、pinyin-lines 声母分组一周练法）+ 各加 1 条 FAQ，三语 TEXT_I18N 同步（新增 18 条），内容按各语用户场景写、非机械堆字。
- 修两处过时文案（tianzige 教师批量已上线指路、coloring 改留言征集口径）。
- 资源 ?v=20270101b，108 页不变。

## 未验与下一步

- 390 窄屏真实观感仍未验（验收工具无视口模拟时如实标注）；打印实物未验。
- 下一轮 E：入园入学季集群强化（name-labels/emergency/oshitaku/school 清单季节文案与互链、首页季节格），不建聚合 hub（用户已否决入园聚合中心，ChatGPT 提的入口页不采纳）。
- AdSense 时机不变：观察索引/展示，最迟 2027-01 中旬前用户本人加站提交。
