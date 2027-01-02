#!/usr/bin/env node
/**
 * Build script for URL-isolated multilingual static pages:
 *   /zh/<page>.html, /ja/<page>.html, /en/<page>.html
 *
 * Single source of truth:
 *   - Root *.html files are the source templates.
 *   - assets/app.js holds DICT and TEXT_I18N.
 *   - NEVER hand-edit files inside zh/, ja/, en/ — edit root templates
 *     or assets/app.js and re-run: `node scripts/build-i18n.mjs`
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const BASE_URL = "https://littlepaperprint.com";
const LANGS = ["zh", "ja", "en"];
const HTML_LANG = { zh: "zh-CN", ja: "ja", en: "en" };
const LANG_LABEL = { zh: "中文", ja: "日本語", en: "English" };

/* Pure single-language SEO title & description per page × language. */
const PAGE_META = {
  "index.html": {
    zh: {
      title: "Little Paper Print｜田字格打印・名字描红・2027日历免费印刷",
      desc: "Little Paper Print — 小小纸张，大大探索。免费打印孩子真正要用的练习纸：田字格练字纸、姓名描红、英文四线三格、日语假名练习、2027年带节假日日历、幼儿涂色画、闪卡。免注册无水印，浏览器本地生成。"
    },
    ja: {
      title: "Little Paper Print｜無料プリント作成（ひらがな・名前なぞり書き・2027カレンダー）",
      desc: "Little Paper Print（小さな紙、大きな発見）。ひらがな・カタカナ練習、名前なぞり書き、2027年祝日カレンダー、お支度ボード、お名前シール、原稿用紙を無料で作成・A4印刷。登録不要・透かしなし。"
    },
    en: {
      title: "Little Paper Print | Free Printable Worksheets, Name Tracing & 2027 Calendars",
      desc: "Little Paper Print — Small Pages. Big Discoveries. Free customizable printables generated right in your browser: name tracing, Chinese tianzige grids, English four-line paper, Japanese kana, 2027 holiday calendars, math worksheets, and more."
    }
  },
  "calendar.html": {
    zh: {
      title: "2027 节假日日历生成器免费打印｜中国调休・日本祝日・台湾行事曆・美国假日",
      desc: "免费生成并打印 2027 年带节假日月历/全年日历：支持中国法定放假调休、日本祝日、台湾國定假日與補假、美国联邦假日，支持双地区假日叠加、周数与备忘栏，A4/Letter 精确打印。"
    },
    ja: {
      title: "2027年 祝日カレンダー無料印刷｜月間・年間カレンダー作成（日本・中国・台湾・米国）",
      desc: "2027年の祝日・振替休日入りカレンダーを無料作成・A4印刷。月曜・日曜始まり、年間1ページ一覧、2か国の祝日同時表示、メモ欄、誕生日追加に対応。登録不要・透かしなし。"
    },
    en: {
      title: "Free Printable 2027 Calendar with Holidays | Japan, China, Taiwan & US",
      desc: "Generate and print custom 2027 monthly or full-year calendars with official holidays for Japan, China, Taiwan, and the US. Dual-region overlay, ISO week numbers, notes column, A4 & Letter ready."
    }
  },
  "calendar-china-2027.html": {
    zh: {
      title: "2027放假安排调休一览・拼假攻略｜春节9天请4休13、国庆7天、全年休息117天",
      desc: "依据国务院办公厅官方安排整理 2027 年中国法定节假日与调休上班日一览表、拼假攻略，支持一键生成带「休/班」标注的 2027 年可打印日历。"
    },
    ja: {
      title: "2027年中国祝日・調休カレンダー一覧｜春節9連休・振替出勤・有給攻略",
      desc: "2027年の中国の法定休日・調休（振替出勤）日程と有給攻略まとめ。春節9連休や国慶節7連休の日程を確認し、「休/班」表示入りの2027年カレンダーを無料印刷できます。"
    },
    en: {
      title: "China Holidays & Make-Up Workdays 2027 | Full Schedule & Leave Hacks",
      desc: "Official 2027 China statutory holidays and make-up workdays schedule, Spring Festival 9-day break, leave hacks, and free printable 2027 calendar with 休/班 markers."
    }
  },
  "calendar-japan-2027.html": {
    zh: {
      title: "2027日本祝日・連休一览与有給攻略｜免费打印日本节假日日历",
      desc: "整理 2027 年日本国民の祝日、振替休日、3 連休与黄金周（GW 5 連休）请假攻略，可一键生成 A4 免费打印日历。"
    },
    ja: {
      title: "2027年カレンダー無料印刷 祝日入り｜3連休一覧・GW5連休・有給攻略",
      desc: "2027年の国民の祝日・振替休日・3連休一覧とゴールデンウィーク5連休の有給攻略をまとめました。そのままA4で無料印刷できます。"
    },
    en: {
      title: "Japan National Holidays 2027 | Long Weekends, GW & Free Printable Calendar",
      desc: "Complete 2027 Japan national holidays list, substitute holidays, six 3-day weekends, Golden Week 5-day break, and free printable A4 calendar."
    }
  },
  "calendar-taiwan-2027.html": {
    zh: {
      title: "2027行事曆連假一覽・請假攻略｜春節7天請2休11、0補班、全年放假121天",
      desc: "整理 2027 年台灣行政院人事行政總處國定假日與補假、連假一覽及請假攻略，全年 0 補班，可免費列印 2027 月曆。"
    },
    ja: {
      title: "2027年台湾祝日・連休カレンダー一覧｜春節7連休・補假・有給攻略",
      desc: "2027年の台湾の國定假日・補假（振替休日）・連休一覧と有給攻略まとめ。2027年は補班なし。カレンダーを無料印刷できます。"
    },
    en: {
      title: "Taiwan Public Holidays 2027 | Long Weekends & Free Printable Calendar",
      desc: "2027 Taiwan national holidays, make-up days off, long weekends (no make-up workdays in 2027), and free printable 2027 calendar."
    }
  },
  "calendar-us-2027.html": {
    zh: {
      title: "2027 美国联邦假日一览｜9 个小长假、Observed 日期与请假攻略",
      desc: "整理 2027 年美国 11 个联邦法定假日、周末顺延 Observed 日期与 9 个小长假攻略，支持免费打印 A4 / Letter 日历。"
    },
    ja: {
      title: "2027年アメリカ連邦祝日一覧｜9つの連休・振替日・無料カレンダー印刷",
      desc: "2027年のアメリカ連邦祝日11日と振替日（observed）・9つの連休一覧まとめ。A4・Letterサイズで無料印刷できます。"
    },
    en: {
      title: "US Federal Holidays 2027 | 9 Long Weekends, Observed Days & Printable Calendar",
      desc: "Complete 2027 US federal holidays list with observed dates, 9 long weekends, PTO hacks, and free printable A4 / Letter calendars."
    }
  },
  "january-2027-calendar.html": {
    zh: {
      title: "2027年1月日历免费打印｜空白月历・带中国调休/日本祝日/美国假日 A4 PDF",
      desc: "2027年1月1日星期五，1月共31天。免费打印空白2027年1月日历，或带中国元旦调休、日本祝日、台湾或美国假日标注，周一/周日起始，A4/Letter，可另存为PDF，免注册无水印。"
    },
    ja: {
      title: "2027年1月カレンダー無料印刷｜空白・祝日入り（元日・成人の日）A4 PDF",
      desc: "2027年1月1日は金曜日、1月は31日まで。空白の2027年1月カレンダーも、日本の祝日（元日・成人の日）や中国・台湾・アメリカの祝日入りも無料印刷。月曜・日曜始まり、A4/Letter、PDF保存対応。"
    },
    en: {
      title: "Free Printable January 2027 Calendar — Blank & with Holidays (A4 / Letter)",
      desc: "Free printable January 2027 calendar: January 1, 2027 is a Friday and the month has 31 days. Print a blank January calendar or one with US, Japan, China or Taiwan holidays, Sunday- or Monday-start, A4 or Letter, and save as PDF. No sign-up, no watermark."
    }
  },
  "february-2027-calendar.html": {
    zh: {
      title: "2027年2月日历免费打印｜空白月历・带中国春节调休/日本祝日/美国假日 A4 PDF",
      desc: "2027年2月1日星期一，2月共28天。免费打印空白2027年2月日历，或带中国春节放假调休、日本祝日、台湾或美国假日标注，周一/周日起始，A4/Letter，可另存为PDF，免注册无水印。"
    },
    ja: {
      title: "2027年2月カレンダー無料印刷｜空白・祝日入り（建国記念の日・天皇誕生日）A4 PDF",
      desc: "2027年2月1日は月曜日、2月は28日まで。空白の2027年2月カレンダーも、日本の祝日（建国記念の日・天皇誕生日）や中国・台湾・アメリカの祝日入りも無料印刷。月曜・日曜始まり、A4/Letter、PDF保存対応。"
    },
    en: {
      title: "Free Printable February 2027 Calendar — Blank & with Holidays (A4 / Letter)",
      desc: "Free printable February 2027 calendar: February 1, 2027 is a Monday and the month has 28 days. Print a blank February calendar or one with US, Japan, China or Taiwan holidays, Sunday- or Monday-start, A4 or Letter, and save as PDF. No sign-up, no watermark."
    }
  },
  "tianzige.html": {
    zh: {
      title: "田字格打印模板免费下载｜空白田字格生字簿・米字格 汉字描红字帖生成器 A4 PDF",
      desc: "免费在线生成田字格、米字格、回宫格、方格练习纸与汉字描红字帖。支持毫米精确尺寸、渐进淡出描红、护眼绿/省墨黑白主题，A4 直接打印。"
    },
    ja: {
      title: "田字格（中国漢字練習マス）無料印刷｜空白マス・米字格・なぞり書き作成",
      desc: "中国語の漢字練習に使える田字格・米字格・回宮格のプリントを無料作成・A4印刷。マスサイズをmm単位で指定でき、なぞり書き・段階的フェードアウトにも対応。"
    },
    en: {
      title: "Free Printable Tianzige Grid Paper | Chinese Character Practice Worksheets (A4 PDF)",
      desc: "Generate custom Chinese character grids (tianzige, mizige, huigongge, blank squares) with exact mm sizing, progressive fade-out tracing, and eye-care/B&W themes."
    }
  },
  "pinyin-tianzige.html": {
    zh: {
      title: "拼音田字格打印模板免费下载｜一年级看拼音写词语・生字描红 A4 PDF",
      desc: "免费生成带拼音四线格的田字格练习纸，内置一年级生字预设与「看拼音写词语」模式，支持毫米精确尺寸，A4 无水印直接打印。"
    },
    ja: {
      title: "ピンイン付き田字格プリント無料作成｜中国語なぞり書き・A4印刷",
      desc: "ピンイン用の4線と漢字マスがセットになった練習プリントを無料作成。一年生向けの単語プリセットやなぞり書き対応、A4でそのまま印刷できます。"
    },
    en: {
      title: "Free Printable Pinyin Tianzige Worksheets | Chinese Character & Pinyin Grids",
      desc: "Create printable Chinese handwriting sheets with pinyin four-line headers above tianzige boxes. Includes Grade 1 presets and custom word mode."
    }
  },
  "pinyin-lines.html": {
    zh: {
      title: "拼音四线三格打印｜拼音练习纸・声母韵母描红 一年级拼音格 A4免费",
      desc: "免费生成拼音四线三格练习纸：声母表、单韵母与复韵母、前后鼻韵母、整体认读音节、四声调描红，数字调 ma1 自动转 mā，空白四线三格也可打印，A4保存PDF。"
    },
    ja: {
      title: "ピンイン4線練習プリント無料印刷｜声母・韻母・四声なぞり書き A4",
      desc: "中国語ピンイン専用の4線マス練習プリントを無料作成。声母表・韻母・全体認読・四声のプリセット付き、数字声調（ma1→mā）自動変換、空白4線も印刷できます。"
    },
    en: {
      title: "Free Printable Pinyin Four-Line Practice Paper | Pinyin Worksheet Generator",
      desc: "Printable pinyin worksheets on four-line guides: initials, finals, whole syllables and four-tone tracing. Type ma1 and get mā automatically. Blank pinyin paper included, A4 PDF."
    }
  },
  "english-lines.html": {
    zh: {
      title: "英文字帖生成器｜四线三格练习纸・空白四线三格 A4打印 PDF 免费",
      desc: "免费在线生成英文四线三格练习纸与字母描红字帖，支持行高 mm 精确调节、渐进淡出描红、护眼绿/省墨黑白配色，A4 直接打印。"
    },
    ja: {
      title: "英語4線ノート・なぞり書きプリント無料印刷｜A4サイズ・行高調整",
      desc: "英語のアルファベット練習に最適な4線ノート・なぞり書きプリントを無料作成・A4印刷。行の高さをmm単位で調整し、段階的フェードアウトや省インク表示に対応。"
    },
    en: {
      title: "Free Printable English Four-Line Handwriting Paper | Tracing Worksheet Maker",
      desc: "Generate crisp four-line handwriting paper and custom English tracing worksheets in exact millimeters. Progressive fade-out, green eye-care & B&W ink-saver themes."
    }
  },
  "japanese.html": {
    zh: {
      title: "日语五十音练习纸免费打印｜平假名・片假名 笔顺分步描红 A4",
      desc: "免费在线生成平假名・片假名（清音・浊音・半浊音・小假名共 168 字）笔顺分步描红练习纸：第1笔黑→1・2笔黑→全黑完成型，支持红字强调与笔顺编号，A4 精确打印。"
    },
    ja: {
      title: "ひらがな・カタカナ練習プリント無料｜書き順ステップ付き 50音 A4印刷",
      desc: "ひらがな・カタカナ168字（清音・濁点・半濁点・小書き仮名）の書き順ステップ付きなぞり書きプリントを無料作成・A4印刷。1画ずつ黒くなる段階マスとミニ書き順に対応。"
    },
    en: {
      title: "Free Printable Hiragana & Katakana Worksheets | Stroke-Order Step Tracing",
      desc: "Create custom Japanese hiragana and katakana tracing worksheets (168 kana) with progressive stroke-order steps (black/gray or red highlight), optional stroke numbers, and exact mm sizing."
    }
  },
  "name-tracing.html": {
    zh: {
      title: "姓名描红生成器免费打印｜中文字帖・英文名四线格・日文名十字格",
      desc: "免费制作孩子专属姓名描红练习纸：中文田字格、英文四线三格、日文十字格三合一，支持班级批量（最多 40 人）每人一页与渐进淡出描红。"
    },
    ja: {
      title: "名前なぞり書きプリント無料作成｜ひらがな・漢字・英語 クラス一括対応",
      desc: "お子さんの名前でなぞり書きプリントを無料作成。ひらがな十字マス・漢字田字格・英語4線に対応し、クラス名簿（最大40人）の一括生成もできます。"
    },
    en: {
      title: "Free Name Tracing Worksheet Generator | English, Chinese & Japanese + Class Kit",
      desc: "Create custom name tracing worksheets in seconds for English four-line paper, Chinese tianzige, or Japanese cross grids — including batch class mode for up to 40 students."
    }
  },
  "genkouyoushi.html": {
    zh: {
      title: "原稿纸模板免费打印｜400字・200字 竖排横排 作文稿纸 PDF",
      desc: "免费生成并打印日式原稿用紙与中文作文稿纸（400 字 / 200 字），支持竖排・横排与自动排版，A4 清晰矢量打印。"
    },
    ja: {
      title: "原稿用紙テンプレート無料印刷｜400字詰め・200字詰め 縦書き・横書き",
      desc: "作文や読書感想文に使える400字詰め・200字詰め原稿用紙を無料作成・A4印刷。縦書き・横書き切替、本文の自動流し込みに対応。"
    },
    en: {
      title: "Free Printable Genkouyoushi Manuscript Paper | 400 & 200 Grid (Vertical/Horizontal)",
      desc: "Generate crisp printable Japanese genkouyoushi manuscript paper (400 or 200 characters per sheet) in vertical or horizontal layout with optional text autofill."
    }
  },
  "math.html": {
    zh: {
      title: "幼儿数学加减法练习题生成器｜10以内・20以内口算题免费打印 附答案",
      desc: "一键随机生成 10 以内、20 以内加减法口算题与数字描红页，自动附带答案页，免费无水印 A4 打印。"
    },
    ja: {
      title: "幼児・小1向け算数プリント無料作成｜10・20までのたし算ひき算 答え付き",
      desc: "10まで・20までのたし算・ひき算プリントと数字なぞり書きをランダム作成・無料印刷。答えシートも自動で付きます。"
    },
    en: {
      title: "Free Printable Math Worksheets | Addition & Subtraction within 10/20 + Answer Key",
      desc: "Generate random addition and subtraction worksheets (within 10 or 20) plus number tracing pages, complete with printable answer keys."
    }
  },
  "habit-chart.html": {
    zh: {
      title: "儿童好习惯打卡表免费打印｜一周/一月任务表・星星奖励表",
      desc: "免费自定义儿童好习惯打卡表与贴纸奖励表（一周版 / 一月版），浏览器内即时编辑打印，无水印免注册。"
    },
    ja: {
      title: "ごほうびシート・習慣チェック表 無料印刷｜1週間・1か月 スター表",
      desc: "子どもの生活習慣づくりに役立つチェック表・ごほうびシート（1週間／1か月）を無料でカスタマイズ・A4印刷できます。"
    },
    en: {
      title: "Free Printable Reward Chart & Habit Tracker for Kids | Weekly & Monthly",
      desc: "Customize and print weekly or monthly kids' habit charts and star reward sheets right in your browser. Free, no sign-up, no watermark."
    }
  },
  "oshitaku.html": {
    zh: {
      title: "儿童早晚流程卡・自立准备板免费打印｜分龄预设（2-3岁纯图/4-6岁图文/小学）",
      desc: "免费打印早晚生活流程卡与一周打卡表，内置 2-3 岁纯图、4-6 岁图文、小学生带时刻三套预设，可剪成磁贴任务板。"
    },
    ja: {
      title: "お支度ボード 無料テンプレート印刷｜2歳・3歳は絵だけ／年齢別 朝・夜の支度表",
      desc: "朝の支度・夜の支度を楽しく習慣化するお支度ボードを無料作成・A4印刷。2〜3歳（絵だけ）・4〜6歳（絵＋ことば）・小学生（時刻つき）の年齢別プリセット付き。"
    },
    en: {
      title: "Free Printable Kids Routine Board | Morning & Bedtime Checklist by Age",
      desc: "Print customizable morning and bedtime routine cards and weekly checklists with age presets: toddler (pictures only), preschool (pictures + words), and elementary (with times)."
    }
  },
  "name-labels.html": {
    zh: {
      title: "儿童姓名贴免费打印模板｜4种尺寸・单名整张・班级批量名单",
      desc: "免费生成并打印幼儿园/小学姓名贴（4 种毫米精确尺寸），支持单名整张打印或班级名单批量制作（最多 40 人）。"
    },
    ja: {
      title: "お名前シール 無料テンプレート｜4サイズ・クラス名簿一括印刷 入園準備",
      desc: "入園・入学準備に便利なお名前シール（大・中・小・極小の4サイズ）を無料作成・A4印刷。1人分まとめ作成やクラス名簿（最大40人）一括印刷に対応。"
    },
    en: {
      title: "Free Printable Name Labels Maker | 4 Exact Sizes & Class Roster Mode",
      desc: "Design and print custom kids' name labels in 4 exact millimeter sizes. Print a full sheet for one child or batch-generate labels for a whole class roster (up to 40 names)."
    }
  },
  "timetable.html": {
    zh: {
      title: "小学课程表打印模板免费｜课程表生成器（日本6限/中国7节/英文版）",
      desc: "免费生成小学课程表打印模板：日本小学月〜金6限、中国小学上午4节+午休+下午3节、英文版三种预设，点格子直接改科目，同科目自动同色，带携带物品提醒行，A4/Letter横版一页打印。"
    },
    ja: {
      title: "時間割テンプレート無料印刷｜小学校の時間割表・持ち物欄つき",
      desc: "小学校の時間割表を無料作成・印刷。日本の小学校（月〜金・6限）、中国の小学校、英語圏の3プリセット付き。マスをタップして教科を書き換え、同じ教科は自動で同じ色、いちばん下に持ち物欄。A4・Letter横向き1ページ。"
    },
    en: {
      title: "Free Printable School Timetable Maker | Editable Elementary Schedule",
      desc: "Make a printable school timetable with Japanese, Chinese and English elementary presets. Click cells to edit subjects, same subject same colour, Bring row for PE kit and library books. A4/Letter, one page."
    }
  },
  "labels.html": {
    zh: {
      title: "收纳标签打印模板免费｜标签生成器（收纳・文件・厨房・搬家纸箱）",
      desc: "免费生成收纳标签打印模板：收纳整理、文件档案、厨房调料、搬家纸箱四种预设，一行一个标签（| 加副标题），大92×58・中61×38・小45×28mm 虚线裁切，A4/Letter 自动分页。"
    },
    ja: {
      title: "収納ラベル印刷テンプレート無料｜引っ越し段ボール・ファイル・調味料ラベル作成",
      desc: "収納整理・ファイル書類・キッチン調味料・引っ越し段ボールの4プリセット付きラベルを無料作成・印刷。1行1ラベル、| で副題追加、大92×58・中61×38・小45×28mm、点線で切るだけ。A4・Letter対応。"
    },
    en: {
      title: "Free Printable Labels Maker | Storage, Kitchen, File & Moving Box Labels",
      desc: "Make printable labels with storage, file, kitchen and moving-box presets. One label per line with an optional subtitle, Large 92×58 / Medium 61×38 / Small 45×28mm, dashed cut lines, A4 & Letter."
    }
  },
  "checklist.html": {
    zh: {
      title: "清单打印模板免费｜购物清单・旅行打包・开学物品清单生成器",
      desc: "免费生成可勾选打印清单：购物、旅行打包、开学/入园物品、搬家、每日携带五种预设已填好大半，一行一项、# 分组、| 备注，可按家人打多份，长清单自动分页，A4/Letter。"
    },
    ja: {
      title: "チェックリスト印刷テンプレート無料｜買い物・旅行持ち物・入学準備リスト作成",
      desc: "買い物リスト、旅行持ち物、入学・入園準備、引っ越し、毎日の持ち物の5プリセット付きチェックリストを無料作成・印刷。1行1項目、# でグループ、| で備考、人数分印刷と自動改ページ対応。"
    },
    en: {
      title: "Free Printable Checklist Maker | Shopping, Packing & School Lists",
      desc: "Make printable tick-box checklists with shopping, travel packing, school supplies, moving and daily carry presets. One item per line, # groups, | notes, one copy per person, automatic paging, A4 & Letter."
    }
  },
  "weekly-meal-planner.html": {
    zh: {
      title: "一周餐单计划表打印模板免费｜每周食谱计划表・采购清单一页搞定",
      desc: "免费打印一周餐单计划表：早午晚三餐+备注横版一页，示例周已填好可直接改，也可清空打空白版手写；底部采购清单栏，周一/周日开始可切换，A4/Letter，免注册无水印。"
    },
    ja: {
      title: "週間献立表 無料テンプレート｜1週間分の献立と買い物メモを1枚に",
      desc: "1週間分の朝・昼・夜の献立表を無料印刷：見本の1週間入力済みで書き換え自由、白紙版の手書きもOK。下段に買い物メモ欄、月曜・日曜始まり切替、A4／Letter横向き、登録不要・透かしなし。"
    },
    en: {
      title: "Free Printable Weekly Meal Planner | One Week of Meals + Shopping List",
      desc: "Print a free weekly meal planner: breakfast, lunch, dinner and notes for seven days on one landscape page, starting from a filled example week or a blank sheet. Shopping-list strip included, Monday or Sunday start, A4 & Letter, no sign-up, no watermark."
    }
  },
  "packing-list.html": {
    zh: {
      title: "旅行打包清单打印模板免费｜37项分组勾选・一人一份 A4",
      desc: "免费打印旅行打包清单：证件与钱、衣物、洗漱药品、电子产品、孩子用品、出门前确认六组37项，备注标随身带/托运。可进生成器自定义、按家人一人打一份，A4/Letter，免注册无水印。"
    },
    ja: {
      title: "旅行持ち物チェックリスト無料テンプレート｜37項目・家族分印刷 A4",
      desc: "旅行持ち物チェックリストを無料印刷：貴重品・衣類・洗面用品と薬・電子機器・子どもの物・出発前の確認、6グループ37項目。作成ツールでカスタマイズ、家族分を1人1枚で印刷も。A4／Letter、登録不要・透かしなし。"
    },
    en: {
      title: "Free Printable Packing List | 37-Item Travel Checklist, One Copy per Person",
      desc: "Print a free 37-item travel packing list: documents & money, clothes, toiletries & medicine, electronics, kids' gear and a before-you-leave check. Customize it in the maker or print one copy per person. A4 & Letter, no sign-up, no watermark."
    }
  },
  "school-supplies-checklist.html": {
    zh: {
      title: "开学物品清单打印模板免费｜入园入学32项勾选清单 A4",
      desc: "免费打印开学/入园物品清单：文具、生活用品、衣物与鞋、文件、贴名与准备五组32项，买齐一件勾一件。可按学校通知在生成器里删改、每个孩子一份，A4/Letter，免注册无水印。"
    },
    ja: {
      title: "入学・入園準備チェックリスト無料テンプレート｜持ち物32項目 A4",
      desc: "入学・入園準備チェックリストを無料印刷：文房具・生活用品・衣類と靴・書類・名前付けと準備の5グループ32項目。園や学校の指定に合わせて作成ツールで書き換え、子どもごとに1枚印刷も。A4／Letter、登録不要。"
    },
    en: {
      title: "Free Printable School Supplies Checklist | 32 Items for Back to School",
      desc: "Print a free 32-item school supplies checklist: stationery, daily items, clothes & shoes, paperwork, and labelling & prep. Edit it to match your school's list or print one copy per child. A4 & Letter, no sign-up, no watermark."
    }
  },
  "moving-checklist.html": {
    zh: {
      title: "搬家清单打印模板免费｜33项时间线・箱号反查表 A4",
      desc: "免费打印搬家清单：搬家前4周到搬入后五段时间线33项，解约通知、転出届/転入届、水电煤气停开、幼儿园转园手续全排好，底部带箱号反查表。可进生成器自定义，A4/Letter，免注册无水印。"
    },
    ja: {
      title: "引っ越しチェックリスト無料テンプレート｜33項目・箱番号リスト A4",
      desc: "引っ越しチェックリストを無料印刷：4週間前から引っ越し後までの時期順33項目、解約通知・転出届/転入届・ライフライン・転園手続き入り、下段に箱番号リスト付き。作成ツールでカスタマイズも。A4／Letter、登録不要・透かしなし。"
    },
    en: {
      title: "Free Printable Moving Checklist | 33-Item Timeline + Box Index",
      desc: "Print a free 33-item moving checklist on a timeline from 4 weeks before to after moving in: landlord notice, city hall forms, utilities, school transfer, plus a box index (BOX-01 to BOX-06). Customize it in the maker. A4 & Letter, no sign-up, no watermark."
    }
  },
  "emergency-card.html": {
    zh: {
      title: "紧急联络卡打印免费｜儿童紧急联系卡（冰箱大卡・书包卡85×55mm）",
      desc: "免费打印孩子紧急联络卡：冰箱大卡一页一张大字、书包卡85×55mm一页8张虚线裁切。过敏与常用药、监护人电话、幼儿园与儿科电话一卡写清，卡片语言可与界面不同（中文界面填、日文卡给幼儿园）。个人信息不保存、不上传，留空可手写。"
    },
    ja: {
      title: "緊急連絡カード無料テンプレート｜入園・入学準備（冷蔵庫用・バッグ用85×55mm）",
      desc: "子どもの緊急連絡カードを無料作成・印刷：冷蔵庫用の大きなカード1枚と、85×55mm・1ページ8枚のバッグ用カード。アレルギー・常備薬、保護者の電話、園・かかりつけ医の電話を1枚に。カードの言語は画面と別に選べ、個人情報は保存・送信されません。空欄は手書きできます。"
    },
    en: {
      title: "Free Printable Emergency Contact Card for Kids | Fridge & Backpack Cards",
      desc: "Make a printable emergency contact card for your child: one big-print fridge card, or eight 85×55mm backpack cards with dashed cut lines. Allergies, guardian phones, school and doctor numbers; card language can differ from the interface. Nothing is saved or uploaded; blank fields become handwriting lines."
    }
  },
  "kindergarten.html": {
    zh: {
      title: "入园入学准备包免费打印｜清单・自我介绍・姓名描红・情绪卡（6页组合）",
      desc: "一次打印 6 页入园准备组合包：入园物品清单、自我介绍卡、姓名描红、数字 1-10、三语情绪卡、给老师的话。"
    },
    ja: {
      title: "入園準備パック無料印刷｜持ち物チェックリスト・自己紹介・名前なぞり書き（6枚）",
      desc: "入園・入学準備にすぐ使える6枚セット：持ち物チェックリスト、自己紹介カード、名前なぞり書き、数字1〜10、きもちカード、先生へのメモ。"
    },
    en: {
      title: "Free Kindergarten Readiness Pack | 6-Page Printable Checklist & Activity Bundle",
      desc: "Print a free 6-page kindergarten prep bundle: readiness checklist, All About Me card, name tracing, numbers 1–10, trilingual feelings cards, and a note for the teacher."
    }
  },
  "weekly.html": {
    zh: {
      title: "每周儿童主题练习包免费打印｜Weekly Print Club",
      desc: "每周更新的免费儿童主题打印练习包，含写字描红、生活习惯、认知小活动，浏览器直接生成 A4 打印。"
    },
    ja: {
      title: "週間プリント無料配布｜毎週テーマの知育ワークシート",
      desc: "ご家庭で毎週楽しめるテーマ別プリントパックを無料作成・印刷。文字練習や生活習慣シートをまとめました。"
    },
    en: {
      title: "Weekly Print Club | Free Printable Kids Activity Packs",
      desc: "Weekly themed printable packs combining handwriting, math, and everyday life worksheets — free to print at home with zero sign-up."
    }
  },
  "passport.html": {
    zh: {
      title: "多语言学习护照免费打印｜儿童三语记录册样本（3页）",
      desc: "免费打印多语言家庭儿童学习护照样本（3 页），记录孩子的语言成长、常用词与打卡印章。"
    },
    ja: {
      title: "ことばのパスポート無料印刷｜多言語ファミリー向け記録シート（3枚）",
      desc: "お子さんの多言語の成長を記録できる「ことばのパスポート」無料サンプル（3枚）。スタンプ欄・単語記録つき。"
    },
    en: {
      title: "Free Printable Multilingual Passport for Kids | 3-Page Sample Pack",
      desc: "Print a free 3-page sample passport for multilingual kids to track words, milestones, and stamps across languages."
    }
  },
  "coloring.html": {
    zh: {
      title: "幼儿涂色画免费打印｜大轮廓原创 SVG 线稿 10 种",
      desc: "专为 2–4 岁幼儿设计的粗线条大轮廓原创 SVG 涂色画，矢量清晰，免费无水印 A4 打印。"
    },
    ja: {
      title: "ぬりえ無料プリント 幼児2歳・3歳・4歳｜太線・オリジナル線画10種",
      desc: "2〜4歳の幼児でも塗りやすい太線のオリジナル塗り絵プリント10種。クリアなベクター線画を無料でA4印刷できます。"
    },
    en: {
      title: "Free Printable Toddler Coloring Pages | 10 Bold-Outline Vector Sheets",
      desc: "Original bold-outline SVG coloring pages made for ages 2–4. Crisp vector lines, free to print on A4 or Letter with no watermark."
    }
  },
  "flashcards.html": {
    zh: {
      title: "字母与假名闪卡免费打印｜ABC 字母卡・五十音卡 PDF",
      desc: "免费生成可裁剪的 ABC 字母卡、拼音与日语五十音闪卡，虚线裁切，A4 打印即可使用。"
    },
    ja: {
      title: "フラッシュカード無料印刷｜ABCカード・ひらがなカード",
      desc: "切って使えるABCアルファベットカードやひらがなフラッシュカードを無料作成・A4印刷できます。"
    },
    en: {
      title: "Free Printable Flashcards | ABC Alphabet & Japanese Kana Cards",
      desc: "Generate cut-and-use ABC alphabet and Japanese kana flashcards with dashed cut lines. Free printable PDF layout."
    }
  },
  "about.html": {
    zh: {
      title: "关于本站｜Little Paper Print 小小纸张，大大探索",
      desc: "Little Paper Print 是为多语言家庭、家长与老师打造的免费打印工具站：田字格、四线三格、日语假名、姓名描红与节假日日历，本地生成不上传。"
    },
    ja: {
      title: "このサイトについて｜Little Paper Print",
      desc: "Little Paper Print は、保護者・先生・多言語家庭のための無料プリント作成サイトです。登録不要・透かしなし・すべてブラウザ内で生成。"
    },
    en: {
      title: "About | Little Paper Print — Free Customizable Printables",
      desc: "Little Paper Print is an independently maintained site of free, customizable printable generators built for parents, teachers, and multilingual families."
    }
  },
  "contact.html": {
    zh: {
      title: "联系我们｜Little Paper Print",
      desc: "反馈问题、建议新练习纸模板或节假日数据勘误，欢迎联系 Little Paper Print。"
    },
    ja: {
      title: "お問い合わせ｜Little Paper Print",
      desc: "不具合の報告、新しいプリントテンプレートのご要望、祝日データの修正連絡はこちらから。"
    },
    en: {
      title: "Contact | Little Paper Print",
      desc: "Report bugs, suggest new printable worksheet templates, or flag holiday calendar updates for Little Paper Print."
    }
  },
  "request.html": {
    zh: {
      title: "留言许愿：想要什么打印模板｜Little Paper Print",
      desc: "想要什么打印工具或模板？留言告诉我们，按需求排期制作；留邮箱（可选）做好后邮件通知你。"
    },
    ja: {
      title: "プリントのリクエスト｜Little Paper Print",
      desc: "作ってほしいプリントテンプレートを教えてください。メールアドレス（任意）を残せば完成時にお知らせします。"
    },
    en: {
      title: "Request a Printable | Little Paper Print",
      desc: "Tell us what printable template to make next. Leave an email (optional) and we will notify you when it is ready."
    }
  },
  "privacy.html": {
    zh: {
      title: "隐私政策｜Little Paper Print",
      desc: "Little Paper Print 所有打印内容均在浏览器本地生成，不上传任何姓名或自定义文本。"
    },
    ja: {
      title: "プライバシーポリシー｜Little Paper Print",
      desc: "Little Paper Print では、入力された名前やテキストはすべてブラウザ内で処理され、サーバーへ送信されません。"
    },
    en: {
      title: "Privacy Policy | Little Paper Print",
      desc: "Everything on Little Paper Print is generated locally in your browser. User inputs such as names and custom text are never uploaded."
    }
  }
};

/* Load DICT & TEXT_I18N directly from assets/app.js without duplicating data. */
function loadAppI18n() {
  const src = fs.readFileSync(path.join(ROOT, "assets/app.js"), "utf8");
  const dictMatch = src.match(/var DICT = (\{[\s\S]*?\n  \});/);
  const dictSrc = fs.readFileSync(path.join(ROOT, "assets/i18n-dict.js"), "utf8");
  const textMatch = dictSrc.match(/window\.PT_TEXT_I18N = (\{[\s\S]*?\});/);
  if (!dictMatch || !textMatch) {
    throw new Error("Could not extract DICT from assets/app.js or PT_TEXT_I18N from assets/i18n-dict.js");
  }
  const DICT = vm.runInNewContext("(" + dictMatch[1] + ")");
  const TEXT_I18N = vm.runInNewContext("(" + textMatch[1] + ")");
  return { DICT, TEXT_I18N };
}

function escAttr(s) {
  return String(s).replace(/\r/g, "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/\n/g, "&#10;");
}
function escText(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(parseInt(n, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

function pageUrl(lang, file) {
  if (file === "index.html") return `${BASE_URL}/${lang}/`;
  return `${BASE_URL}/${lang}/${file.replace(/\.html$/, "")}`;
}

function stripTagsToText(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function buildJsonLd(file, lang, meta, bodyHtml, canon) {
  const blocks = [];
  if (file === "index.html") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Little Paper Print",
      "url": canon,
      "inLanguage": HTML_LANG[lang],
      "description": meta.desc
    });
  } else {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Little Paper Print", "item": `${BASE_URL}/${lang}/` },
        { "@type": "ListItem", "position": 2, "name": meta.title.split(/[｜|]/)[0].trim(), "item": canon }
      ]
    });
  }
  const faqs = [];
  const detRe = /<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi;
  let dm;
  while ((dm = detRe.exec(bodyHtml)) !== null) {
    const q = stripTagsToText(dm[1]);
    const a = stripTagsToText(dm[2]);
    if (q && a) {
      faqs.push({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": { "@type": "Answer", "text": a }
      });
    }
  }
  if (faqs.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs
    });
  }
  return blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, "\\u003c")}</script>`).join("\n");
}

const VOID_TAGS = new Set([
  "area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"
]);

/**
 * Lightweight HTML token transformer:
 * - Filters [data-lang-block] so only target lang remains
 * - Replaces [data-i18n="key"] text content
 * - Replaces static text nodes via TEXT_I18N (excluding header, footer, script, style, textarea, [data-i18n], [data-lang-block])
 * - Translates placeholder / title / aria-label attributes via TEXT_I18N
 * - Rewrites relative assets/ & favicon.svg paths to ../assets/ & ../favicon.svg
 */
function transformBody(html, lang, DICT, TEXT_I18N) {
  let replacedCount = 0;
  const tagRe = /<!--[\s\S]*?-->|<\/?([a-zA-Z][a-zA-Z0-9:-]*)(\s[^<>]*?)?\/?>/g;
  const stack = []; // { tag, skipText, skipSubtree, dataI18nKey }
  let out = "";
  let lastIndex = 0;
  let m;

  function inSkipSubtree() {
    return stack.some((s) => s.skipSubtree);
  }
  function inSkipText() {
    return stack.some((s) => s.skipText);
  }

  function processText(raw) {
    if (inSkipSubtree() || inSkipText()) return raw;
    if (!raw || !raw.trim()) return raw;
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    const key = decodeEntities(raw.trim());
    const entry = TEXT_I18N[key];
    if (entry && entry[lang]) {
      replacedCount++;
      return lead + escText(entry[lang]) + trail;
    }
    return raw;
  }

  function rewriteAttrs(tag, attrStr) {
    if (!attrStr) return "";
    let s = attrStr;
    // Rewrite relative assets/ & favicon.svg links (not already prefixed with ../ or http)
    if (tag === "a" || tag === "link" || tag === "script" || tag === "img") {
      s = s.replace(/\b(href|src)="((?!https?:|\/\/|#|mailto:|data:|\.\.\/)[^"]+)"/g, (_, attr, val) => {
        if (val.startsWith("assets/") || val === "favicon.svg") {
          return `${attr}="../${val}"`;
        }
        return `${attr}="${val}"`;
      });
    }
    // Translate placeholder / title / aria-label if exact key in TEXT_I18N
    if (!inSkipSubtree()) {
      s = s.replace(/\b(placeholder|title|aria-label)="([^"]*)"/g, (full, attr, val) => {
        const key = decodeEntities(val.trim());
        const entry = TEXT_I18N[key];
        if (entry && entry[lang]) {
          replacedCount++;
          return `${attr}="${escAttr(entry[lang])}"`;
        }
        return full;
      });
    }
    return s;
  }

  while ((m = tagRe.exec(html)) !== null) {
    const token = m[0];
    const textBetween = html.slice(lastIndex, m.index);
    if (!inSkipSubtree()) {
      const top = stack[stack.length - 1];
      if (top && top.dataI18nKey && DICT[lang][top.dataI18nKey]) {
        // Handled when tag opened
      } else {
        out += processText(textBetween);
      }
    }
    lastIndex = tagRe.lastIndex;

    if (token.startsWith("<!--")) {
      if (!inSkipSubtree()) out += token;
      continue;
    }

    const isClose = token.startsWith("</");
    const tag = m[1].toLowerCase();
    const attrStr = m[2] || "";
    const isSelfClose = token.endsWith("/>") || VOID_TAGS.has(tag);

    if (isClose) {
      let popIdx = -1;
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag) { popIdx = i; break; }
      }
      if (popIdx !== -1) {
        const wasSkipping = inSkipSubtree();
        stack.length = popIdx;
        if (!wasSkipping) out += token;
      } else if (!inSkipSubtree()) {
        out += token;
      }
      continue;
    }

    // Opening tag
    if (inSkipSubtree()) {
      if (!isSelfClose) stack.push({ tag, skipText: true, skipSubtree: true });
      continue;
    }

    const lbMatch = attrStr.match(/\bdata-lang-block="([^"]+)"/);
    if (lbMatch && lbMatch[1] !== lang) {
      // Remove non-target language blocks completely from static HTML
      if (!isSelfClose) stack.push({ tag, skipText: true, skipSubtree: true });
      continue;
    }

    const i18nMatch = attrStr.match(/\bdata-i18n="([^"]+)"/);
    const dataI18nKey = i18nMatch ? i18nMatch[1] : null;
    const isSkipTextTag = tag === "header" || tag === "footer" || tag === "script" || tag === "style" || tag === "textarea" || Boolean(dataI18nKey) || Boolean(lbMatch);

    const newAttrs = rewriteAttrs(tag, attrStr);
    out += `<${m[1]}${newAttrs}${token.endsWith("/>") ? "/>" : ">"}`;

    if (dataI18nKey && DICT[lang][dataI18nKey]) {
      out += escText(DICT[lang][dataI18nKey]);
    }

    if (!isSelfClose) {
      stack.push({ tag, skipText: isSkipTextTag, skipSubtree: false, dataI18nKey });
    }
  }
  if (!inSkipSubtree()) out += processText(html.slice(lastIndex));
  return { html: out, replacedCount };
}

function buildLangPage(srcHtml, file, lang, DICT, TEXT_I18N) {
  const meta = PAGE_META[file]?.[lang];
  if (!meta) throw new Error(`Missing PAGE_META for ${file} [${lang}]`);

  // Split head and body
  const headEnd = srcHtml.indexOf("</head>");
  if (headEnd === -1) throw new Error(`No </head> in ${file}`);
  let head = srcHtml.slice(0, headEnd);
  let body = srcHtml.slice(headEnd);

  // Update <html lang="..." data-baked-lang="...">
  head = head.replace(/<html\s+lang="[^"]*"/, `<html lang="${HTML_LANG[lang]}" data-baked-lang="${lang}"`);

  // Replace title / description / og:*
  head = head.replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(meta.title)}</title>`);
  head = head.replace(/<meta\s+name="description"\s+content="[^"]*">/, `<meta name="description" content="${escAttr(meta.desc)}">`);
  head = head.replace(/<meta\s+property="og:title"\s+content="[^"]*">/, `<meta property="og:title" content="${escAttr(meta.title)}">`);
  head = head.replace(/<meta\s+property="og:description"\s+content="[^"]*">/, `<meta property="og:description" content="${escAttr(meta.desc)}">`);

  // Replace canonical & og:url, and add hreflang alternates
  const canon = pageUrl(lang, file);
  const hreflangs = [
    `<link rel="alternate" hreflang="zh" href="${pageUrl("zh", file)}">`,
    `<link rel="alternate" hreflang="ja" href="${pageUrl("ja", file)}">`,
    `<link rel="alternate" hreflang="en" href="${pageUrl("en", file)}">`,
    `<link rel="alternate" hreflang="x-default" href="${pageUrl("en", file)}">`
  ].join("\n");
  head = head.replace(/<link\s+rel="canonical"\s+href="[^"]*">/, `<link rel="canonical" href="${canon}">\n${hreflangs}`);
  head = head.replace(/<meta\s+property="og:url"\s+content="[^"]*">/, `<meta property="og:url" content="${canon}">`);

  // Strip any existing hardcoded JSON-LD (we generate localized JSON-LD below)
  head = head.replace(/\s*<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");

  // Rewrite relative asset links in <head>
  head = head.replace(/\bhref="((?!https?:|\/\/|#|mailto:|data:|\.\.\/)(assets\/[^"]+|favicon\.svg))"/g, 'href="../$1"');

  // Inject manifest, CSS preload (for Cloudflare 103 Early Hints), og:image & twitter:card
  const cssMatch = head.match(/<link\s+rel="stylesheet"\s+href="(\.\.\/assets\/style\.css[^"]*)"/);
  const preloadTag = cssMatch ? `<link rel="preload" as="style" href="${cssMatch[1]}">\n` : "";
  const extraHead = [
    `<link rel="manifest" href="../manifest.webmanifest">`,
    `<meta property="og:image" content="${BASE_URL}/assets/og-card.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`
  ].join("\n");
  head = head + "\n" + preloadTag + extraHead + "\n";

  // Replace .lang-toggle buttons with real cross-directory <a> links
  const toggleHtml = `<div class="lang-toggle">\n    ` + LANGS.map((l) => {
    const active = l === lang ? ' class="active" aria-current="page"' : "";
    return `<a href="../${l}/${file}"${active}>${LANG_LABEL[l]}</a>`;
  }).join("") + `\n  </div>`;
  body = body.replace(/<div class="lang-toggle">[\s\S]*?<\/div>/, toggleHtml);

  // Strip runtime dictionary script on pre-baked /zh/, /ja/, /en/ pages (-288 KB JS!)
  body = body.replace(/\s*<script\s+src="(?:\.\.\/)?assets\/i18n-dict\.js[^"]*"><\/script>/gi, "");
  // Also strip any stray JSON-LD inside body
  body = body.replace(/\s*<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");

  const { html: newBody, replacedCount } = transformBody(body, lang, DICT, TEXT_I18N);
  const jsonLd = buildJsonLd(file, lang, meta, newBody, canon);
  const finalHead = head.replace(/\n$/, "\n" + jsonLd + "\n");
  return { html: finalHead + newBody, replacedCount };
}

function buildSitemap(files) {
  const today = new Date().toISOString().slice(0, 10);
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
  ];
  for (const file of files) {
    const prio = file === "index.html" ? "1.0" : (file.startsWith("calendar") || file.startsWith("january-") || file.startsWith("february-") || file === "name-tracing.html" || file === "japanese.html" || file === "tianzige.html" || file === "english-lines.html" || file === "pinyin-lines.html" || file === "packing-list.html" || file === "school-supplies-checklist.html" || file === "weekly-meal-planner.html" || file === "moving-checklist.html") ? "0.9" : "0.7";
    for (const lang of LANGS) {
      lines.push("  <url>");
      lines.push(`    <loc>${pageUrl(lang, file)}</loc>`);
      lines.push(`    <lastmod>${today}</lastmod>`);
      lines.push(`    <priority>${prio}</priority>`);
      for (const alt of LANGS) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="${alt}" href="${pageUrl(alt, file)}"/>`);
      }
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl("en", file)}"/>`);
      lines.push("  </url>");
    }
  }
  lines.push("</urlset>\n");
  return lines.join("\n");
}

function main() {
  const { DICT, TEXT_I18N } = loadAppI18n();
  const files = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html") && f !== "404.html").sort();
  let totalPages = 0;
  const stats = { zh: 0, ja: 0, en: 0 };

  for (const lang of LANGS) {
    const outDir = path.join(ROOT, lang);
    fs.mkdirSync(outDir, { recursive: true });
    for (const file of files) {
      const srcHtml = fs.readFileSync(path.join(ROOT, file), "utf8");
      const { html, replacedCount } = buildLangPage(srcHtml, file, lang, DICT, TEXT_I18N);
      fs.writeFileSync(path.join(outDir, file), html, "utf8");
      stats[lang] += replacedCount;
      totalPages++;
    }
  }

  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), buildSitemap(files), "utf8");
  fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`, "utf8");

  console.log(`Generated ${totalPages} pages (${files.length} templates x ${LANGS.length} languages).`);
  console.log(`Static TEXT_I18N replacements baked: zh=${stats.zh}, ja=${stats.ja}, en=${stats.en}`);
  console.log(`Updated sitemap.xml (${files.length * LANGS.length} URLs with hreflang) and robots.txt -> ${BASE_URL}`);
}

main();
