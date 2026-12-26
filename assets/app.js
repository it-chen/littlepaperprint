/* Little Paper Print — shared UI: i18n dictionary, language toggle, print helper.
   All generation happens in the browser; user input is never uploaded. */
(function () {
  "use strict";

  var DICT = {
    zh: {
      siteName: "Little Paper Print",
      navCalendar: "日历", navTianzige: "田字格", navPinyin: "拼音田字格", navEnglish: "四线三格",
      navJapanese: "日语练习", navNameTracing: "姓名描红", navGenkouyoushi: "原稿用紙", navMath: "数学练习", navHabit: "习惯打卡", navOshitaku: "お支度ボード", navNameLabels: "姓名贴", navTimetable: "课程表", navLabels: "收纳标签", navChecklist: "清单生成器", navColoring: "涂色画", navFlashcards: "闪卡",
      navKindergarten: "入园准备包", navWeekly: "每周练习包", navPassport: "多语言护照",
      grpWrite: "写字练习", grpCalendar: "日历假日", grpLife: "生活习惯", grpPacks: "主题包",
      navCalChina: "2027放假调休", navCalJapan: "2027日本祝日", navCalTaiwan: "2027台湾行事曆", navCalUS: "2027美国假日",
      seasonKicker: "季节主推 · 2027", seasonTitle: "新一年的日历，先贴上墙",
      seasonDesc: "放假、调休、連休、拼假——四地 2027 安排都整理好了，点开就能打印。",
      secWrite: "练字，从自己的名字开始", secLife: "数学与每天的小习惯", secPacks: "入园与主题包", secMore: "更多小工具",
      navAbout: "关于", navContact: "联系", navPrivacy: "隐私政策", relatedTitle: "相关工具",
      print: "打印 / 保存 PDF",
      privacy: "所有内容都在你的浏览器里生成，不上传服务器。打印时请选「实际大小 / 100%」，不要选「适合页面」，格子尺寸才准确。",
      name: "姓名", date: "日期", className: "班级",
      fontLabel: "字体", fontDefault: "默认（系统字体）", fontLoadLocal: "读取本机全部字体", fontLoading: "正在读取...", fontManual: "手动输入字体名", fontWeight: "字重", fontLight: "细", fontNormal: "标准", fontBold: "粗", fontUnsupported: "此浏览器不支持读取本机字体（Chrome/Edge 可用），请用预设或手动输入字体名。", fontDenied: "未获得字体读取许可，请用预设或手动输入字体名。", fontLoaded: "已读取本机字体，可在下拉中选择。", fontLocalGroup: "本机字体", fontPresetGroup: "常用预设",
      navLabel: "主导航", navMenu: "菜单", previewLabel: "打印预览", zoomFit: "适宽", ledeMore: "展开说明", ledeLess: "收起",
      shareLink: "复制分享链接", shareCopied: "链接已复制，可直接发给家长或老师。", shareFailed: "复制失败，请手动复制地址栏链接。",
      configLink: "复制配置链接", inkSaver: "省墨（黑白）",
      shareTooLong: "链接已复制，但内容太长，只包含部分设置。",
      notesTitle: "备忘", weekCol: "周",
      footerNote: "免费 · 免注册 · 无水印。节假日数据请以各国官方公布为准。", sisterSite: "姊妹站 TestNihongo", jlptTest: "学日语备考 JLPT？免费测一下你的等级 →"
    },
    ja: {
      siteName: "Little Paper Print",
      navCalendar: "カレンダー", navTianzige: "田字格（漢字）", navPinyin: "ピンイン田字格", navEnglish: "英語4線",
      navJapanese: "ひらがな練習", navNameTracing: "名前なぞり書き", navGenkouyoushi: "原稿用紙", navMath: "算数プリント", navHabit: "お支度チェック", navOshitaku: "お支度ボード", navNameLabels: "お名前シール", navTimetable: "時間割", navLabels: "収納ラベル", navChecklist: "チェックリスト", navColoring: "塗り絵", navFlashcards: "フラッシュカード",
      navKindergarten: "入園準備パック", navWeekly: "週間プリント", navPassport: "ことばのパスポート",
      grpWrite: "書く練習", grpCalendar: "カレンダー・祝日", grpLife: "生活・習慣", grpPacks: "テーマパック",
      navCalChina: "2027中国祝日・調休", navCalJapan: "2027祝日カレンダー", navCalTaiwan: "2027台湾祝日", navCalUS: "2027米国祝日",
      seasonKicker: "季節のおすすめ · 2027", seasonTitle: "新しい年のカレンダーを、壁に",
      seasonDesc: "祝日・連休・有給攻略まで、2027年の予定をまとめて印刷できます。",
      secWrite: "書く練習は、自分の名前から", secLife: "算数と毎日の小さな習慣", secPacks: "入園準備とテーマパック", secMore: "その他のツール",
      navAbout: "このサイトについて", navContact: "お問い合わせ", navPrivacy: "プライバシー", relatedTitle: "関連ツール",
      print: "印刷 / PDF保存",
      privacy: "すべてブラウザ内で生成され、サーバーに送信されません。印刷時は「実際のサイズ / 100%」を選んでください（「用紙に合わせる」だとマスの大きさが変わります）。",
      name: "名前", date: "日付", className: "クラス",
      fontLabel: "フォント", fontDefault: "デフォルト（システム）", fontLoadLocal: "端末の全フォントを読み込む", fontLoading: "読み込み中...", fontManual: "フォント名を手入力", fontWeight: "太さ", fontLight: "細い", fontNormal: "標準", fontBold: "太い", fontUnsupported: "このブラウザは端末フォントの読み込みに未対応です（Chrome/Edge対応）。プリセットか手入力をご利用ください。", fontDenied: "フォント読み込みが許可されませんでした。プリセットか手入力をご利用ください。", fontLoaded: "端末フォントを読み込みました。リストから選べます。", fontLocalGroup: "端末フォント", fontPresetGroup: "プリセット",
      navLabel: "メインナビゲーション", navMenu: "メニュー", previewLabel: "印刷プレビュー", zoomFit: "幅に合わせる", ledeMore: "続きを読む", ledeLess: "閉じる",
      shareLink: "共有リンクをコピー", shareCopied: "リンクをコピーしました。そのまま共有できます。", shareFailed: "コピーできませんでした。URL欄からコピーしてください。",
      configLink: "設定リンクをコピー", inkSaver: "インク節約（白黒）",
      shareTooLong: "リンクをコピーしましたが、長い内容は一部含まれていません。",
      notesTitle: "メモ", weekCol: "週",
      footerNote: "無料・登録不要・透かしなし。祝日は各国の公式発表をご確認ください。", sisterSite: "姉妹サイト TestNihongo", jlptTest: "JLPT対策に：無料レベルチェックはこちら →"
    },
    en: {
      siteName: "Little Paper Print",
      navCalendar: "Calendar", navTianzige: "Hanzi Grid", navPinyin: "Pinyin Grid", navEnglish: "English Lines",
      navJapanese: "Japanese Kana", navNameTracing: "Name Tracing", navGenkouyoushi: "Manuscript Paper", navMath: "Math Worksheets", navHabit: "Habit Chart", navOshitaku: "Routine Board", navNameLabels: "Name Labels", navTimetable: "Timetable", navLabels: "Labels", navChecklist: "Checklists", navColoring: "Coloring", navFlashcards: "Flashcards",
      navKindergarten: "Kindergarten Pack", navWeekly: "Weekly Print Club", navPassport: "Language Passport",
      grpWrite: "Writing", grpCalendar: "Calendars", grpLife: "Daily Life", grpPacks: "Print Packs",
      navCalChina: "China Holidays 2027", navCalJapan: "Japan Holidays 2027", navCalTaiwan: "Taiwan Holidays 2027", navCalUS: "US Holidays 2027",
      seasonKicker: "In season · 2027", seasonTitle: "Pin the new year on the wall",
      seasonDesc: "Holidays, make-up workdays and long-weekend hacks for 2027 — ready to print.",
      secWrite: "Writing practice, starting with their name", secLife: "Math & everyday habits", secPacks: "Starting school & print packs", secMore: "More little tools",
      navAbout: "About", navContact: "Contact", navPrivacy: "Privacy", relatedTitle: "Related tools",
      print: "Print / Save PDF",
      privacy: "Everything is generated in your browser and never uploaded. Print at “Actual size / 100%”, not “Fit to page”, so grid sizes stay exact.",
      name: "Name", date: "Date", className: "Class",
      fontLabel: "Font", fontDefault: "Default (system)", fontLoadLocal: "Load all local fonts", fontLoading: "Loading...", fontManual: "Type a font name", fontWeight: "Weight", fontLight: "Light", fontNormal: "Regular", fontBold: "Bold", fontUnsupported: "This browser cannot list local fonts (Chrome/Edge can). Use a preset or type a font name.", fontDenied: "Font access was not granted. Use a preset or type a font name.", fontLoaded: "Local fonts loaded — pick one from the list.", fontLocalGroup: "Local fonts", fontPresetGroup: "Presets",
      navLabel: "Main navigation", navMenu: "Menu", previewLabel: "Print preview", zoomFit: "Fit width", ledeMore: "Read more", ledeLess: "Show less",
      shareLink: "Copy share link", shareCopied: "Link copied — ready to share.", shareFailed: "Copy failed. Please copy the URL from the address bar.",
      configLink: "Copy settings link", inkSaver: "Ink saver (B&W)",
      shareTooLong: "Link copied, but some long settings were left out.",
      notesTitle: "Notes", weekCol: "W",
      footerNote: "Free · No sign-up · No watermark. Always confirm holidays against official announcements.", sisterSite: "Sister site: TestNihongo", jlptTest: "Studying for the JLPT? Test your level free →"
    }
  };

  function urlLang() {
    var m = (window.location.pathname || "").match(/(?:^|\/)(zh|ja|en)(?:\/|$)/);
    return m ? m[1] : null;
  }

  function currentLang() {
    var fromUrl = urlLang();
    if (fromUrl && DICT[fromUrl]) return fromUrl;
    try {
      var saved = localStorage.getItem("pt-lang");
      if (saved && DICT[saved]) return saved;
    } catch (e) { /* file:// may restrict storage in some browsers */ }
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("ja") === 0) return "ja";
    if (nav.indexOf("zh") === 0) return "zh";
    return "en";
  }

  /* Static page text translations, keyed by exact source text.
     Static HTML keeps the source language for crawlers; JS swaps on
     language change. Generated by docs/i18n-parts merge. */
  var TEXT_I18N = {"标准":{"zh":"标准","ja":"標準","en":"Standard"},"省墨（黑白）":{"zh":"省墨（黑白）","ja":"省インク（白黒）","en":"Ink-saver (B&W)"},"例：周末采购":{"zh":"例：周末采购","ja":"例：週末の買い物","en":"e.g. Weekend shopping"},"例：# 蔬菜水果（换行）苹果|6个":{"zh":"例：# 蔬菜水果（换行）苹果|6个","ja":"例：# 野菜・果物（改行）りんご|6個","en":"e.g. # Produce (new line) Apples|6"},"改动会自动记在这台设备的浏览器里；清空内容可打印空白清单手写。":{"zh":"改动会自动记在这台设备的浏览器里；清空内容可打印空白清单手写。","ja":"変更はこの端末のブラウザに保存されます。空にすると空白リストを印刷して手書きできます。","en":"Changes are saved in this browser. Clear the list to print a blank sheet for handwriting."},"清单打印模板免费｜购物清单・旅行打包清单・开学物品清单生成器・チェックリスト印刷・Printable Checklist Maker":{"zh":"清单打印模板免费｜购物清单・旅行打包清单・开学物品清单生成器・チェックリスト印刷・Printable Checklist Maker","ja":"チェックリスト印刷テンプレート無料｜買い物・旅行持ち物・入学準備チェックリスト作成","en":"Free Printable Checklist Maker | Shopping, Packing & School Supplies Lists"},"清单生成器（购物・旅行打包・开学物品・每日携带）":{"zh":"清单生成器（购物・旅行打包・开学物品・每日携带）","ja":"チェックリスト作成（買い物・旅行・入学準備・毎日の持ち物）","en":"Checklist Maker (Shopping, Packing, School & Daily Carry)"},"购物、旅行打包、开学准备、每天出门前——四种场景预设已填好大半，删掉不需要的、补上自己家的，打印出来一项项勾。# 开头是分组，| 后面是备注；可按家人一人打一份，长清单自动分页，免费免注册。":{"zh":"购物、旅行打包、开学准备、每天出门前——四种场景预设已填好大半，删掉不需要的、补上自己家的，打印出来一项项勾。# 开头是分组，| 后面是备注；可按家人一人打一份，长清单自动分页，免费免注册。","ja":"買い物、旅行の荷造り、入学準備、毎朝の出発前——4種類のプリセットは8割ほど入力済み。不要な項目を消して自宅用に足し、印刷して一つずつチェック。# でグループ、| のあとが備考。人数分印刷でき、長いリストは自動改ページ。無料・登録不要。","en":"Shopping, packing for a trip, school prep, heading out the door — four presets come pre-filled about 80%: delete what you do not need, add your own, print and tick items off. # starts a group, | adds a note. Print one copy per person; long lists page automatically. Free, no sign-up."},"清单场景预设":{"zh":"清单场景预设","ja":"チェックリストの場面","en":"Checklist scene"},"购物清单（超市采购）":{"zh":"购物清单（超市采购）","ja":"買い物リスト（スーパー）","en":"Shopping list (groceries)"},"旅行打包清单":{"zh":"旅行打包清单","ja":"旅行持ち物チェックリスト","en":"Travel packing checklist"},"开学・入园物品清单":{"zh":"开学・入园物品清单","ja":"入学・入園準備チェックリスト","en":"School & kindergarten supplies"},"每日携带物品清单":{"zh":"每日携带物品清单","ja":"毎日の持ち物チェック","en":"Daily carry checklist"},"清单标题（留空用预设标题）":{"zh":"清单标题（留空用预设标题）","ja":"タイトル（空欄でプリセット名）","en":"Title (blank = preset title)"},"清单内容（一行一项，最多200项；# 开头是分组，| 后面是备注）":{"zh":"清单内容（一行一项，最多200项；# 开头是分组，| 后面是备注）","ja":"項目（1行1項目・最大200、# がグループ、| のあとが備考）","en":"Items (one per line, max 200; # = group, | = note)"},"排版列数":{"zh":"排版列数","ja":"列数","en":"Columns"},"单列（一页约26行）":{"zh":"单列（一页约26行）","ja":"1列（1ページ約26行）","en":"One column (~26 rows/page)"},"双列（项目多时一页看完）":{"zh":"双列（项目多时一页看完）","ja":"2列（項目が多いとき1ページに）","en":"Two columns (fits more per page)"},"行高字号":{"zh":"行高字号","ja":"行の高さ・文字サイズ","en":"Row height & font size"},"大字（孩子自己勾）":{"zh":"大字（孩子自己勾）","ja":"大きな文字（子どもが自分でチェック）","en":"Large print (kids tick themselves)"},"打几份":{"zh":"打几份","ja":"何部印刷","en":"Copies"},"1 份":{"zh":"1 份","ja":"1 部","en":"1 copy"},"2 份（每人一份）":{"zh":"2 份（每人一份）","ja":"2 部（1人1枚）","en":"2 copies (one per person)"},"3 份（每人一份）":{"zh":"3 份（每人一份）","ja":"3 部（1人1枚）","en":"3 copies (one per person)"},"4 份（每人一份）":{"zh":"4 份（每人一份）","ja":"4 部（1人1枚）","en":"4 copies (one per person)"},"末尾空白行":{"zh":"末尾空白行","ja":"末尾の空欄行","en":"Blank rows at the end"},"不要":{"zh":"不要","ja":"なし","en":"None"},"4 行（手写补充）":{"zh":"4 行（手写补充）","ja":"4 行（手書き用）","en":"4 rows (handwrite additions)"},"8 行（手写补充）":{"zh":"8 行（手写补充）","ja":"8 行（手書き用）","en":"8 rows (handwrite additions)"},"12 行（手写补充）":{"zh":"12 行（手写补充）","ja":"12 行（手書き用）","en":"12 rows (handwrite additions)"},"分组彩色":{"zh":"分组彩色","ja":"グループ別カラー","en":"Colour by group"},"直接改上面的内容，预览立刻更新；清空内容会生成一页空白勾选清单，可以打印后手写。改动会自动记在这台设备的浏览器里。":{"zh":"直接改上面的内容，预览立刻更新；清空内容会生成一页空白勾选清单，可以打印后手写。改动会自动记在这台设备的浏览器里。","ja":"上の内容を書き換えるとプレビューがすぐ更新されます。空にすると空白のチェックリストになり、印刷して手書きできます。変更はこの端末のブラウザに保存されます。","en":"Edit above and the preview updates instantly. Clear the list for a blank tick-box sheet to handwrite after printing. Changes are saved in this browser."},"清单怎么分组？备注怎么写？":{"zh":"清单怎么分组？备注怎么写？","ja":"グループ分けと備考の書き方は？","en":"How do groups and notes work?"},"列表里一行就是一项，前面会自动加勾选框。以 # 开头的行是分组标题，如「# 蔬菜水果」；用竖线 | 可以在右边加小字备注，如「牛奶|2盒」「护照|随身带」。最多200项，长清单会自动分页，不会裁切。":{"zh":"列表里一行就是一项，前面会自动加勾选框。以 # 开头的行是分组标题，如「# 蔬菜水果」；用竖线 | 可以在右边加小字备注，如「牛奶|2盒」「护照|随身带」。最多200项，长清单会自动分页，不会裁切。","ja":"1行が1項目で、前にチェックボックスが付きます。# で始まる行がグループ見出し（例「# 野菜・果物」）、縦線 | のあとが右側の小さい備考です（例「牛乳|2本」「パスポート|手荷物」）。最大200項目、長いリストは自動で改ページし、切れることはありません。","en":"One line makes one item with a tick box. Lines starting with # are group headings (e.g. “# Produce”); text after a vertical bar | becomes a small note on the right (e.g. “Milk|2 cartons”, “Passport|carry-on”). Up to 200 items; long lists page automatically and are never clipped."},"旅行打包清单能按家人一人一份吗？":{"zh":"旅行打包清单能按家人一人一份吗？","ja":"旅行チェックリストを家族分印刷できますか？","en":"Can I print one packing list per family member?"},"可以。「打几份」选2、3或4份，每份都是完整清单并带姓名填写线，打印后每人拿一份自己勾。开学物品、每日携带物品也可以这样分给每个孩子。":{"zh":"可以。「打几份」选2、3或4份，每份都是完整清单并带姓名填写线，打印后每人拿一份自己勾。开学物品、每日携带物品也可以这样分给每个孩子。","ja":"できます。「何部印刷」で2・3・4部を選ぶと、名前記入欄つきの完全なリストが人数分出ます。入学準備や毎日の持ち物も子どもごとに分けられます。","en":"Yes. Choose 2, 3 or 4 copies and each is a complete checklist with a name line, so everyone ticks their own. The same works for school supplies and daily carry lists per child."},"一页能打多少项？单列和双列怎么选？":{"zh":"一页能打多少项？单列和双列怎么选？","ja":"1ページに何項目入りますか？1列と2列の選び方は？","en":"How many items fit per page? One column or two?"},"A4标准行高单列一页约26行、双列约54项；大字版行高更大，适合孩子自己勾。项目少、要贴冰箱慢慢勾选选单列；购物、打包这种项目多的选双列，一页看完。Letter纸略短，每页行数少一点，生成器会自动分页。":{"zh":"A4标准行高单列一页约26行、双列约54项；大字版行高更大，适合孩子自己勾。项目少、要贴冰箱慢慢勾选选单列；购物、打包这种项目多的选双列，一页看完。Letter纸略短，每页行数少一点，生成器会自动分页。","ja":"A4・標準行では1列で1ページ約26行、2列で約54項目。大きな文字は行が高く、お子さんが自分でチェックするのに向きます。項目が少ない・冷蔵庫に貼るなら1列、買い物や荷造りのように多いなら2列がおすすめです。Letterは少し短い分、自動で改ページします。","en":"On A4 with standard rows, one column fits about 26 rows per page and two columns about 54 items; large-print rows are taller for kids ticking items themselves. Choose one column for short fridge lists, two columns for shopping and packing. Letter is slightly shorter and pages automatically."},"清空列表会生成一页带勾选框的空白清单，可以打印后手写。所有内容只在你的浏览器里生成并保存在本机，不上传服务器。":{"zh":"清空列表会生成一页带勾选框的空白清单，可以打印后手写。所有内容只在你的浏览器里生成并保存在本机，不上传服务器。","ja":"空にするとチェックボックス付きの空白リストになり、印刷して手書きできます。内容はすべてブラウザ内で生成・保存され、サーバーには送信されません。","en":"Clearing the list gives a blank tick-box sheet to handwrite after printing. Everything is generated and saved only in your browser, never uploaded."},"Little Paper Print · Small Pages. Big Discoveries.":{"zh":"Little Paper Print · Small Pages. Big Discoveries.","ja":"Little Paper Print · Small Pages. Big Discoveries.","en":"Little Paper Print · Small Pages. Big Discoveries."},"田字格打印":{"zh": "田字格打印", "ja": "田字格（漢字マス）", "en": "Hanzi grid"},"免费 · 免注册 · 无水印 · 浏览器本地生成":{"zh": "免费 · 免注册 · 无水印 · 浏览器本地生成", "ja": "無料・登録不要・透かしなし・ブラウザ内生成", "en": "Free · No sign-up · No watermark · In-browser"},"姓名描红":{"zh": "姓名描红", "ja": "名前なぞり書き", "en": "Name tracing"},"2027 节假日日历":{"zh": "2027 节假日日历", "ja": "2027 祝日カレンダー", "en": "2027 holiday calendar"},"日语假名练习":{"zh": "日语假名练习", "ja": "ひらがな練習", "en": "Kana practice"},"姓名描红 Name Tracing":{"zh":"姓名描红","ja":"名前なぞり書き","en":"Name tracing"},"2027 日历・祝日・调休":{"zh":"2027 日历・祝日・调休","ja":"2027カレンダー・祝日・調休","en":"2027 calendar · holidays · make-up workdays"},"ひらがな練習":{"zh":"日语假名练习","ja":"ひらがな練習","en":"Hiragana practice"},"2027 节假日日历生成器":{"zh":"2027 节假日日历生成器","ja":"2027年 祝日カレンダー作成","en":"2027 Holiday Calendar Maker"},"2027 祝日カレンダー印刷 / 2027 Printable Calendar with Holidays":{"zh":"2027 祝日カレンダー印刷 / 2027 Printable Calendar with Holidays","ja":"2027 祝日カレンダー印刷 / 2027 Printable Calendar with Holidays","en":"2027 祝日カレンダー印刷 / 2027 Printable Calendar with Holidays"},"2027 年日历现在就能打印：日本 2027 祝日（含振替休日・国民の休日）、中国 2027 法定节假日与调休安排、台湾 2027 行事曆（國定假日與補假）、美国 2027 联邦假日，选地区即生成整年月历。日本与美国按法规规则计算、任意年份可用；中国调休、台湾補假按官方公布逐年录入（已含 2026、2027 年）。还可以把家人生日、纪念日写进日历格子里。":{"zh":"2027 年日历现在就能打印：日本 2027 祝日（含振替休日・国民の休日）、中国 2027 法定节假日与调休安排、台湾 2027 行事曆（國定假日與補假）、美国 2027 联邦假日，选地区即生成整年月历。日本与美国按法规规则计算、任意年份可用；中国调休、台湾補假按官方公布逐年录入（已含 2026、2027 年）。还可以把家人生日、纪念日写进日历格子里。","ja":"2027年のカレンダーが今すぐ印刷できます。日本の2027年祝日（振替休日・国民の休日入り）、中国の2027年法定休日と調休、台湾の2027年行事曆（國定假日・補假）、アメリカの2027年連邦祝日に対応し、国を選ぶだけで1年分の月間カレンダーを作成できます。日本とアメリカは法令のルールで計算するため何年でも使え、中国の調休と台湾の補假は公式発表に基づき年ごとに入力しています（2026年・2027年分あり）。家族の誕生日や記念日をカレンダーに入れることもできます。","en":"Print your 2027 calendar now: Japan's 2027 national holidays (including substitute holidays), China's 2027 statutory holidays and make-up workdays, Taiwan's 2027 holidays and make-up days off, and US federal holidays for 2027 — pick a region to generate a full year of monthly calendars. Japan and the US are calculated from the legal rules for any year; China's make-up workdays and Taiwan's make-up days off are entered year by year from official announcements (2026 and 2027 included). You can also add family birthdays and anniversaries."},"年份 Year":{"zh":"年份","ja":"年","en":"Year"},"起始月 Start month":{"zh":"起始月","ja":"開始月","en":"Start month"},"月数 Months":{"zh":"月数","ja":"月数","en":"Months"},"1 个月":{"zh":"1 个月","ja":"1か月","en":"1 month"},"12 个月（整年）":{"zh":"12 个月（整年）","ja":"12か月（1年分）","en":"12 months (full year)"},"节假日地区 Holidays":{"zh":"节假日地区","ja":"祝日の国・地域","en":"Holidays"},"🇯🇵 日本（祝日）":{"zh":"🇯🇵 日本（祝日）","ja":"🇯🇵 日本（祝日）","en":"🇯🇵 Japan (national holidays)"},"🇨🇳 中国（法定+调休）":{"zh":"🇨🇳 中国（法定+调休）","ja":"🇨🇳 中国（法定休日＋調休）","en":"🇨🇳 China (statutory + make-up workdays)"},"🇹🇼 台湾（國定假日+補假）":{"zh":"🇹🇼 台湾（國定假日+補假）","ja":"🇹🇼 台湾（國定假日＋補假）","en":"🇹🇼 Taiwan (national holidays + make-up days off)"},"🇺🇸 United States (federal)":{"zh":"🇺🇸 美国（联邦假日）","ja":"🇺🇸 アメリカ（連邦祝日）","en":"🇺🇸 United States (federal)"},"无 / None":{"zh":"无","ja":"なし","en":"None"},"每周起始 Week starts":{"zh":"每周起始","ja":"週の始まり","en":"Week starts"},"周一 Mon":{"zh":"周一","ja":"月曜始まり","en":"Mon"},"周日 Sun":{"zh":"周日","ja":"日曜始まり","en":"Sun"},"纸张 Paper":{"zh":"纸张","ja":"用紙","en":"Paper"},"方向 Orientation":{"zh":"方向","ja":"向き","en":"Orientation"},"横版 Landscape":{"zh":"横版","ja":"横向き","en":"Landscape"},"竖版 Portrait":{"zh":"竖版","ja":"縦向き","en":"Portrait"},"显示假日名称":{"zh":"显示假日名称","ja":"祝日名を表示","en":"Show holiday names"},"周末底色":{"zh":"周末底色","ja":"土日に色をつける","en":"Shade weekends"},"自定义日期（每行一个：2027-03-14 妈妈生日，或 03-14 妈妈生日 表示每年）":{"zh":"自定义日期（每行一个：2027-03-14 妈妈生日，或 03-14 妈妈生日 表示每年）","ja":"カスタム日付（1行に1件：2027-03-14 ママの誕生日、または毎年なら 03-14 ママの誕生日）","en":"Custom dates (one per line: 2027-03-14 Mom's birthday, or 03-14 Mom's birthday for every year)"},"03-14 妈妈生日\n2027-04-03 入园式":{"zh":"03-14 妈妈生日\n2027-04-03 入园式","ja":"03-14 ママの誕生日\n2027-04-03 入園式","en":"03-14 Mom's birthday\n2027-04-03 First day of kindergarten"},"使用说明":{"zh":"使用说明","ja":"使い方","en":"How to use"},"设置好年份、地区和版式后预览会自动更新，点「打印 / 保存 PDF」即可。12 个月模式下每个月一页，适合贴墙或装订成家庭日历；也可以从任意月份开始生成 12 个月，做学年日历（日本 4 月起始、欧美 9 月起始）。自定义日期支持两种写法：":{"zh":"设置好年份、地区和版式后预览会自动更新，点「打印 / 保存 PDF」即可。12 个月模式下每个月一页，适合贴墙或装订成家庭日历；也可以从任意月份开始生成 12 个月，做学年日历（日本 4 月起始、欧美 9 月起始）。自定义日期支持两种写法：","ja":"年・国・レイアウトを設定するとプレビューが自動で更新されます。「印刷 / PDF保存」を押してください。12か月モードでは1か月が1ページになり、壁に貼ったり家族カレンダーとして綴じたりできます。任意の月から12か月分を作って学年カレンダーにもできます（日本は4月始まり、欧米は9月始まり）。カスタム日付の書き方は2種類あります：","en":"Set the year, region and layout and the preview updates automatically — then tap “Print / Save PDF”. In 12-month mode each month gets its own page, ready to pin on the wall or bind as a family calendar; you can also start from any month to make a school-year calendar (April start in Japan, September in the West). Custom dates support two formats:"},"YYYY-MM-DD 名称":{"zh":"YYYY-MM-DD 名称","ja":"YYYY-MM-DD 名前","en":"YYYY-MM-DD name"},"只出现一次，":{"zh":"只出现一次，","ja":"は1回だけ表示され、","en":"appears once, while"},"MM-DD 名称":{"zh":"MM-DD 名称","ja":"MM-DD 名前","en":"MM-DD name"},"每年重复，生日和纪念日用后者。":{"zh":"每年重复，生日和纪念日用后者。","ja":"は毎年繰り返されます。誕生日や記念日には後者を使ってください。","en":"repeats every year — use the second for birthdays and anniversaries."},"2027 年各地区假日要点":{"zh":"2027 年各地区假日要点","ja":"2027年 各国の祝日のポイント","en":"2027 holiday highlights by region"},"日本 2027 祝日":{"zh":"日本 2027 祝日","ja":"日本 2027年祝日","en":"Japan holidays 2027"},"：按国民の祝日法规则生成，振替休日与国民の休日自动标注，周一或周日起始可选，适合做 2027 カレンダー印刷的家庭版与学年版（4 月起始）。2027 年祝日 16 日＋振替休日 1 日、3 連休 6 回、GW 5 連休与有給攻略见":{"zh":"：按国民の祝日法规则生成，振替休日与国民の休日自动标注，周一或周日起始可选，适合做 2027 カレンダー印刷的家庭版与学年版（4 月起始）。2027 年祝日 16 日＋振替休日 1 日、3 連休 6 回、GW 5 連休与有給攻略见","ja":"：国民の祝日法のルールで生成し、振替休日と国民の休日を自動表示。月曜始まり・日曜始まりを選べ、家庭用にも4月始まりの学年用にも使えます。2027年は祝日16日＋振替休日1日、3連休6回、GW5連休と有給攻略は","en":": generated from the National Holidays Act rules, with substitute holidays and citizens' holidays marked automatically; Monday or Sunday week start, for family or April-start school-year calendars. For 2027's 16 holidays plus 1 substitute holiday, six 3-day weekends, the 5-day Golden Week and leave tips, see"},"2027年カレンダー祝日入り・連休一覧专页":{"zh":"2027日本祝日・連休一览专页","ja":"2027年カレンダー祝日入り・連休一覧ページ","en":"Japan 2027 holidays & long weekends page"},"中国 2027 调休":{"zh":"中国 2027 调休","ja":"中国 2027年 調休","en":"China make-up workdays 2027"},"：已按国务院办公厅公布安排录入，春节 2 月 5–13 日连休 9 天（1 月 31 日、2 月 14 日调休上班），端午（6 月 9 日）与中秋（9 月 15 日）各放 1 天不调休，放假标「休」、上班标「班」。放假调休一览与拼假攻略（春节9天请4休13、国庆请1休8等）见":{"zh":"：已按国务院办公厅公布安排录入，春节 2 月 5–13 日连休 9 天（1 月 31 日、2 月 14 日调休上班），端午（6 月 9 日）与中秋（9 月 15 日）各放 1 天不调休，放假标「休」、上班标「班」。放假调休一览与拼假攻略（春节9天请4休13、国庆请1休8等）见","ja":"：国務院弁公庁の発表どおりに入力済み。春節は2月5〜13日の9連休（1月31日・2月14日は振替出勤）、端午節（6月9日）と中秋節（9月15日）は各1日で振替出勤なし。休日は「休」、振替出勤日は「班」と表示します。休日・振替出勤の一覧と有給攻略（春節は有給4日で13連休、国慶節は有給1日で8連休など）は","en":": entered from the State Council General Office announcement. Spring Festival runs Feb 5–13 (9 days; make-up workdays on Jan 31 and Feb 14), Dragon Boat Festival (Jun 9) and Mid-Autumn Festival (Sep 15) are 1 day each with no make-up workday. Days off are marked 休 and make-up workdays 班. For the full list and leave hacks (4 days off for a 13-day Spring Festival break, 1 day for 8 days at National Day), see"},"2027放假安排・调休・拼假攻略专页":{"zh":"2027放假安排・调休・拼假攻略专页","ja":"2027年中国祝日・調休・有給攻略ページ","en":"China 2027 holidays, make-up workdays & leave hacks page"},"台湾 2027 行事曆":{"zh":"台湾 2027 行事曆","ja":"台湾 2027年行事曆","en":"Taiwan calendar 2027"},"：國定假日與補假已录入，2027 年无補班日。連假一覽与請假攻略（春節7天、請2休11等）见":{"zh":"：國定假日與補假已录入，2027 年无補班日。連假一覽与請假攻略（春節7天、請2休11等）见","ja":"：國定假日と補假を入力済みで、2027年は補班（振替出勤）がありません。連休一覧と有給攻略（春節7連休、有給2日で11連休など）は","en":": national holidays and make-up days off are entered, with no make-up workdays in 2027. For long weekends and leave hacks (7-day Lunar New Year, 2 days off for 11 days), see"},"2027行事曆連假・請假攻略专页":{"zh":"2027台湾行事曆連假・請假攻略专页","ja":"2027台湾カレンダー連休・有給攻略ページ","en":"Taiwan 2027 long weekends & leave hacks page"},"US holidays 2027":{"zh":"美国 2027 联邦假日","ja":"アメリカ 2027年連邦祝日","en":"US holidays 2027"},"：11 个联邦假日按法规计算，observed 日自动标注，A4 与 Letter 均可打印。":{"zh":"：11 个联邦假日按法规计算，observed 日自动标注，A4 与 Letter 均可打印。","ja":"：11の連邦祝日を法令のルールで計算し、observed（振替）日も自動表示。A4・Letterどちらでも印刷できます。","en":": 11 federal holidays calculated from the legal rules, with observed days marked automatically; printable on A4 or Letter."},"各地区假日说明":{"zh":"各地区假日说明","ja":"各国の祝日について","en":"About holidays in each region"},"🇯🇵 日本":{"zh":"🇯🇵 日本","ja":"🇯🇵 日本","en":"🇯🇵 Japan"},"按《国民の祝日に関する法律》规则计算：固定日期、Happy Monday（成人の日、海の日、敬老の日、スポーツの日）、春分・秋分（天文近似值，官方在前一年 2 月的官报中正式公布），并自动处理振替休日（祝日逢周日顺延）和国民の休日（被两个祝日夹住的平日）。":{"zh":"按《国民の祝日に関する法律》规则计算：固定日期、Happy Monday（成人の日、海の日、敬老の日、スポーツの日）、春分・秋分（天文近似值，官方在前一年 2 月的官报中正式公布），并自动处理振替休日（祝日逢周日顺延）和国民の休日（被两个祝日夹住的平日）。","ja":"「国民の祝日に関する法律」のルールで計算します：固定日、ハッピーマンデー（成人の日・海の日・敬老の日・スポーツの日）、春分・秋分（天文計算による近似値で、正式には前年2月の官報で公表）。振替休日（祝日が日曜のとき翌平日が休み）と国民の休日（祝日に挟まれた平日）も自動で処理します。","en":"Calculated from the National Holidays Act: fixed dates, Happy Mondays (Coming of Age Day, Marine Day, Respect for the Aged Day, Sports Day), and the equinoxes (astronomical approximations, officially published in the gazette the previous February), with substitute holidays and citizens' holidays handled automatically."},"🇨🇳 中国":{"zh":"🇨🇳 中国","ja":"🇨🇳 中国","en":"🇨🇳 China"},"按国务院办公厅每年公布的放假调休安排标注：放假日标红色「休」，调休上班日标「班」。目前已录入 2026 年（国办发明电〔2025〕7号）和 2027 年（国办发明电〔2026〕10号，春节 2 月 5–13 日连休 9 天、端午和中秋各放 1 天不调休）。未公布年份不会猜测标注。":{"zh":"按国务院办公厅每年公布的放假调休安排标注：放假日标红色「休」，调休上班日标「班」。目前已录入 2026 年（国办发明电〔2025〕7号）和 2027 年（国办发明电〔2026〕10号，春节 2 月 5–13 日连休 9 天、端午和中秋各放 1 天不调休）。未公布年份不会猜测标注。","ja":"国務院弁公庁が毎年発表する休日・振替出勤の発表どおりに表示します。休日は赤い「休」、振替出勤日は「班」です。現在2026年分（国办发明电〔2025〕7号）と2027年分（国办发明电〔2026〕10号、春節2月5〜13日の9連休、端午・中秋は各1日で振替出勤なし）を入力済み。未発表の年は推測で表示しません。","en":"Marked from the State Council General Office's annual holiday announcement: days off get a red 休, make-up workdays 班. 2026 and 2027 are entered (Spring Festival Feb 5–13, 9 days; Dragon Boat and Mid-Autumn 1 day each, no make-up workday). Unannounced years are never guessed."},"🇹🇼 台湾":{"zh":"🇹🇼 台湾","ja":"🇹🇼 台湾","en":"🇹🇼 Taiwan"},"按行政院人事行政總處「政府行政機關辦公日曆表」标注國定假日与補假（假日逢周末时在平日补放）。2026、2027 年均无補班日。民间企业与学校的实际放假可能与行政机关不同，请以各单位公告为准。":{"zh":"按行政院人事行政總處「政府行政機關辦公日曆表」标注國定假日与補假（假日逢周末时在平日补放）。2026、2027 年均无補班日。民间企业与学校的实际放假可能与行政机关不同，请以各单位公告为准。","ja":"行政院人事行政總處「政府行政機關辦公日曆表」に基づき國定假日と補假（祝日が週末に当たるとき平日に振り替える休み）を表示します。2026年・2027年とも補班（振替出勤）はありません。民間企業や学校の実際の休みは行政機関と異なる場合があるため、各団体の発表をご確認ください。","en":"National holidays and make-up days off follow the official government office calendar. There are no make-up workdays in 2026 or 2027. Private companies and schools may differ — check their own announcements."},"🇺🇸 United States":{"zh":"🇺🇸 美国","ja":"🇺🇸 アメリカ","en":"🇺🇸 United States"},"11 个联邦假日按法规规则计算（5 U.S.C. §6103），固定日期假日逢周六/周日时额外标注 observed 日。各州假日不在此列。":{"zh":"11 个联邦假日按法规规则计算（5 U.S.C. §6103），固定日期假日逢周六/周日时额外标注 observed 日。各州假日不在此列。","ja":"11の連邦祝日を法令（5 U.S.C. §6103）のルールで計算し、固定日の祝日が土日に当たるときはobserved日も表示します。州の祝日は含みません。","en":"11 federal holidays calculated from the statutory rules (5 U.S.C. §6103), with observed days marked when a fixed-date holiday falls on a weekend. State holidays are not included."},"常见问题 FAQ":{"zh":"常见问题 FAQ","ja":"よくある質問 FAQ","en":"Frequently asked questions (FAQ)"},"为什么某一年中国/台湾日历上没有假日标注？":{"zh":"为什么某一年中国/台湾日历上没有假日标注？","ja":"ある年の中国・台湾カレンダーに祝日が表示されないのはなぜ？","en":"Why are there no holidays marked for China/Taiwan in some years?"},"调休和補班安排每年由官方公布，我们只录入已公布的年份，绝不猜测。公布后会更新数据；在此之前你可以把假期写进「自定义日期」。":{"zh":"调休和補班安排每年由官方公布，我们只录入已公布的年份，绝不猜测。公布后会更新数据；在此之前你可以把假期写进「自定义日期」。","ja":"調休・補班の発表は毎年公式に発表されるため、発表済みの年だけを入力し、推測はしません。発表後にデータを更新します。それまでは「カスタム日付」に休みを書き込むことができます。","en":"Make-up workday arrangements are announced officially each year, so we only enter announced years and never guess. Data is updated after each announcement; until then, add your days off under “Custom dates”."},"打印出来格子太小/被裁掉怎么办？":{"zh":"打印出来格子太小/被裁掉怎么办？","ja":"印刷するとマスが小さい／切れてしまう場合は？","en":"What if the printed cells are too small or cut off?"},"打印对话框里纸张选与设置一致的 A4 或 Letter，缩放选「实际大小 / 100%」，边距选默认。横版月历格子最大，适合手写安排。":{"zh":"打印对话框里纸张选与设置一致的 A4 或 Letter，缩放选「实际大小 / 100%」，边距选默认。横版月历格子最大，适合手写安排。","ja":"印刷ダイアログで用紙を設定と同じA4またはLetterにし、拡大縮小は「実際のサイズ / 100%」、余白はデフォルトを選んでください。横向きの月間カレンダーがいちばんマスが大きく、手書きの予定に便利です。","en":"In the print dialog, choose the same paper size as your setting (A4 or Letter), set scale to “Actual size / 100%” and margins to default. Landscape monthly calendars have the largest cells for handwriting plans."},"可以做学年日历吗？":{"zh":"可以做学年日历吗？","ja":"学年カレンダーは作れますか？","en":"Can I make a school-year calendar?"},"可以。起始月选 4 月（日本学年）或 9 月（欧美学年）、月数选 12，就会生成跨年的 12 个月，假日自动按各自年份计算。":{"zh":"可以。起始月选 4 月（日本学年）或 9 月（欧美学年）、月数选 12，就会生成跨年的 12 个月，假日自动按各自年份计算。","ja":"できます。開始月を4月（日本の学年）または9月（欧米の学年）、月数を12にすると、年をまたぐ12か月分を作成し、祝日はそれぞれの年で自動計算されます。","en":"Yes. Set the start month to April (Japanese school year) or September (Western school year) and months to 12; holidays are calculated for each year automatically."},"我的生日等自定义日期会被上传吗？":{"zh":"我的生日等自定义日期会被上传吗？","ja":"誕生日などのカスタム日付はアップロードされますか？","en":"Are my custom dates like birthdays uploaded?"},"不会。所有生成都在浏览器本地完成，刷新页面即消失。":{"zh":"不会。所有生成都在浏览器本地完成，刷新页面即消失。","ja":"されません。すべてブラウザ内で生成され、ページを更新すると消えます。","en":"No. Everything is generated locally in your browser and disappears when you refresh."},"2027年カレンダー祝日・連休一覧":{"zh":"2027日本祝日・連休一览","ja":"2027年カレンダー祝日・連休一覧","en":"Japan holidays & long weekends 2027"},"2027行事曆連假・請假攻略":{"zh":"2027台湾行事曆連假・請假攻略","ja":"2027台湾カレンダー連休・有給攻略","en":"Taiwan long weekends & leave hacks 2027"},"2027放假安排・调休・拼假攻略":{"zh":"2027放假安排・调休・拼假攻略","ja":"2027年中国祝日・調休・有給攻略","en":"China holidays, make-up workdays & leave hacks 2027"},"2027放假安排・调休一览・拼假攻略":{"zh":"2027放假安排・调休一览・拼假攻略","ja":"2027年中国祝日・調休一覧・有給攻略","en":"China holidays 2027: make-up workdays & leave hacks"},"2027年中国法定节假日共7个：":{"zh":"2027年中国法定节假日共7个：","ja":"2027年の中国の法定休日は7つ：","en":"China has 7 statutory holidays in 2027:"},"春节连休9天":{"zh":"春节连休9天","ja":"春節は9連休","en":"Spring Festival: 9 days off"},"（2/5–2/13）、国庆7天、劳动节5天，端午和中秋各放1天不调休。全年调休上班共":{"zh":"（2/5–2/13）、国庆7天、劳动节5天，端午和中秋各放1天不调休。全年调休上班共","ja":"（2/5〜2/13）、国慶節7日、労働節5日、端午節と中秋節は各1日で振替出勤なし。振替出勤は年間","en":" (Feb 5–13), National Day 7 days, Labour Day 5 days, and Dragon Boat Festival and Mid-Autumn Festival 1 day each with no make-up workday. Make-up workdays total "},"，连同周末全年休息":{"zh":"，连同周末全年休息","ja":"、週末と合わせて年間の休みは","en":", for a yearly total of "},"。拼假最划算的是春节请4天休13天、国庆请1天休8天。数据依国务院办公厅国办发明电〔2026〕10号（2026年11月5日公布）录入。":{"zh":"。拼假最划算的是春节请4天休13天、国庆请1天休8天。数据依国务院办公厅国办发明电〔2026〕10号（2026年11月5日公布）录入。","ja":"。有給攻略でいちばんお得なのは春節（有給4日で13連休）と国慶節（有給1日で8連休）です。データは国務院弁公庁の発表（国办发明电〔2026〕10号、2026年11月5日公表）に基づきます。","en":" days off including weekends. The best leave hacks are Spring Festival (4 days off for 13) and National Day (1 day off for 8). Data follows the State Council General Office announcement of Nov 5, 2026."},"生成2027日历免费打印（带调休「休/班」标注）":{"zh":"生成2027日历免费打印（带调休「休/班」标注）","ja":"2027年カレンダーを無料印刷（「休/班」表示入り）","en":"Make a free printable 2027 calendar (with 休/班 marks)"},"打印放假调休一览表":{"zh":"打印放假调休一览表","ja":"休日・振替出勤一覧表を印刷","en":"Print the holiday & make-up workday table"},"2027中国放假调休一览（全年休息117天）":{"zh":"2027中国放假调休一览（全年休息117天）","ja":"2027年中国 休日・振替出勤一覧（年間休日117日）","en":"China holidays & make-up workdays 2027 (117 days off)"},"假期":{"zh":"假期","ja":"休日","en":"Holiday"},"放假日期":{"zh":"放假日期","ja":"休みの日付","en":"Dates off"},"天数":{"zh":"天数","ja":"日数","en":"Days"},"调休上班":{"zh":"调休上班","ja":"振替出勤","en":"Make-up workday"},"元旦":{"zh":"元旦","ja":"元日","en":"New Year's Day"},"无":{"zh":"无","ja":"なし","en":"None"},"春节":{"zh":"春节","ja":"春節","en":"Spring Festival"},"清明节":{"zh":"清明节","ja":"清明節","en":"Qingming Festival"},"劳动节":{"zh":"劳动节","ja":"労働節","en":"Labour Day"},"端午节":{"zh":"端午节","ja":"端午節","en":"Dragon Boat Festival"},"无（不调休）":{"zh":"无（不调休）","ja":"なし（振替出勤なし）","en":"None (no make-up workday)"},"中秋节":{"zh":"中秋节","ja":"中秋節","en":"Mid-Autumn Festival"},"国庆节":{"zh":"国庆节","ja":"国慶節","en":"National Day"},"资料来源：国务院办公厅关于2027年部分节假日安排的通知（国办发明电〔2026〕10号）。全年休息117天 = 周末与法定节假日合计扣除5个调休上班日后推导。":{"zh":"资料来源：国务院办公厅关于2027年部分节假日安排的通知（国办发明电〔2026〕10号）。全年休息117天 = 周末与法定节假日合计扣除5个调休上班日后推导。","ja":"出典：国務院弁公庁「2027年の祝日に関する通知」（国办发明电〔2026〕10号）。年間休日117日は、週末と法定休日の合計から振替出勤5日を引いて算出しています。","en":"Source: State Council General Office notice on 2027 holiday arrangements. The 117 days off = weekends plus statutory holidays, minus the 5 make-up workdays."},"2027拼假攻略：请几天、休几天":{"zh":"2027拼假攻略：请几天、休几天","ja":"2027年 有給攻略：何日休めば何連休？","en":"Leave hacks 2027: days off vs. days away"},"拼假的关键是避开调休上班日：春节和国庆的长假前后都被调休日「封口」，只能往一侧拼；劳动节、国庆节请1天就能多休1天，是性价比最高的拼法。":{"zh":"拼假的关键是避开调休上班日：春节和国庆的长假前后都被调休日「封口」，只能往一侧拼；劳动节、国庆节请1天就能多休1天，是性价比最高的拼法。","ja":"コツは振替出勤日を避けること。春節と国慶節の長い休みは前後を振替出勤日に「封じられ」ているため、片側にだけ有給をつなげられます。労働節と国慶節は有給1日で1日延ばせる、いちばん効率のいい組み合わせです。","en":"The key is avoiding make-up workdays: the Spring Festival and National Day breaks are “sealed” by make-up workdays on both sides, so leave can only extend one side. Labour Day and National Day give an extra day for a single day of leave — the best value."},"请假日":{"zh":"请假日","ja":"有給を入れる日","en":"Take off"},"可休":{"zh":"可休","ja":"連休","en":"Days off"},"（1/31、2/14调休上班，前后周末拼不上）":{"zh":"（1/31、2/14调休上班，前后周末拼不上）","ja":"（1/31・2/14は振替出勤のため前後の週末はつなげられません）","en":"(make-up workdays on Jan 31 & Feb 14 block both weekends)"},"清明节（长拼）":{"zh":"清明节（长拼）","ja":"清明節（長め）","en":"Qingming Festival (longer break)"},"劳动节（长拼）":{"zh":"劳动节（长拼）","ja":"労働節（長め）","en":"Labour Day (longer break)"},"（5/8调休上班）":{"zh":"（5/8调休上班）","ja":"（5/8は振替出勤）","en":"(make-up workday May 8)"},"端午节6/9（三）":{"zh":"端午节6/9（三）","ja":"端午節 6/9（水）","en":"Dragon Boat Festival Jun 9 (Wed)"},"中秋节9/15（三）":{"zh":"中秋节9/15（三）","ja":"中秋節 9/15（水）","en":"Mid-Autumn Festival Sep 15 (Wed)"},"（10/9调休上班）":{"zh":"（10/9调休上班）","ja":"（10/9は振替出勤）","en":"(make-up workday Oct 9)"},"国庆节（长拼）":{"zh":"国庆节（长拼）","ja":"国慶節（長め）","en":"National Day (longer break)"},"（9/26调休上班）":{"zh":"（9/26调休上班）","ja":"（9/26は振替出勤）","en":"(make-up workday Sep 26)"},"把2027日历打印出来贴墙上":{"zh":"把2027日历打印出来贴墙上","ja":"2027年カレンダーを印刷して壁に貼ろう","en":"Print the 2027 calendar for your wall"},"用本站":{"zh":"用本站","ja":"当サイトの","en":"Use this site's "},"节假日日历生成器":{"zh":"节假日日历生成器","ja":"祝日カレンダー作成ツール","en":"holiday calendar maker"},"选「中国」地区，即可生成2027年月历或全年日历，放假标「休」、调休上班标「班」，还能加上家人生日和纪念日，A4免费打印、无水印、免注册。同站也支持日本祝日、台湾國定假日與補假、美国联邦假日——在日华人、跨国家庭可以把两边的假期印在同一张日历上对照：日本2027年祝日与连休见":{"zh":"选「中国」地区，即可生成2027年月历或全年日历，放假标「休」、调休上班标「班」，还能加上家人生日和纪念日，A4免费打印、无水印、免注册。同站也支持日本祝日、台湾國定假日與補假、美国联邦假日——在日华人、跨国家庭可以把两边的假期印在同一张日历上对照：日本2027年祝日与连休见","ja":"で「中国」を選ぶだけで、2027年の月間・年間カレンダーを作成できます。休日は「休」、振替出勤は「班」と表示され、家族の誕生日や記念日も追加可能。A4で無料印刷、透かしなし、登録不要です。日本の祝日、台湾の國定假日・補假、アメリカの連邦祝日にも対応しているので、海外在住のご家庭は両国の休みを見比べられます。日本の2027年祝日・連休は","en":", choose China, and generate monthly or full-year 2027 calendars with 休/班 marks plus family birthdays and anniversaries — free A4 printing, no watermark, no sign-up. Japan, Taiwan and US holidays are supported too, so families abroad can compare both countries side by side: see "},"2027日本祝日・連休一覧":{"zh":"2027日本祝日・連休一覧","ja":"2027年 日本の祝日・連休一覧","en":"Japan holidays & long weekends 2027"},"，台湾见":{"zh":"，台湾见","ja":"、台湾は","en":" and for Taiwan, "},"2027年春节放假几天？调休怎么安排？":{"zh":"2027年春节放假几天？调休怎么安排？","ja":"2027年の春節は何連休？振替出勤はいつ？","en":"How long is Spring Festival 2027, and when are the make-up workdays?"},"春节2月5日（周五）至2月13日（周六）连休9天，是2027年最长的假期。1月31日（周日）和2月14日（周日）调休上班，所以长假前后的周末都被调休日占掉，拼假只能请2月1–4日4天、休2月1–13日共13天。":{"zh":"春节2月5日（周五）至2月13日（周六）连休9天，是2027年最长的假期。1月31日（周日）和2月14日（周日）调休上班，所以长假前后的周末都被调休日占掉，拼假只能请2月1–4日4天、休2月1–13日共13天。","ja":"春節は2月5日（金）から2月13日（土）までの9連休で、2027年最長の休みです。1月31日（日）と2月14日（日）が振替出勤のため前後の週末は使えず、有給をつなぐなら2月1〜4日の4日を休んで2月1〜13日の13連休にする方法だけです。","en":"Spring Festival runs Friday Feb 5 to Saturday Feb 13 — 9 days, the longest break of 2027. Jan 31 and Feb 14 (both Sundays) are make-up workdays, so the only way to extend it is taking Feb 1–4 off for 13 days total (Feb 1–13)."},"2027年国庆节怎么拼假最划算？":{"zh":"2027年国庆节怎么拼假最划算？","ja":"2027年の国慶節、有給の使い方は？","en":"What's the best leave hack for National Day 2027?"},"国庆10月1–7日连休7天，9月26日和10月9日调休上班。只请10月8日1天，就能休10月1–8日共8天；想休更长可请9月27–30日4天，休9月27日至10月7日共11天。":{"zh":"国庆10月1–7日连休7天，9月26日和10月9日调休上班。只请10月8日1天，就能休10月1–8日共8天；想休更长可请9月27–30日4天，休9月27日至10月7日共11天。","ja":"国慶節は10月1〜7日の7連休で、9月26日と10月9日が振替出勤です。10月8日の1日だけ有給を入れれば10月1〜8日の8連休に。もっと長くするなら9月27〜30日の4日を休んで、9月27日〜10月7日の11連休にできます。","en":"National Day is Oct 1–7 (7 days), with make-up workdays on Sep 26 and Oct 9. Taking just Oct 8 off gives Oct 1–8 (8 days); taking Sep 27–30 off gives Sep 27–Oct 7 (11 days)."},"2027年端午和中秋为什么只放1天？":{"zh":"2027年端午和中秋为什么只放1天？","ja":"2027年の端午節・中秋節が1日だけなのはなぜ？","en":"Why are Dragon Boat and Mid-Autumn only 1 day in 2027?"},"2027年端午节（6月9日）和中秋节（9月15日）都落在周三，按国务院办公厅安排各放假1天、不调休。请前后各2天年假可以拼成5天小长假。":{"zh":"2027年端午节（6月9日）和中秋节（9月15日）都落在周三，按国务院办公厅安排各放假1天、不调休。请前后各2天年假可以拼成5天小长假。","ja":"2027年の端午節（6月9日）と中秋節（9月15日）はどちらも水曜日で、国務院弁公庁の発表では各1日の休み、振替出勤はありません。前後に有給を2日ずつ入れれば5連休にできます。","en":"Both fall on Wednesdays in 2027 (Jun 9 and Sep 15) and are 1 day each with no make-up workday under the official arrangement. Two days of leave on either side makes a 5-day break."},"全年休息117天怎么算？":{"zh":"全年休息117天怎么算？","ja":"年間休日117日はどう数えた？","en":"How are the 117 days off counted?"},"2027年周末与7个法定节假日放假区间合计后，扣除5个调休上班日（1/31、2/14、5/8、9/26、10/9），休息日共117天。本页天数均由官方放假调休表与2027年日历推导。":{"zh":"2027年周末与7个法定节假日放假区间合计后，扣除5个调休上班日（1/31、2/14、5/8、9/26、10/9），休息日共117天。本页天数均由官方放假调休表与2027年日历推导。","ja":"2027年の週末と7つの法定休日の期間を合計し、振替出勤5日（1/31・2/14・5/8・9/26・10/9）を引くと117日になります。このページの日数は公式の休日表と2027年のカレンダーから算出しています。","en":"Weekends plus the 7 statutory holiday periods, minus the 5 make-up workdays (Jan 31, Feb 14, May 8, Sep 26, Oct 9), gives 117 days. All figures here are derived from the official table and the 2027 calendar."},"数据来源是什么？会更新吗？":{"zh":"数据来源是什么？会更新吗？","ja":"データの出典は？更新されますか？","en":"What's the data source? Will it be updated?"},"依国务院办公厅国办发明电〔2026〕10号（2026年11月5日公布）逐项录入，与本站日历生成器的中国2027年数据一致。若官方后续调整，本站会同步更新；重要出行安排请再以官方公告为准。":{"zh":"依国务院办公厅国办发明电〔2026〕10号（2026年11月5日公布）逐项录入，与本站日历生成器的中国2027年数据一致。若官方后续调整，本站会同步更新；重要出行安排请再以官方公告为准。","ja":"国務院弁公庁の発表（国办发明电〔2026〕10号、2026年11月5日公表）を項目ごとに入力しており、当サイトのカレンダー作成ツールの中国2027年データと一致します。公式に変更があれば同期して更新します。大切な旅行の予定は公式発表でもご確認ください。","en":"Entered item by item from the State Council General Office announcement (Nov 5, 2026), matching this site's calendar maker data for China 2027. If officials revise it, we'll update too; please confirm important travel plans against the official announcement."},"2027年カレンダー 祝日入り｜3連休・GW・有給攻略":{"zh":"2027日本祝日日历｜3连休・黄金周・有给攻略","ja":"2027年カレンダー 祝日入り｜3連休・GW・有給攻略","en":"Japan calendar 2027 with holidays | 3-day weekends, Golden Week & leave hacks"},"2027年（令和9年）の国民の祝日は":{"zh":"2027年（令和9年）的国民祝日有","ja":"2027年（令和9年）の国民の祝日は","en":"Japan has "},"、振替休日が1日（3/22）で、休みになる日は合計":{"zh":"，振替休日1天（3/22），合计休息","ja":"、振替休日が1日（3/22）で、休みになる日は合計","en":" national holidays in 2027 (Reiwa 9), plus 1 substitute holiday (Mar 22), for "},"。土日祝休みなら年間休日は":{"zh":"。如果周六日和祝日都休息，全年休息","ja":"。土日祝休みなら年間休日は","en":" days off in total. With weekends and holidays off, that's "},"です。3連休は":{"zh":"。3连休有","ja":"です。3連休は","en":" days off a year. There are "},"、ゴールデンウィークは5/1（土）〜5/5（水）の":{"zh":"，黄金周是5/1（周六）～5/5（周三）的","ja":"、ゴールデンウィークは5/1（土）〜5/5（水）の","en":" 3-day weekends, and Golden Week runs Sat May 1 to Wed May 5 ("},"で、4/30（金）に有給を1日入れると4/29〜5/5の":{"zh":"，4/30（周五）请1天有给，就能连成4/29～5/5的","ja":"で、4/30（金）に有給を1日入れると4/29〜5/5の","en":"); taking Fri Apr 30 off makes Apr 29–May 5 a "},"になります。祝日データは内閣府「国民の祝日について」の公表どおりです。":{"zh":"。祝日数据依内阁府「国民の祝日について」公布。","ja":"になります。祝日データは内閣府「国民の祝日について」の公表どおりです。","en":". Holiday data follows the Cabinet Office announcement."},"2027年カレンダーを無料印刷（祝日・振替休日入り）":{"zh":"免费打印2027日历（带祝日・振替休日）","ja":"2027年カレンダーを無料印刷（祝日・振替休日入り）","en":"Print a free 2027 calendar (with holidays & substitute holidays)"},"連休一覧表を印刷":{"zh":"打印连休一览表","ja":"連休一覧表を印刷","en":"Print the long-weekend table"},"2027年 連休一覧（祝日17日・土日祝で年間120日）":{"zh":"2027连休一览（祝日17天・周末加祝日全年120天）","ja":"2027年 連休一覧（祝日17日・土日祝で年間120日）","en":"Long weekends 2027 (17 holidays; 120 days off with weekends)"},"連休":{"zh":"连休","ja":"連休","en":"Long weekend"},"日付":{"zh":"日期","ja":"日付","en":"Dates"},"日数":{"zh":"天数","ja":"日数","en":"Days"},"メモ":{"zh":"备注","ja":"メモ","en":"Note"},"元日":{"zh":"元日","ja":"元日","en":"New Year's Day"},"元日が金曜日":{"zh":"元日是周五","ja":"元日が金曜日","en":"New Year's Day falls on Friday"},"成人の日":{"zh":"成人之日","ja":"成人の日","en":"Coming of Age Day"},"1月第2月曜日":{"zh":"1月第2个周一","ja":"1月第2月曜日","en":"2nd Monday of January"},"春分の日":{"zh":"春分之日","ja":"春分の日","en":"Vernal Equinox Day"},"春分の日3/21（日）の振替休日が3/22":{"zh":"春分之日3/21（周日）的振替休日是3/22","ja":"春分の日3/21（日）の振替休日が3/22","en":"Substitute holiday on Mar 22 for Sun Mar 21"},"ゴールデンウィーク":{"zh":"黄金周","ja":"ゴールデンウィーク","en":"Golden Week"},"憲法記念日・みどりの日・こどもの日。昭和の日4/29（木）は単独":{"zh":"宪法纪念日・绿之日・儿童之日。昭和之日4/29（周四）单独一天","ja":"憲法記念日・みどりの日・こどもの日。昭和の日4/29（木）は単独","en":"Constitution Day, Greenery Day, Children's Day; Showa Day Thu Apr 29 stands alone"},"海の日":{"zh":"海之日","ja":"海の日","en":"Marine Day"},"7月第3月曜日":{"zh":"7月第3个周一","ja":"7月第3月曜日","en":"3rd Monday of July"},"敬老の日":{"zh":"敬老之日","ja":"敬老の日","en":"Respect for the Aged Day"},"秋分の日は9/23（木）で、国民の休日はなし":{"zh":"秋分之日是9/23（周四），没有国民的休日","ja":"秋分の日は9/23（木）で、国民の休日はなし","en":"Autumnal Equinox Thu Sep 23; no citizens' holiday"},"スポーツの日":{"zh":"体育之日","ja":"スポーツの日","en":"Sports Day"},"10月第2月曜日":{"zh":"10月第2个周一","ja":"10月第2月曜日","en":"2nd Monday of October"},"出典：内閣府「国民の祝日について」（令和9年）、国立天文台「令和9年暦要項」（春分の日3/21・秋分の日9/23）。6月と12月は祝日がありません。年末年始の休みは会社ごとに異なるため、ここでは法定の祝日だけを数えています。":{"zh":"来源：内阁府「国民の祝日について」（令和9年）、国立天文台「令和9年暦要項」（春分之日3/21・秋分之日9/23）。6月和12月没有祝日。年末年初假期各公司不同，这里只计算法定祝日。","ja":"出典：内閣府「国民の祝日について」（令和9年）、国立天文台「令和9年暦要項」（春分の日3/21・秋分の日9/23）。6月と12月は祝日がありません。年末年始の休みは会社ごとに異なるため、ここでは法定の祝日だけを数えています。","en":"Sources: Cabinet Office national holidays list (Reiwa 9) and the National Astronomical Observatory calendar (equinoxes Mar 21 & Sep 23). June and December have no holidays. Year-end/New Year company holidays vary, so only statutory holidays are counted here."},"有給でつなぐ2027年 連休攻略":{"zh":"用有给拼连休：2027连休攻略","ja":"有給でつなぐ2027年 連休攻略","en":"Leave hacks 2027: stretching long weekends"},"狙い目":{"zh":"目标假期","ja":"狙い目","en":"Target"},"有給を入れる日":{"zh":"请有给的日子","ja":"有給を入れる日","en":"Take off"},"建国記念の日 2/11（木）":{"zh":"建国纪念之日 2/11（周四）","ja":"建国記念の日 2/11（木）","en":"National Foundation Day Thu Feb 11"},"天皇誕生日 2/23（火）":{"zh":"天皇诞生日 2/23（周二）","ja":"天皇誕生日 2/23（火）","en":"Emperor's Birthday Tue Feb 23"},"（2027年いちばん効率がいい1日）":{"zh":"（2027年性价比最高的1天）","ja":"（2027年いちばん効率がいい1日）","en":"(the best-value single day of 2027)"},"山の日 8/11（水）":{"zh":"山之日 8/11（周三）","ja":"山の日 8/11（水）","en":"Mountain Day Wed Aug 11"},"8/9・8/10 または 8/12・8/13 の2日":{"zh":"8/9、8/10或8/12、8/13共2天","ja":"8/9・8/10 または 8/12・8/13 の2日","en":"Aug 9–10 or Aug 12–13 (2 days)"},"5連休（お盆休みと重なる会社は要確認）":{"zh":"连休5天（与盂兰盆假期重叠的公司需确认）","ja":"5連休（お盆休みと重なる会社は要確認）","en":"5-day break (check if your company has Obon holidays)"},"敬老の日〜秋分の日":{"zh":"敬老之日～秋分之日","ja":"敬老の日〜秋分の日","en":"Respect for the Aged Day – Autumnal Equinox"},"文化の日 11/3（水）":{"zh":"文化之日 11/3（周三）","ja":"文化の日 11/3（水）","en":"Culture Day Wed Nov 3"},"11/1・11/2 または 11/4・11/5 の2日":{"zh":"11/1、11/2或11/4、11/5共2天","ja":"11/1・11/2 または 11/4・11/5 の2日","en":"Nov 1–2 or Nov 4–5 (2 days)"},"勤労感謝の日 11/23（火）":{"zh":"勤劳感谢之日 11/23（周二）","ja":"勤労感謝の日 11/23（火）","en":"Labour Thanksgiving Day Tue Nov 23"},"2027年 祝日一覧（全17日）":{"zh":"2027祝日一览（共17天）","ja":"2027年 祝日一覧（全17日）","en":"All holidays 2027 (17 days)"},"曜日":{"zh":"星期","ja":"曜日","en":"Day"},"祝日・休日":{"zh":"祝日・休日","ja":"祝日・休日","en":"Holiday"},"建国記念の日":{"zh":"建国纪念之日","ja":"建国記念の日","en":"National Foundation Day"},"天皇誕生日":{"zh":"天皇诞生日","ja":"天皇誕生日","en":"Emperor's Birthday"},"休日（振替休日）":{"zh":"休日（振替休日）","ja":"休日（振替休日）","en":"Substitute holiday"},"昭和の日":{"zh":"昭和之日","ja":"昭和の日","en":"Showa Day"},"憲法記念日":{"zh":"宪法纪念日","ja":"憲法記念日","en":"Constitution Memorial Day"},"みどりの日":{"zh":"绿之日","ja":"みどりの日","en":"Greenery Day"},"こどもの日":{"zh":"儿童之日","ja":"こどもの日","en":"Children's Day"},"山の日":{"zh":"山之日","ja":"山の日","en":"Mountain Day"},"秋分の日":{"zh":"秋分之日","ja":"秋分の日","en":"Autumnal Equinox Day"},"文化の日":{"zh":"文化之日","ja":"文化の日","en":"Culture Day"},"勤労感謝の日":{"zh":"勤劳感谢之日","ja":"勤労感謝の日","en":"Labour Thanksgiving Day"},"壁に貼るカレンダーがほしいときは、当サイトの":{"zh":"想把日历贴墙上时，用本站的","ja":"壁に貼るカレンダーがほしいときは、当サイトの","en":"Want a calendar for the wall? Use this site's "},"カレンダー生成ツール":{"zh":"日历生成器","ja":"カレンダー生成ツール","en":"calendar maker"},"で「日本」を選ぶだけ。祝日・振替休日入りの月間カレンダーを12か月分まとめて、月曜始まり・日曜始まり、4月始まりの年度カレンダーでも、家族の誕生日や記念日入りでも、A4で無料印刷できます。中国の調休・台湾の國定假日・アメリカの連邦祝日にも対応しているので、海外の家族と予定を合わせるときにも使えます。":{"zh":"选「日本」即可。带祝日・振替休日的月历可一次生成12个月，周一或周日起始、4月起始的学年版、加上家人生日纪念日都可以，A4免费打印。也支持中国调休、台湾國定假日、美国联邦假日，方便和海外家人对假期。","ja":"で「日本」を選ぶだけ。祝日・振替休日入りの月間カレンダーを12か月分まとめて、月曜始まり・日曜始まり、4月始まりの年度カレンダーでも、家族の誕生日や記念日入りでも、A4で無料印刷できます。中国の調休・台湾の國定假日・アメリカの連邦祝日にも対応しているので、海外の家族と予定を合わせるときにも使えます。","en":" and choose Japan. Get 12 months of calendars with holidays and substitute holidays — Monday or Sunday start, April-start school year, family birthdays included — free A4 printing. China, Taiwan and US holidays are supported too, handy for coordinating with family abroad."},"在日本生活的华人家庭也可以用：生成器界面可切换中文，日历上标注日本祝日与振替休日，还能把中国调休、台湾假日一起对照打印。":{"zh":"在日本生活的华人家庭也可以用：生成器界面可切换中文，日历上标注日本祝日与振替休日，还能把中国调休、台湾假日一起对照打印。","ja":"日本で暮らす華人家庭にも便利です：画面は中国語に切り替えられ、日本の祝日・振替休日に加えて中国の調休や台湾の休日も見比べて印刷できます。","en":"Handy for Chinese-speaking families in Japan too: switch the interface to Chinese, and print Japan's holidays alongside China's make-up workdays and Taiwan's holidays for comparison."},"よくある質問 FAQ":{"zh":"常见问题 FAQ","ja":"よくある質問 FAQ","en":"Frequently asked questions (FAQ)"},"2027年のゴールデンウィークは何連休？":{"zh":"2027年黄金周连休几天？","ja":"2027年のゴールデンウィークは何連休？","en":"How long is Golden Week 2027?"},"法定の祝日だけでは5/1（土）〜5/5（水）の5連休です。昭和の日4/29（木）とつなぐには4/30（金）に有給を1日入れると、4/29〜5/5の7連休になります。":{"zh":"只算法定祝日是5/1（周六）～5/5（周三）连休5天。想和昭和之日4/29（周四）连起来，4/30（周五）请1天有给，就能连休4/29～5/5共7天。","ja":"法定の祝日だけでは5/1（土）〜5/5（水）の5連休です。昭和の日4/29（木）とつなぐには4/30（金）に有給を1日入れると、4/29〜5/5の7連休になります。","en":"Statutory holidays alone give Sat May 1 to Wed May 5 (5 days). Take Fri Apr 30 off to connect Showa Day (Thu Apr 29) for Apr 29–May 5, 7 days."},"2027年に国民の休日はある？":{"zh":"2027年有国民的休日吗？","ja":"2027年に国民の休日はある？","en":"Is there a citizens' holiday in 2027?"},"ありません。2026年は9/22が国民の休日でしたが、2027年は敬老の日9/20（月）と秋分の日9/23（木）の間が2日空くため、9/21・9/22は平日です。有給2日で9/18〜9/23の6連休にできます。":{"zh":"没有。2026年9/22是国民的休日，但2027年敬老之日9/20（周一）和秋分之日9/23（周四）之间隔了2天，9/21、9/22是平日。请2天有给可以连休9/18～9/23共6天。","ja":"ありません。2026年は9/22が国民の休日でしたが、2027年は敬老の日9/20（月）と秋分の日9/23（木）の間が2日空くため、9/21・9/22は平日です。有給2日で9/18〜9/23の6連休にできます。","en":"No. Sep 22 was one in 2026, but in 2027 Respect for the Aged Day (Mon Sep 20) and the Autumnal Equinox (Thu Sep 23) are two days apart, so Sep 21–22 are workdays. Two days of leave makes Sep 18–23 a 6-day break."},"振替休日はいつ？":{"zh":"振替休日是哪天？","ja":"振替休日はいつ？","en":"When is the substitute holiday?"},"3/22（月）の1日だけです。春分の日3/21が日曜日に当たるため、翌月曜日が休日になります。":{"zh":"只有3/22（周一）1天。春分之日3/21是周日，所以次日周一休息。","ja":"3/22（月）の1日だけです。春分の日3/21が日曜日に当たるため、翌月曜日が休日になります。","en":"Just Mon Mar 22. The Vernal Equinox (Mar 21) falls on Sunday, so the following Monday is a holiday."},"年間休日120日はどう数えた？":{"zh":"全年休息120天怎么算？","ja":"年間休日120日はどう数えた？","en":"How are the 120 days off counted?"},"2027年の土日104日に、土日と重ならない祝日・振替休日16日を足して120日です。年末年始やお盆の会社休日は含みません。":{"zh":"2027年周六日104天，加上不与周末重叠的祝日・振替休日16天，共120天。不含年末年初和盂兰盆的公司假期。","ja":"2027年の土日104日に、土日と重ならない祝日・振替休日16日を足して120日です。年末年始やお盆の会社休日は含みません。","en":"104 weekend days in 2027 plus 16 holidays/substitute holidays that don't fall on weekends = 120. Company New Year and Obon holidays are not included."},"祝日データの出典は？":{"zh":"祝日数据来源是什么？","ja":"祝日データの出典は？","en":"What's the holiday data source?"},"内閣府「国民の祝日について」の令和9年一覧と、国立天文台が2026年2月に官報で公表した令和9年暦要項（春分の日・秋分の日）です。重要な予定は公式情報でもご確認ください。":{"zh":"内阁府「国民の祝日について」令和9年一览，以及国立天文台2026年2月在官报公布的令和9年暦要項（春分之日・秋分之日）。重要安排请再以官方信息确认。","ja":"内閣府「国民の祝日について」の令和9年一覧と、国立天文台が2026年2月に官報で公表した令和9年暦要項（春分の日・秋分の日）です。重要な予定は公式情報でもご確認ください。","en":"The Cabinet Office Reiwa 9 holiday list and the National Astronomical Observatory's calendar published in the gazette in February 2026 (for the equinoxes). Please confirm important plans against official sources."},"金":{"zh":"五","ja":"金","en":"Fri"},"月":{"zh":"一","ja":"月","en":"Mon"},"火":{"zh":"二","ja":"火","en":"Tue"},"水":{"zh":"三","ja":"水","en":"Wed"},"木":{"zh":"四","ja":"木","en":"Thu"},"日":{"zh":"日","ja":"日","en":"Sun"},"一":{"zh":"一","ja":"月","en":"Mon"},"二":{"zh":"二","ja":"火","en":"Tue"},"三":{"zh":"三","ja":"水","en":"Wed"},"四":{"zh":"四","ja":"木","en":"Thu"},"五":{"zh":"五","ja":"金","en":"Fri"},"六":{"zh":"六","ja":"土","en":"Sat"},"六–一":{"zh":"六–一","ja":"土〜月","en":"Sat–Mon"},"二、三":{"zh":"二、三","ja":"火・水","en":"Tue, Wed"},"2027行事曆連假一覽・請假攻略":{"zh":"2027台湾行事历连假一览・请假攻略","ja":"2027台湾カレンダー連休一覧・有給攻略","en":"Taiwan holidays 2027: long weekends & leave hacks"},"2027年台灣":{"zh":"2027年台湾","ja":"2027年台灣","en":"Taiwan in 2027: "},"0補班":{"zh":"0补班","ja":"補班（振替出勤）なし","en":"no make-up workdays"},"，國定假日與補假共24天，連同週末全年放假":{"zh":"，国定假日与补假共24天，连同周末全年放假","ja":"。國定假日と補假は計24日、週末と合わせて年間の休みは","en":", 24 national holidays and make-up days off, for "},"，3天以上連假共":{"zh":"，3天以上连假共","ja":"。3日以上の連休は","en":" days off including weekends, with "},"8段":{"zh":"8段","ja":"8回","en":"8 long weekends"},"（另有跨年連假）。最長是春節7天，請2天假可以休到11天。資料依行政院人事行政總處「政府行政機關辦公日曆表」錄入。":{"zh":"（另有跨年连假）。最长是春节7天，请2天假可以休到11天。资料依行政院人事行政总处「政府行政机关办公日历表」录入。","ja":"（ほかに年末年始の連休あり）。最長は春節の7連休で、有給2日を入れれば11連休にできます。データは行政院人事行政總處「政府行政機關辦公日曆表」に基づきます。","en":" of 3+ days (plus a New Year break). The longest is Lunar New Year at 7 days — 2 days of leave stretches it to 11. Data follows the official government office calendar."},"生成2027月曆免費打印（台灣國定假日+補假）":{"zh":"生成2027月历免费打印（台湾国定假日+补假）","ja":"2027年カレンダーを無料印刷（台湾の國定假日＋補假入り）","en":"Make a free printable 2027 calendar (Taiwan holidays included)"},"打印連假一覽表":{"zh":"打印连假一览表","ja":"連休一覧表を印刷","en":"Print the long-weekend table"},"2027台灣連假一覽（0補班・全年放假121天）":{"zh":"2027台湾连假一览（0补班・全年放假121天）","ja":"2027年台湾 連休一覧（振替出勤なし・年間休日121日）","en":"Taiwan long weekends 2027 (no make-up workdays; 121 days off)"},"連假":{"zh":"连假","ja":"連假","en":"Long weekend"},"日期":{"zh":"日期","ja":"日付","en":"Dates"},"天數":{"zh":"天数","ja":"日数","en":"Days"},"說明":{"zh":"说明","ja":"メモ","en":"Note"},"開國紀念日":{"zh":"开国纪念日","ja":"開国記念日","en":"Founding Day"},"元旦在週五，直接連週末":{"zh":"元旦在周五，直接连周末","ja":"元日が金曜で、そのまま週末とつながります","en":"New Year's Day on Friday, straight into the weekend"},"春節":{"zh":"春节","ja":"春節","en":"Lunar New Year"},"小年夜、除夕、春節初一至初三，2/9、2/10補假":{"zh":"小年夜、除夕、春节初一至初三，2/9、2/10补假","ja":"小年夜・除夕・春節1〜3日目、2/9・2/10は補假","en":"Little New Year's Eve, New Year's Eve, Lunar New Year days 1–3; make-up days off Feb 9–10"},"和平紀念日":{"zh":"和平纪念日","ja":"和平記念日","en":"Peace Memorial Day"},"2/28在週日，3/1補假":{"zh":"2/28在周日，3/1补假","ja":"2/28が日曜のため3/1が補假","en":"Feb 28 on Sunday; make-up day off Mar 1"},"兒童節・清明節":{"zh":"儿童节・清明节","ja":"児童節・清明節","en":"Children's Day · Qingming Festival"},"兒童節4/4（日）、清明節4/5（一），4/6補假":{"zh":"儿童节4/4（周日）、清明节4/5（周一），4/6补假","ja":"児童節4/4（日）・清明節4/5（月）、4/6は補假","en":"Children's Day Sun Apr 4, Qingming Mon Apr 5; make-up day off Apr 6"},"勞動節":{"zh":"劳动节","ja":"労働節","en":"Labour Day"},"勞動節5/1在週六，4/30補假":{"zh":"劳动节5/1在周六，4/30补假","ja":"労働節5/1が土曜のため4/30が補假","en":"Labour Day Sat May 1; make-up day off Apr 30"},"國慶日":{"zh":"国庆日","ja":"国慶日","en":"National Day"},"國慶日10/10在週日，10/11補假":{"zh":"国庆日10/10在周日，10/11补假","ja":"国慶日10/10が日曜のため10/11が補假","en":"National Day Sun Oct 10; make-up day off Oct 11"},"臺灣光復紀念日":{"zh":"台湾光复纪念日","ja":"台湾光復記念日","en":"Retrocession Day"},"10/25在週一":{"zh":"10/25在周一","ja":"10/25が月曜","en":"Oct 25 falls on Monday"},"行憲紀念日":{"zh":"行宪纪念日","ja":"行憲記念日","en":"Constitution Day"},"行憲紀念日12/25在週六，12/24補假":{"zh":"行宪纪念日12/25在周六，12/24补假","ja":"行憲記念日12/25が土曜のため12/24が補假","en":"Constitution Day Sat Dec 25; make-up day off Dec 24"},"跨年":{"zh":"跨年","ja":"年末年始","en":"New Year break"},"12/31補假，連2028年元旦週末":{"zh":"12/31补假，连2028年元旦周末","ja":"12/31は補假で、2028年元日の週末とつながります","en":"Make-up day off Dec 31, into the 2028 New Year weekend"},"資料來源：行政院人事行政總處「政府行政機關辦公日曆表」（民國116年）。端午節6/9（三）、中秋節9/15（三）、教師節9/28（二）為單日假日，配合請假可成連假，見請假攻略。":{"zh":"资料来源：行政院人事行政总处「政府行政机关办公日历表」（民国116年）。端午节6/9（周三）、中秋节9/15（周三）、教师节9/28（周二）为单日假日，配合请假可成连假，见请假攻略。","ja":"出典：行政院人事行政總處「政府行政機關辦公日曆表」（民国116年）。端午節6/9（水）・中秋節9/15（水）・教師節9/28（火）は単日の休みで、有給と組み合わせれば連休にできます（有給攻略参照）。","en":"Source: official government office calendar (ROC 116). Dragon Boat Festival Wed Jun 9, Mid-Autumn Festival Wed Sep 15 and Teachers' Day Tue Sep 28 are single days off that leave can stretch into long weekends — see the leave hacks."},"2027請假攻略：請幾天、休幾天":{"zh":"2027请假攻略：请几天、休几天","ja":"2027年 有給攻略：何日休めば何連休？","en":"Leave hacks 2027: days off vs. days away"},"假日":{"zh":"假日","ja":"休日","en":"Holiday"},"請假日":{"zh":"请假日","ja":"有給を入れる日","en":"Take off"},"春節連假":{"zh":"春节连假","ja":"春節連休","en":"Lunar New Year break"},"端午節6/9（三）":{"zh":"端午节6/9（周三）","ja":"端午節 6/9（水）","en":"Dragon Boat Festival Jun 9 (Wed)"},"中秋節9/15（三）":{"zh":"中秋节9/15（周三）","ja":"中秋節 9/15（水）","en":"Mid-Autumn Festival Sep 15 (Wed)"},"教師節9/28（二）":{"zh":"教师节9/28（周二）","ja":"教師節 9/28（火）","en":"Teachers' Day Sep 28 (Tue)"},"2027國定假日與補假完整列表":{"zh":"2027国定假日与补假完整列表","ja":"2027年 國定假日・補假 完全リスト","en":"All national holidays & make-up days off 2027"},"星期":{"zh":"星期","ja":"曜日","en":"Day"},"小年夜":{"zh":"小年夜","ja":"小年夜","en":"Little New Year's Eve"},"農曆除夕":{"zh":"农历除夕","ja":"旧暦の大晦日","en":"Lunar New Year's Eve"},"補假":{"zh":"补假","ja":"補假（振替休日）","en":"Make-up day off"},"兒童節":{"zh":"儿童节","ja":"児童節","en":"Children's Day"},"清明節":{"zh":"清明节","ja":"清明節","en":"Qingming Festival"},"補假（勞動節）":{"zh":"补假（劳动节）","ja":"補假（労働節）","en":"Make-up day off (Labour Day)"},"端午節":{"zh":"端午节","ja":"端午節","en":"Dragon Boat Festival"},"中秋節":{"zh":"中秋节","ja":"中秋節","en":"Mid-Autumn Festival"},"孔子誕辰紀念日／教師節":{"zh":"孔子诞辰纪念日／教师节","ja":"孔子誕辰記念日／教師節","en":"Confucius' Birthday / Teachers' Day"},"臺灣光復暨金門古寧頭大捷紀念日":{"zh":"台湾光复暨金门古宁头大捷纪念日","ja":"台湾光復・金門古寧頭大捷記念日","en":"Retrocession Day & Battle of Guningtou Memorial Day"},"補假（行憲紀念日）":{"zh":"补假（行宪纪念日）","ja":"補假（行憲記念日）","en":"Make-up day off (Constitution Day)"},"想把整年行事曆貼在牆上？用本站":{"zh":"想把整年行事历贴在墙上？用本站","ja":"1年分のカレンダーを壁に貼りたいときは、当サイトの","en":"Want the whole year on your wall? Use this site's "},"節假日日历生成器":{"zh":"节假日日历生成器","ja":"祝日カレンダー作成ツール","en":"holiday calendar maker"},"選「台灣」地區，即可生成含國定假日與補假標註的2027月曆/年曆，還能加上家人生日和紀念日，A4免費打印。同站也支援日本祝日、中國調休、美國聯邦假日，適合跨國家庭。":{"zh":"选「台湾」地区，即可生成含国定假日与补假标注的2027月历/年历，还能加上家人生日和纪念日，A4免费打印。同站也支持日本祝日、中国调休、美国联邦假日，适合跨国家庭。","ja":"で「台湾」を選ぶだけで、國定假日・補假入りの2027年月間・年間カレンダーを作成できます。家族の誕生日や記念日も追加でき、A4で無料印刷。日本の祝日、中国の調休、アメリカの連邦祝日にも対応し、国をまたぐご家庭に便利です。","en":", choose Taiwan, and generate 2027 monthly/yearly calendars with holidays marked, plus family birthdays and anniversaries — free A4 printing. Japan, China and US holidays are supported too, ideal for families across countries."},"常見問題 FAQ":{"zh":"常见问题 FAQ","ja":"よくある質問 FAQ","en":"FAQ"},"2027年台灣真的0補班嗎？":{"zh":"2027年台湾真的0补班吗？","ja":"2027年の台湾は本当に振替出勤なし？","en":"Really no make-up workdays in Taiwan in 2027?"},"是。依行政院人事行政總處公布的民國116年政府行政機關辦公日曆表，2027年沒有需要補行上班的週六；假日落在週末的，以補假方式處理（如3/1、4/6、10/11等）。民間企業是否比照，依各公司規定。":{"zh":"是。依行政院人事行政总处公布的民国116年政府行政机关办公日历表，2027年没有需要补行上班的周六；假日落在周末的，以补假方式处理（如3/1、4/6、10/11等）。民间企业是否比照，依各公司规定。","ja":"はい。行政院人事行政總處が発表した民国116年の政府機関カレンダーでは、2027年に振替出勤の土曜はありません。祝日が週末に当たる場合は補假で対応します（3/1・4/6・10/11など）。民間企業が同じかどうかは各社の規定によります。","en":"Yes. Under the official ROC 116 government office calendar, no Saturday workdays are required in 2027; holidays falling on weekends are handled with make-up days off (e.g. Mar 1, Apr 6, Oct 11). Private companies may differ."},"2027春節連假幾天？怎麼請假最划算？":{"zh":"2027春节连假几天？怎么请假最划算？","ja":"2027年の春節連休は何日？有給の使い方は？","en":"How long is Lunar New Year 2027, and what's the best leave hack?"},"春節連假2/4（四）到2/10（三）共7天。再請2/11、2/12兩天，連上2/13、2/14週末，可以休2/4–2/14共11天，是2027年最長的請假組合。":{"zh":"春节连假2/4（周四）到2/10（周三）共7天。再请2/11、2/12两天，连上2/13、2/14周末，可以休2/4–2/14共11天，是2027年最长的请假组合。","ja":"春節連休は2/4（木）から2/10（水）までの7日間。2/11・2/12の2日に有給を入れ、2/13・2/14の週末とつなげれば2/4〜2/14の11連休になり、2027年最長の組み合わせです。","en":"The Lunar New Year break is Thu Feb 4 to Wed Feb 10 (7 days). Taking Feb 11–12 off connects the Feb 13–14 weekend for Feb 4–14, 11 days — the longest combination of 2027."},"全年放假121天怎麼算？":{"zh":"全年放假121天怎么算？","ja":"年間休日121日はどう数えた？","en":"How are the 121 days off counted?"},"2027年週末共104天，加上落在平日的國定假日與補假17天，合計121天。本頁連假天數均由官方假日表與週末推導。":{"zh":"2027年周末共104天，加上落在平日的国定假日与补假17天，合计121天。本页连假天数均由官方假日表与周末推导。","ja":"2027年の週末104日に、平日に当たる國定假日・補假17日を足して121日です。このページの連休日数は公式の祝日表と週末から算出しています。","en":"104 weekend days in 2027 plus 17 national holidays/make-up days off falling on weekdays = 121. Long-weekend figures here are derived from the official table and weekends."},"資料來源是什麼？會更新嗎？":{"zh":"资料来源是什么？会更新吗？","ja":"データの出典は？更新されますか？","en":"What's the data source? Will it be updated?"},"依行政院人事行政總處「政府行政機關辦公日曆表」逐年錄入（目前含2026、2027年）。若官方修訂，本站會同步更新；重要安排請再以官方公告為準。":{"zh":"依行政院人事行政总处「政府行政机关办公日历表」逐年录入（目前含2026、2027年）。若官方修订，本站会同步更新；重要安排请再以官方公告为准。","ja":"行政院人事行政總處「政府行政機關辦公日曆表」を年ごとに入力しています（現在2026年・2027年分）。公式に改訂があれば同期して更新します。大切な予定は公式発表でもご確認ください。","en":"Entered year by year from the official government office calendar (2026 and 2027 so far). If officials revise it, we'll update too; please confirm important plans against official announcements."},"关于本站 About / このサイトについて":{"zh":"关于本站","ja":"このサイトについて","en":"About"},"中文":{"zh":"中文","ja":"中国語","en":"Chinese"},"日本語":{"zh":"日语","ja":"日本語","en":"Japanese"},"English":{"zh":"英语","ja":"英語","en":"English"},"Little Paper Print（小小纸张，大大探索）是一个由个人维护的免费打印工具站，为家长、老师和学习者提供可定制的练习纸与日历：田字格练字纸、英文四线三格、日语假名练习、姓名描红、带法定节假日的日历（日本・中国・台湾・美国）、幼儿涂色画和识字闪卡。":{"zh":"Little Paper Print（小小纸张，大大探索）是一个由个人维护的免费打印工具站，为家长、老师和学习者提供可定制的练习纸与日历：田字格练字纸、英文四线三格、日语假名练习、姓名描红、带法定节假日的日历（日本・中国・台湾・美国）、幼儿涂色画和识字闪卡。","ja":"Little Paper Print（小さな紙、大きな発見）は、個人が運営する無料の印刷ツールサイトです。田字格（漢字練習マス）、英語4線ノート、ひらがな・カタカナ練習、名前なぞり書き、各国の祝日カレンダー（日本・中国・台湾・アメリカ）、幼児向け塗り絵、フラッシュカードを作成できます。","en":"Little Paper Print — Small Pages. Big Discoveries. — is a free, independently maintained site of customizable printable generators: Chinese character grids (tianzige), English four-line handwriting paper, Japanese kana practice, name tracing worksheets, holiday calendars (Japan, China, Taiwan, US), toddler coloring pages and flashcards."},"本站的出发点是海外多语言家庭的真实需求：界面语言、节假日地区和练习纸类型可以独立组合——例如用中文界面生成带日本祝日的日历，再打印中文田字格。所有工具免费、免注册、无水印，生成过程全部在你的浏览器里完成，你输入的内容不会上传。":{"zh":"本站的出发点是海外多语言家庭的真实需求：界面语言、节假日地区和练习纸类型可以独立组合——例如用中文界面生成带日本祝日的日历，再打印中文田字格。所有工具免费、免注册、无水印，生成过程全部在你的浏览器里完成，你输入的内容不会上传。","ja":"表示言語・祝日の国・練習プリントの種類を自由に組み合わせられるのが特徴で、海外在住の多言語家庭を想定しています。すべて無料・登録不要・透かしなしで、生成はブラウザ内で完結し、入力内容が送信されることはありません。","en":"Interface language, holiday country and practice-paper type can be combined independently — built for multilingual families living abroad. Everything is free, with no sign-up and no watermark, and all generation happens in your browser: nothing you type is uploaded."},"节假日数据以各国官方公布为准录入（日本内閣府、中国国务院办公厅、台湾行政院人事行政總處、美国联邦法规），逐年行政决定的调休/補假只录入已公布年份，不猜测。发现错误欢迎通过":{"zh":"节假日数据以各国官方公布为准录入（日本内閣府、中国国务院办公厅、台湾行政院人事行政總處、美国联邦法规），逐年行政决定的调休/補假只录入已公布年份，不猜测。发现错误欢迎通过","ja":"祝日は各国の公式発表に基づいて表示し、年ごとに決まる調休・補假は発表済みの年だけを入力します。誤りを見つけたら","en":"Holiday data follows official announcements in each country, and make-up workdays/days off decided year by year are only entered once announced. Found an error? Please tell us via the "},"联系页":{"zh":"联系页","ja":"お問い合わせページ","en":"contact page"},"反馈。":{"zh":"反馈。","ja":"からお知らせください。","en":"."},"Little Paper Print（小さな紙、大きな発見）は、個人が運営する無料の印刷ツールサイトです。田字格（漢字練習マス）、英語4線ノート、ひらがな・カタカナ練習、名前なぞり書き、各国の祝日カレンダー（日本・中国・台湾・アメリカ）、幼児向け塗り絵、フラッシュカードを作成できます。":{"zh":"Little Paper Print（小小纸张，大大探索）是一个由个人维护的免费打印工具站，为家长、老师和学习者提供可定制的练习纸与日历：田字格练字纸、英文四线三格、日语假名练习、姓名描红、带法定节假日的日历（日本・中国・台湾・美国）、幼儿涂色画和识字闪卡。","ja":"Little Paper Print（小さな紙、大きな発見）は、個人が運営する無料の印刷ツールサイトです。田字格（漢字練習マス）、英語4線ノート、ひらがな・カタカナ練習、名前なぞり書き、各国の祝日カレンダー（日本・中国・台湾・アメリカ）、幼児向け塗り絵、フラッシュカードを作成できます。","en":"Little Paper Print — Small Pages. Big Discoveries. — is a free, independently maintained site of customizable printable generators: Chinese character grids (tianzige), English four-line handwriting paper, Japanese kana practice, name tracing worksheets, holiday calendars (Japan, China, Taiwan, US), toddler coloring pages and flashcards."},"表示言語・祝日の国・練習プリントの種類を自由に組み合わせられるのが特徴で、海外在住の多言語家庭を想定しています。すべて無料・登録不要・透かしなしで、生成はブラウザ内で完結し、入力内容が送信されることはありません。祝日は各国の公式発表に基づいて表示します。":{"zh":"本站的出发点是海外多语言家庭的真实需求：界面语言、节假日地区和练习纸类型可以独立组合。所有工具免费、免注册、无水印，生成过程全部在你的浏览器里完成，你输入的内容不会上传。节假日数据以各国官方公布为准。","ja":"表示言語・祝日の国・練習プリントの種類を自由に組み合わせられるのが特徴で、海外在住の多言語家庭を想定しています。すべて無料・登録不要・透かしなしで、生成はブラウザ内で完結し、入力内容が送信されることはありません。祝日は各国の公式発表に基づいて表示します。","en":"Interface language, holiday country and practice-paper type can be combined independently — built for multilingual families living abroad. Everything is free, with no sign-up and no watermark, and all generation happens in your browser: nothing you type is uploaded. Holiday data follows official announcements in each country."},"Little Paper Print — Small Pages. Big Discoveries. — is a free, independently maintained site of customizable printable generators: Chinese character grids (tianzige), English four-line handwriting paper, Japanese kana practice, name tracing worksheets, holiday calendars (Japan, China, Taiwan, US), toddler coloring pages and flashcards.":{"zh":"Little Paper Print（小小纸张，大大探索）是一个由个人维护的免费打印工具站，为家长、老师和学习者提供可定制的练习纸与日历：田字格练字纸、英文四线三格、日语假名练习、姓名描红、带法定节假日的日历（日本・中国・台湾・美国）、幼儿涂色画和识字闪卡。","ja":"Little Paper Print（小さな紙、大きな発見）は、個人が運営する無料の印刷ツールサイトです。田字格（漢字練習マス）、英語4線ノート、ひらがな・カタカナ練習、名前なぞり書き、各国の祝日カレンダー（日本・中国・台湾・アメリカ）、幼児向け塗り絵、フラッシュカードを作成できます。","en":"Little Paper Print — Small Pages. Big Discoveries. — is a free, independently maintained site of customizable printable generators: Chinese character grids (tianzige), English four-line handwriting paper, Japanese kana practice, name tracing worksheets, holiday calendars (Japan, China, Taiwan, US), toddler coloring pages and flashcards."},"Interface language, holiday country and practice-paper type can be combined independently — built for multilingual families living abroad. Everything is free, with no sign-up and no watermark, and all generation happens in your browser: nothing you type is uploaded. Holiday data follows official announcements in each country.":{"zh":"本站的出发点是海外多语言家庭的真实需求：界面语言、节假日地区和练习纸类型可以独立组合。所有工具免费、免注册、无水印，生成过程全部在你的浏览器里完成，你输入的内容不会上传。节假日数据以各国官方公布为准。","ja":"表示言語・祝日の国・練習プリントの種類を自由に組み合わせられるのが特徴で、海外在住の多言語家庭を想定しています。すべて無料・登録不要・透かしなしで、生成はブラウザ内で完結し、入力内容が送信されることはありません。祝日は各国の公式発表に基づいて表示します。","en":"Interface language, holiday country and practice-paper type can be combined independently — built for multilingual families living abroad. Everything is free, with no sign-up and no watermark, and all generation happens in your browser: nothing you type is uploaded. Holiday data follows official announcements in each country."},"联系 Contact / お問い合わせ":{"zh":"联系","ja":"お問い合わせ","en":"Contact"},"发现节假日数据错误、工具不好用，或想许愿新工具（例如拼音田字格、原稿用紙、课程表），请到本站的 GitHub 仓库提 Issue：":{"zh":"发现节假日数据错误、工具不好用，或想许愿新工具（例如拼音田字格、原稿用紙、课程表），请到本站的 GitHub 仓库提 Issue：","ja":"祝日データの誤り、使いにくい点、新しいツールのリクエスト（書き順プリント、原稿用紙など）は、GitHub リポジトリの Issue でお知らせください：","en":"Found a wrong holiday, a bug, or want a new tool (pinyin grids, genkouyoushi, class timetables)? Please open an issue on the GitHub repository:"},"。反馈假日问题时请附上国家、年份和你查到的官方来源链接，方便核对修正。":{"zh":"。反馈假日问题时请附上国家、年份和你查到的官方来源链接，方便核对修正。","ja":"。祝日のご指摘の際は、国・年・公式情報へのリンクを添えていただけると確認がスムーズです。","en":". For holiday corrections, include the country, year and a link to the official source."},"本站由个人维护，回复可能不及时，请见谅。涉及孩子姓名等个人信息的内容不要贴到公开 Issue 里——工具本身也不会收集这些信息（见":{"zh":"本站由个人维护，回复可能不及时，请见谅。涉及孩子姓名等个人信息的内容不要贴到公开 Issue 里——工具本身也不会收集这些信息（见","ja":"個人が運営しているため、返信が遅れる場合があります。お子さんの名前など個人情報は公開 Issue に書かないでください。ツール自体もそうした情報を収集しません（","en":"This site is maintained by one person, so replies may be slow. Please don't post personal information (such as children's names) in public issues — the tools themselves collect none of it (see the "},"隐私政策":{"zh":"隐私政策","ja":"プライバシーポリシー","en":"Privacy Policy"},"）。":{"zh":"）。","ja":"参照）。","en":")."},"祝日データの誤り、使いにくい点、新しいツールのリクエスト（書き順プリント、原稿用紙など）は、GitHub リポジトリの Issue でお知らせください：":{"zh":"发现节假日数据错误、工具不好用，或想许愿新工具（例如拼音田字格、原稿用紙、课程表），请到本站的 GitHub 仓库提 Issue：","ja":"祝日データの誤り、使いにくい点、新しいツールのリクエスト（書き順プリント、原稿用紙など）は、GitHub リポジトリの Issue でお知らせください：","en":"Found a wrong holiday, a bug, or want a new tool (pinyin grids, genkouyoushi, class timetables)? Please open an issue on the GitHub repository:"},"。祝日のご指摘の際は、国・年・公式情報へのリンクを添えていただけると確認がスムーズです。個人情報は公開 Issue に書かないでください。":{"zh":"。反馈假日问题时请附上国家、年份和你查到的官方来源链接，方便核对修正。涉及孩子姓名等个人信息的内容不要贴到公开 Issue 里。","ja":"。祝日のご指摘の際は、国・年・公式情報へのリンクを添えていただけると確認がスムーズです。個人情報は公開 Issue に書かないでください。","en":". For holiday corrections, include the country, year and a link to the official source. Please don't post personal information (such as children's names) in public issues."},"Found a wrong holiday, a bug, or want a new tool (pinyin grids, genkouyoushi, class timetables)? Please open an issue on the GitHub repository:":{"zh":"发现节假日数据错误、工具不好用，或想许愿新工具（例如拼音田字格、原稿用紙、课程表），请到本站的 GitHub 仓库提 Issue：","ja":"祝日データの誤り、使いにくい点、新しいツールのリクエスト（書き順プリント、原稿用紙など）は、GitHub リポジトリの Issue でお知らせください：","en":"Found a wrong holiday, a bug, or want a new tool (pinyin grids, genkouyoushi, class timetables)? Please open an issue on the GitHub repository:"},". For holiday corrections, include the country, year and a link to the official source. Please don't post personal information (such as children's names) in public issues.":{"zh":"。反馈假日问题时请附上国家、年份和你查到的官方来源链接，方便核对修正。涉及孩子姓名等个人信息的内容不要贴到公开 Issue 里。","ja":"。祝日のご指摘の際は、国・年・公式情報へのリンクを添えていただけると確認がスムーズです。個人情報は公開 Issue に書かないでください。","en":". For holiday corrections, include the country, year and a link to the official source. Please don't post personal information (such as children's names) in public issues."},"隐私政策 Privacy Policy / プライバシーポリシー":{"zh":"隐私政策","ja":"プライバシーポリシー","en":"Privacy Policy"},"你输入的内容不会离开你的设备。":{"zh":"你输入的内容不会离开你的设备。","ja":"入力した内容が端末の外に出ることはありません。","en":"What you type never leaves your device."},"本站所有工具（姓名、练字内容、自定义日期等）都在你的浏览器本地生成练习纸和日历，不向服务器上传、不保存，刷新或关闭页面即消失。本站没有账号系统，不要求注册，不收集姓名、邮箱等个人信息。":{"zh":"本站所有工具（姓名、练字内容、自定义日期等）都在你的浏览器本地生成练习纸和日历，不向服务器上传、不保存，刷新或关闭页面即消失。本站没有账号系统，不要求注册，不收集姓名、邮箱等个人信息。","ja":"名前・練習内容・予定などの生成はすべてブラウザ内で行われ、サーバーへの送信や保存は一切ありません。アカウント登録も不要で、個人情報を収集しません。","en":"Every generator on this site (names, practice text, custom calendar dates) runs entirely in your browser. Nothing is uploaded or stored on a server, and closing or refreshing the page erases it. There are no accounts and we do not collect personal information such as names or email addresses."},"本站只在你的浏览器本地存储（localStorage）保存界面语言偏好一项设置，不用于追踪。托管平台（GitHub Pages）可能按其自身政策记录访问日志（如 IP 地址、浏览器类型），详见 GitHub 的隐私声明。":{"zh":"本站只在你的浏览器本地存储（localStorage）保存界面语言偏好一项设置，不用于追踪。托管平台（GitHub Pages）可能按其自身政策记录访问日志（如 IP 地址、浏览器类型），详见 GitHub 的隐私声明。","ja":"ブラウザの localStorage には表示言語の設定のみを保存します。ホスティング（GitHub Pages）が自社のポリシーに基づきアクセスログを記録する場合があります。","en":"The only thing saved in your browser's local storage is your interface-language preference. Our hosting provider (GitHub Pages) may keep access logs under its own privacy policy."},"如果将来本站接入广告或访问统计（如 Google AdSense / Google Analytics），本页会提前更新说明其数据收集方式，并按相关法规提供必要的同意机制。在此之前，本站不投放广告、不做跨站追踪。":{"zh":"如果将来本站接入广告或访问统计（如 Google AdSense / Google Analytics），本页会提前更新说明其数据收集方式，并按相关法规提供必要的同意机制。在此之前，本站不投放广告、不做跨站追踪。","ja":"将来、広告やアクセス解析を導入する場合は、事前に本ページを更新してお知らせします。それまで広告の掲載やクロスサイト追跡は行いません。","en":"If advertising or analytics (such as Google AdSense or Google Analytics) are added in the future, this page will be updated first to explain what is collected, with any consent mechanism required by law. Until then, this site shows no ads and does no cross-site tracking."},"入力した内容が端末の外に出ることはありません。":{"zh":"你输入的内容不会离开你的设备。","ja":"入力した内容が端末の外に出ることはありません。","en":"What you type never leaves your device."},"名前・練習内容・予定などの生成はすべてブラウザ内で行われ、サーバーへの送信や保存は一切ありません。アカウント登録も不要で、個人情報を収集しません。":{"zh":"本站所有工具（姓名、练字内容、自定义日期等）都在你的浏览器本地生成练习纸和日历，不向服务器上传、不保存，刷新或关闭页面即消失。本站没有账号系统，不要求注册，不收集姓名、邮箱等个人信息。","ja":"名前・練習内容・予定などの生成はすべてブラウザ内で行われ、サーバーへの送信や保存は一切ありません。アカウント登録も不要で、個人情報を収集しません。","en":"Every generator on this site (names, practice text, custom calendar dates) runs entirely in your browser. Nothing is uploaded or stored on a server, and closing or refreshing the page erases it. There are no accounts and we do not collect personal information such as names or email addresses."},"ブラウザの localStorage には表示言語の設定のみを保存します。ホスティング（GitHub Pages）が自社のポリシーに基づきアクセスログを記録する場合があります。将来、広告やアクセス解析を導入する場合は、事前に本ページを更新してお知らせします。":{"zh":"本站只在你的浏览器本地存储（localStorage）保存界面语言偏好一项设置，不用于追踪。托管平台（GitHub Pages）可能按其自身政策记录访问日志。如果将来本站接入广告或访问统计，本页会提前更新说明。","ja":"ブラウザの localStorage には表示言語の設定のみを保存します。ホスティング（GitHub Pages）が自社のポリシーに基づきアクセスログを記録する場合があります。将来、広告やアクセス解析を導入する場合は、事前に本ページを更新してお知らせします。","en":"The only thing saved in your browser's local storage is your interface-language preference. Our hosting provider (GitHub Pages) may keep access logs under its own privacy policy. If advertising or analytics are added in the future, this page will be updated first to explain what is collected."},"What you type never leaves your device.":{"zh":"你输入的内容不会离开你的设备。","ja":"入力した内容が端末の外に出ることはありません。","en":"What you type never leaves your device."},"Every generator on this site (names, practice text, custom calendar dates) runs entirely in your browser. Nothing is uploaded or stored on a server, and closing or refreshing the page erases it. There are no accounts and we do not collect personal information such as names or email addresses.":{"zh":"本站所有工具（姓名、练字内容、自定义日期等）都在你的浏览器本地生成练习纸和日历，不向服务器上传、不保存，刷新或关闭页面即消失。本站没有账号系统，不要求注册，不收集姓名、邮箱等个人信息。","ja":"名前・練習内容・予定などの生成はすべてブラウザ内で行われ、サーバーへの送信や保存は一切ありません。アカウント登録も不要で、個人情報を収集しません。","en":"Every generator on this site (names, practice text, custom calendar dates) runs entirely in your browser. Nothing is uploaded or stored on a server, and closing or refreshing the page erases it. There are no accounts and we do not collect personal information such as names or email addresses."},"The only thing saved in your browser's local storage is your interface-language preference. Our hosting provider (GitHub Pages) may keep access logs under its own privacy policy. If advertising or analytics (such as Google AdSense or Google Analytics) are added in the future, this page will be updated first to explain what is collected, with any consent mechanism required by law. Until then, this site shows no ads and does no cross-site tracking.":{"zh":"本站只在你的浏览器本地存储（localStorage）保存界面语言偏好一项设置，不用于追踪。托管平台（GitHub Pages）可能按其自身政策记录访问日志。如果将来本站接入广告或访问统计（如 Google AdSense / Google Analytics），本页会提前更新说明其数据收集方式，并按相关法规提供必要的同意机制。在此之前，本站不投放广告、不做跨站追踪。","ja":"ブラウザの localStorage には表示言語の設定のみを保存します。ホスティング（GitHub Pages）が自社のポリシーに基づきアクセスログを記録する場合があります。将来、広告やアクセス解析を導入する場合は、事前に本ページを更新してお知らせし、法令上必要な同意の仕組みを用意します。それまで広告の掲載やクロスサイト追跡は行いません。","en":"The only thing saved in your browser's local storage is your interface-language preference. Our hosting provider (GitHub Pages) may keep access logs under its own privacy policy. If advertising or analytics (such as Google AdSense or Google Analytics) are added in the future, this page will be updated first to explain what is collected, with any consent mechanism required by law. Until then, this site shows no ads and does no cross-site tracking."},"5天":{"zh":"5天","ja":"5日","en":"5 days"},"117天":{"zh":"117天","ja":"117日","en":"117 days"},"1/1（五）– 1/3（日）":{"zh":"1/1（五）– 1/3（日）","ja":"1/1（金）– 1/3（日）","en":"1/1(Fri)– 1/3(Sun)"},"3天":{"zh":"3天","ja":"3日","en":"3 days"},"2/5（五）– 2/13（六）":{"zh":"2/5（五）– 2/13（六）","ja":"2/5（金）– 2/13（土）","en":"2/5(Fri)– 2/13(Sat)"},"9天":{"zh":"9天","ja":"9日","en":"9 days"},"1/31（日）、2/14（日）":{"zh":"1/31（日）、2/14（日）","ja":"1/31（日）、2/14（日）","en":"1/31(Sun)、2/14(Sun)"},"4/3（六）– 4/5（一）":{"zh":"4/3（六）– 4/5（一）","ja":"4/3（土）– 4/5（月）","en":"4/3(Sat)– 4/5(Mon)"},"5/1（六）– 5/5（三）":{"zh":"5/1（六）– 5/5（三）","ja":"5/1（土）– 5/5（水）","en":"5/1(Sat)– 5/5(Wed)"},"5/8（六）":{"zh":"5/8（六）","ja":"5/8（土）","en":"5/8(Sat)"},"6/9（三）":{"zh":"6/9（三）","ja":"6/9（水）","en":"6/9(Wed)"},"1天":{"zh":"1天","ja":"1日","en":"1 day"},"9/15（三）":{"zh":"9/15（三）","ja":"9/15（水）","en":"9/15(Wed)"},"10/1（五）– 10/7（四）":{"zh":"10/1（五）– 10/7（四）","ja":"10/1（金）– 10/7（木）","en":"10/1(Fri)– 10/7(Thu)"},"7天":{"zh":"7天","ja":"7日","en":"7 days"},"9/26（日）、10/9（六）":{"zh":"9/26（日）、10/9（六）","ja":"9/26（日）、10/9（土）","en":"9/26(Sun)、10/9(Sat)"},"请12/31（四）1天（2026年）":{"zh":"请12/31（四）1天（2026年）","ja":"有給：12/31（木）（2026年・1日）","en":"Take 12/31(Thu) off (1 day, 2026)"},"4天":{"zh":"4天","ja":"4日","en":"4 days"},"请2/1–2/4共4天":{"zh":"请2/1–2/4共4天","ja":"有給：2/1–2/4（4日）","en":"Take 2/1–2/4 off (4 days)"},"13天":{"zh":"13天","ja":"13日","en":"13 days"},"请4/2（五）1天":{"zh":"请4/2（五）1天","ja":"有給：4/2（金）（1日）","en":"Take 4/2(Fri) off (1 day)"},"请4/6–4/9共4天":{"zh":"请4/6–4/9共4天","ja":"有給：4/6–4/9（4日）","en":"Take 4/6–4/9 off (4 days)"},"请4/30（五）1天":{"zh":"请4/30（五）1天","ja":"有給：4/30（金）（1日）","en":"Take 4/30(Fri) off (1 day)"},"6天":{"zh":"6天","ja":"6日","en":"6 days"},"请5/6、5/7共2天":{"zh":"请5/6、5/7共2天","ja":"有給：5/6、5/7（2日）","en":"Take 5/6, 5/7 off (2 days)"},"请6/7、6/8或6/10、6/11共2天":{"zh":"请6/7、6/8或6/10、6/11共2天","ja":"有給：6/7、6/8または6/10、6/11（2日）","en":"Take 6/7, 6/8 or 6/10, 6/11 off (2 days)"},"请9/13、9/14或9/16、9/17共2天":{"zh":"请9/13、9/14或9/16、9/17共2天","ja":"有給：9/13、9/14または9/16、9/17（2日）","en":"Take 9/13, 9/14 or 9/16, 9/17 off (2 days)"},"请10/8（五）1天":{"zh":"请10/8（五）1天","ja":"有給：10/8（金）（1日）","en":"Take 10/8(Fri) off (1 day)"},"8天":{"zh":"8天","ja":"8日","en":"8 days"},"请9/27–9/30共4天":{"zh":"请9/27–9/30共4天","ja":"有給：9/27–9/30（4日）","en":"Take 9/27–9/30 off (4 days)"},"11天":{"zh":"11天","ja":"11日","en":"11 days"},"16日":{"zh":"16天","ja":"16日","en":"16 days"},"17日":{"zh":"17天","ja":"17日","en":"17 days"},"120日":{"zh":"120天","ja":"120日","en":"120 days"},"6回":{"zh":"6次","ja":"6回","en":"6 times"},"5連休":{"zh":"连休5天","ja":"5連休","en":"5-day break"},"7連休":{"zh":"连休7天","ja":"7連休","en":"7-day break"},"1/1（金）〜1/3（日）":{"zh":"1/1（五）〜1/3（日）","ja":"1/1（金）〜1/3（日）","en":"1/1(Fri)〜1/3(Sun)"},"3日":{"zh":"3天","ja":"3日","en":"3 days"},"1/9（土）〜1/11（月）":{"zh":"1/9（六）〜1/11（一）","ja":"1/9（土）〜1/11（月）","en":"1/9(Sat)〜1/11(Mon)"},"3/20（土）〜3/22（月）":{"zh":"3/20（六）〜3/22（一）","ja":"3/20（土）〜3/22（月）","en":"3/20(Sat)〜3/22(Mon)"},"5/1（土）〜5/5（水）":{"zh":"5/1（六）〜5/5（三）","ja":"5/1（土）〜5/5（水）","en":"5/1(Sat)〜5/5(Wed)"},"5日":{"zh":"5天","ja":"5日","en":"5 days"},"7/17（土）〜7/19（月）":{"zh":"7/17（六）〜7/19（一）","ja":"7/17（土）〜7/19（月）","en":"7/17(Sat)〜7/19(Mon)"},"9/18（土）〜9/20（月）":{"zh":"9/18（六）〜9/20（一）","ja":"9/18（土）〜9/20（月）","en":"9/18(Sat)〜9/20(Mon)"},"10/9（土）〜10/11（月）":{"zh":"10/9（六）〜10/11（一）","ja":"10/9（土）〜10/11（月）","en":"10/9(Sat)〜10/11(Mon)"},"2/12（金）1日":{"zh":"2/12（五）请1天","ja":"2/12（金）1日","en":"2/12 (Fri) — 1 day off"},"4連休":{"zh":"连休4天","ja":"4連休","en":"4-day break"},"2/22（月）1日":{"zh":"2/22（一）请1天","ja":"2/22（月）1日","en":"2/22 (Mon) — 1 day off"},"4/30（金）1日":{"zh":"4/30（五）请1天","ja":"4/30（金）1日","en":"4/30 (Fri) — 1 day off"},"9/21（火）・9/22（水）2日":{"zh":"9/21（二）、9/22（三）请2天","ja":"9/21（火）・9/22（水）2日","en":"9/21 (Tue) & 9/22 (Wed) — 2 days off"},"6連休":{"zh":"连休6天","ja":"6連休","en":"6-day break"},"11/22（月）1日":{"zh":"11/22（一）请1天","ja":"11/22（月）1日","en":"11/22 (Mon) — 1 day off"},"1月1日":{"zh":"1月1日","ja":"1月1日","en":"Jan 1"},"1月11日":{"zh":"1月11日","ja":"1月11日","en":"Jan 11"},"2月11日":{"zh":"2月11日","ja":"2月11日","en":"Feb 11"},"2月23日":{"zh":"2月23日","ja":"2月23日","en":"Feb 23"},"3月21日":{"zh":"3月21日","ja":"3月21日","en":"Mar 21"},"3月22日":{"zh":"3月22日","ja":"3月22日","en":"Mar 22"},"4月29日":{"zh":"4月29日","ja":"4月29日","en":"Apr 29"},"5月3日":{"zh":"5月3日","ja":"5月3日","en":"May 3"},"5月4日":{"zh":"5月4日","ja":"5月4日","en":"May 4"},"5月5日":{"zh":"5月5日","ja":"5月5日","en":"May 5"},"7月19日":{"zh":"7月19日","ja":"7月19日","en":"Jul 19"},"8月11日":{"zh":"8月11日","ja":"8月11日","en":"Aug 11"},"9月20日":{"zh":"9月20日","ja":"9月20日","en":"Sep 20"},"9月23日":{"zh":"9月23日","ja":"9月23日","en":"Sep 23"},"10月11日":{"zh":"10月11日","ja":"10月11日","en":"Oct 11"},"11月3日":{"zh":"11月3日","ja":"11月3日","en":"Nov 3"},"11月23日":{"zh":"11月23日","ja":"11月23日","en":"Nov 23"},"121天":{"zh":"121天","ja":"121日","en":"121 days"},"2/4（四）– 2/10（三）":{"zh":"2/4（四）– 2/10（三）","ja":"2/4（木）– 2/10（水）","en":"2/4(Thu)– 2/10(Wed)"},"2/27（六）– 3/1（一）":{"zh":"2/27（六）– 3/1（一）","ja":"2/27（土）– 3/1（月）","en":"2/27(Sat)– 3/1(Mon)"},"4/3（六）– 4/6（二）":{"zh":"4/3（六）– 4/6（二）","ja":"4/3（土）– 4/6（火）","en":"4/3(Sat)– 4/6(Tue)"},"4/30（五）– 5/2（日）":{"zh":"4/30（五）– 5/2（日）","ja":"4/30（金）– 5/2（日）","en":"4/30(Fri)– 5/2(Sun)"},"10/9（六）– 10/11（一）":{"zh":"10/9（六）– 10/11（一）","ja":"10/9（土）– 10/11（月）","en":"10/9(Sat)– 10/11(Mon)"},"10/23（六）– 10/25（一）":{"zh":"10/23（六）– 10/25（一）","ja":"10/23（土）– 10/25（月）","en":"10/23(Sat)– 10/25(Mon)"},"12/24（五）– 12/26（日）":{"zh":"12/24（五）– 12/26（日）","ja":"12/24（金）– 12/26（日）","en":"12/24(Fri)– 12/26(Sun)"},"12/31（五）– 2028/1/2（日）":{"zh":"12/31（五）– 2028/1/2（日）","ja":"12/31（金）– 2028/1/2（日）","en":"12/31(Fri)– 2028/1/2(Sun)"},"請2/11（四）、2/12（五）共2天":{"zh":"请2/11（四）、2/12（五）共2天","ja":"有給：2/11（木）、2/12（金）（2日）","en":"Take 2/11(Thu), 2/12(Fri) off (2 days)"},"請2/26（五）1天":{"zh":"请2/26（五）1天","ja":"有給：2/26（金）（1日）","en":"Take 2/26(Fri) off (1 day)"},"2/26–3/1，4天":{"zh":"2/26–3/1，4天","ja":"2/26–3/1、4日","en":"2/26–3/1, 4 days"},"請4/7（三）1天":{"zh":"请4/7（三）1天","ja":"有給：4/7（水）（1日）","en":"Take 4/7(Wed) off (1 day)"},"4/3–4/7，5天":{"zh":"4/3–4/7，5天","ja":"4/3–4/7、5日","en":"4/3–4/7, 5 days"},"請5/3（一）1天":{"zh":"请5/3（一）1天","ja":"有給：5/3（月）（1日）","en":"Take 5/3(Mon) off (1 day)"},"4/30–5/3，4天":{"zh":"4/30–5/3，4天","ja":"4/30–5/3、4日","en":"4/30–5/3, 4 days"},"請6/7、6/8或6/10、6/11共2天":{"zh":"请6/7、6/8或6/10、6/11共2天","ja":"有給：6/7、6/8または6/10、6/11（2日）","en":"Take 6/7, 6/8 or 6/10, 6/11 off (2 days)"},"請9/13、9/14或9/16、9/17共2天":{"zh":"请9/13、9/14或9/16、9/17共2天","ja":"有給：9/13、9/14または9/16、9/17（2日）","en":"Take 9/13, 9/14 or 9/16, 9/17 off (2 days)"},"請9/27（一）1天":{"zh":"请9/27（一）1天","ja":"有給：9/27（月）（1日）","en":"Take 9/27(Mon) off (1 day)"},"9/25–9/28，4天":{"zh":"9/25–9/28，4天","ja":"9/25–9/28、4日","en":"9/25–9/28, 4 days"},"請10/12（二）1天":{"zh":"请10/12（二）1天","ja":"有給：10/12（火）（1日）","en":"Take 10/12(Tue) off (1 day)"},"10/9–10/12，4天":{"zh":"10/9–10/12，4天","ja":"10/9–10/12、4日","en":"10/9–10/12, 4 days"},"請10/22（五）1天":{"zh":"请10/22（五）1天","ja":"有給：10/22（金）（1日）","en":"Take 10/22(Fri) off (1 day)"},"10/22–10/25，4天":{"zh":"10/22–10/25，4天","ja":"10/22–10/25、4日","en":"10/22–10/25, 4 days"},"請12/27（一）1天":{"zh":"请12/27（一）1天","ja":"有給：12/27（月）（1日）","en":"Take 12/27(Mon) off (1 day)"},"12/24–12/27，4天":{"zh":"12/24–12/27，4天","ja":"12/24–12/27、4日","en":"12/24–12/27, 4 days"},"請12/30（四）1天":{"zh":"请12/30（四）1天","ja":"有給：12/30（木）（1日）","en":"Take 12/30(Thu) off (1 day)"},"12/30–2028/1/2，4天":{"zh":"12/30–2028/1/2，4天","ja":"12/30–2028/1/2、4日","en":"12/30–2028/1/2, 4 days"},"田 田字格打印模板（免费生成）":{"zh":"田 田字格打印模板（免费生成）","ja":"田 田字格プリント（無料作成）","en":"田 Tianzige Practice Sheet (Free Generator)"},"输入要练的汉字（孩子的姓名、本周生字、古诗都可以），每个字自动排成「范字 → 浅色描红 → 空格临写」。格子大小按毫米设定，打印出来用尺子量就是设定的尺寸。":{"zh":"输入要练的汉字（孩子的姓名、本周生字、古诗都可以），每个字自动排成「范字 → 浅色描红 → 空格临写」。格子大小按毫米设定，打印出来用尺子量就是设定的尺寸。","ja":"練習したい漢字（お子さんの名前、今週の新出漢字、漢詩など）を入力すると、1字ごとに「お手本 → うすい字のなぞり書き → 空白マスに自分で書く」の順に自動で並びます。マスの大きさはmm単位で設定でき、印刷後に定規で測ると設定どおりの大きさになります。","en":"Type the Chinese characters to practice (your child's name, this week's new characters, a poem — anything), and each character is laid out automatically as model → light tracing → blank grid to write on your own. Grid size is set in millimetres, so what you measure with a ruler after printing is exactly the size you set."},"练字内容（空格和标点会被忽略）":{"zh":"练字内容（空格和标点会被忽略）","ja":"練習する文字（空白と句読点は無視されます）","en":"Characters to practice (spaces and punctuation are ignored)"},"格子类型":{"zh":"格子类型","ja":"マスの種類","en":"Grid type"},"田字格":{"zh":"田字格","ja":"田字格","en":"Tianzige (field grid)"},"米字格":{"zh":"米字格","ja":"米字格","en":"Mizige (rice grid)"},"回宫格":{"zh":"回宫格","ja":"回宮格","en":"Huigongge (inner-box grid)"},"方格":{"zh":"方格","ja":"方格（補助線なし）","en":"Plain square grid"},"格子边长":{"zh":"格子边长","ja":"マスの一辺","en":"Grid size"},"描红深浅":{"zh":"描红深浅","ja":"なぞり文字の濃さ","en":"Tracing darkness"},"每字描红格数":{"zh":"每字描红格数","ja":"1字あたりのなぞりマス数","en":"Tracing grids per character"},"末尾空格数":{"zh":"末尾空格数","ja":"最後の空白マス数","en":"Blank grids at the end"},"页眉（姓名/日期）":{"zh":"页眉（姓名/日期）","ja":"ヘッダー（名前／日付）","en":"Header (name / date)"},"田字格、米字格、回宫格怎么选":{"zh":"田字格、米字格、回宫格怎么选","ja":"田字格・米字格・回宮格の選び方","en":"Choosing between Tianzige, Mizige and Huigongge"},"最通用，十字虚线帮助定位笔画的起止和重心，适合幼小衔接和小学低年级。":{"zh":"最通用，十字虚线帮助定位笔画的起止和重心，适合幼小衔接和小学低年级。","ja":"は最も一般的で、十字の点線が画の始点・終点と文字の重心を決める助けになります。就学前〜小学校低学年におすすめです。","en":" is the most common type: the dashed cross helps locate where strokes start and end and where the character's centre of gravity sits. Good for preschool transition and early elementary grades."},"多了两条对角线，斜向笔画（撇、捺）更好找角度，适合开始练结构的时候。":{"zh":"多了两条对角线，斜向笔画（撇、捺）更好找角度，适合开始练结构的时候。","ja":"は対角線が2本加わり、斜めの画（はらいなど）の角度が取りやすくなります。文字の構造を意識し始める時期におすすめです。","en":" adds two diagonal lines, making slanted strokes (such as left- and right-falling strokes) easier to angle. Good when learners start working on character structure."},"内圈提示字应该写多大，专治「字写得满格飞」。":{"zh":"内圈提示字应该写多大，专治「字写得满格飞」。","ja":"は内側の枠で文字の大きさの目安を示し、「マスいっぱいに大きく書きすぎる」癖の矯正に役立ちます。","en":" uses an inner box to show how big the character should be — ideal for fixing the habit of writing characters that fill the whole grid."},"没有辅助线，过渡到独立书写和考试答题卡。":{"zh":"没有辅助线，过渡到独立书写和考试答题卡。","ja":"は補助線がなく、自力で書く練習や試験の解答欄への移行に使えます。","en":" has no guide lines and is for moving on to independent writing and exam answer sheets."},"格子大小建议":{"zh":"格子大小建议","ja":"マスの大きさの目安","en":"Recommended grid sizes"},"学龄前和一年级用 20–25mm，手部控制还不稳，大格子更容易成功；二三年级 16–20mm；四年级以上或成人练字 13–16mm。描红深浅建议从 25% 开始，孩子能独立写出字形后逐步调淡到 10% 左右，最后只留范字和空格。":{"zh":"学龄前和一年级用 20–25mm，手部控制还不稳，大格子更容易成功；二三年级 16–20mm；四年级以上或成人练字 13–16mm。描红深浅建议从 25% 开始，孩子能独立写出字形后逐步调淡到 10% 左右，最后只留范字和空格。","ja":"就学前・1年生は20〜25mmがおすすめです。手のコントロールがまだ安定しないため、大きいマスのほうが成功しやすくなります。2〜3年生は16〜20mm、4年生以上や大人の練習は13〜16mmが目安です。なぞり文字の濃さは25%から始め、自力で字形が書けるようになったら10%程度まで少しずつ薄くし、最後はお手本と空白マスだけにしましょう。","en":"Use 20–25mm for preschoolers and Grade 1 — hand control is still unsteady, and bigger grids make success easier; 16–20mm for Grades 2–3; 13–16mm for Grade 4 and up or adult practice. Start tracing darkness at 25%, fade it gradually to about 10% once your child can form characters independently, and finally keep only the model and blank grids."},"打印出来格子尺寸不对？":{"zh":"打印出来格子尺寸不对？","ja":"印刷したらマスの大きさが合いません","en":"The printed grid size is wrong — why?"},"打印时缩放必须选「实际大小 / 100%」，选「适合页面」会把整页缩小几个百分点。打印一页后用尺子量一个格子，应与设定毫米数一致。":{"zh":"打印时缩放必须选「实际大小 / 100%」，选「适合页面」会把整页缩小几个百分点。打印一页后用尺子量一个格子，应与设定毫米数一致。","ja":"印刷時の倍率は必ず「実際のサイズ／100%」を選んでください。「ページに合わせる」を選ぶと全体が数パーセント縮小されます。1枚印刷してマスを定規で測ると、設定したmm数と一致するはずです。","en":"Print scaling must be set to “Actual size / 100%”; “Fit to page” shrinks the whole page by a few percent. Print one page and measure a grid with a ruler — it should match the millimetre size you set."},"可以一次生成全班的姓名练习纸吗？":{"zh":"可以一次生成全班的姓名练习纸吗？","ja":"クラス全員分の名前練習プリントを一度に作れますか？","en":"Can I generate name practice sheets for a whole class at once?"},"把全班姓名逐行粘贴进来即可，每个字一行；但每人一页、自动印姓名的教师批量功能还在开发计划中（见路线图）。":{"zh":"把全班姓名逐行粘贴进来即可，每个字一行；但每人一页、自动印姓名的教师批量功能还在开发计划中（见路线图）。","ja":"クラス全員の名前を1行ずつ貼り付けると、1字ごとに1行で並びます。ただし、1人1ページで名前も自動印刷する先生向け一括機能はまだ開発予定です（ロードマップ参照）。","en":"Paste the class list in, one name per line, and each character gets its own row. A teacher batch feature that makes one page per student with the name printed automatically is still on the roadmap."},"字体是楷体吗？":{"zh":"字体是楷体吗？","ja":"フォントは楷書体ですか？","en":"Is the font Kaiti (regular script)?"},"优先使用设备自带的楷体（楷体/STKaiti/KaiTi），没有楷体的设备会回退到宋体类字体。不同教材个别字的写法可能略有差异，以老师要求为准。":{"zh":"优先使用设备自带的楷体（楷体/STKaiti/KaiTi），没有楷体的设备会回退到宋体类字体。不同教材个别字的写法可能略有差异，以老师要求为准。","ja":"端末内蔵の楷書体（楷体／STKaiti／KaiTi）を優先して使い、楷書体がない端末では宋朝体系フォントに切り替わります。教材によって一部の字の書き方が少し異なる場合があるため、先生の指示を優先してください。","en":"The sheet prefers your device's built-in Kaiti font (楷体 / STKaiti / KaiTi); devices without Kaiti fall back to a Songti-style font. Individual characters may differ slightly between textbooks — follow your teacher's requirements."},"带拼音的田字格有吗？":{"zh":"带拼音的田字格有吗？","ja":"拼音付きの田字格はありますか？","en":"Is there a Tianzige with pinyin?"},"有，见":{"zh":"有，见","ja":"あります。","en":"Yes — see the "},"拼音田字格生成器":{"zh":"拼音田字格生成器","ja":"拼音田字格ジェネレーター","en":"Pinyin Tianzige generator"},"：一年级常用生字带拼音预设、自定义「字 拼音」输入、看拼音写词语模式。":{"zh":"：一年级常用生字带拼音预设、自定义「字 拼音」输入、看拼音写词语模式。","ja":"：1年生の常用漢字に拼音が付いたプリセット、カスタムの「字 拼音」入力、拼音を見て単語を書くモードがあります。","en":": Grade 1 common characters with pinyin presets, custom “character + pinyin” input, and a write-the-word-from-pinyin mode."},"拼音田字格打印模板（免费生成）":{"zh":"拼音田字格打印模板（免费生成）","ja":"拼音田字格プリント（無料作成）","en":"Pinyin Tianzige Practice Sheet (Free Generator)"},"上方拼音格、下方田字格，一年级生字练习的标准版式。点「一年级常用生字」直接用 96 个带拼音的预设字，或自己输入「字 拼音」——拼音写成 māo 或 mao1 都可以，数字声调会自动转成调号。":{"zh":"上方拼音格、下方田字格，一年级生字练习的标准版式。点「一年级常用生字」直接用 96 个带拼音的预设字，或自己输入「字 拼音」——拼音写成 māo 或 mao1 都可以，数字声调会自动转成调号。","ja":"上段に拼音マス、下段に田字格という、1年生の新出漢字練習の標準レイアウトです。「1年生の常用漢字」を押すと拼音付きプリセット96字をそのまま使えます。自分で「字 拼音」と入力することもでき、拼音は māo でも mao1 でもOKで、数字の声調は自動で声調記号に変換されます。","en":"Pinyin grid on top, Tianzige below — the standard layout for Grade 1 character practice. Tap “Grade 1 common characters” to use 96 preset characters with pinyin, or type your own “character + pinyin” pairs: pinyin can be written as māo or mao1, and number tones are converted to tone marks automatically."},"生字与拼音（每组「字 拼音」，空格或换行分隔，如：猫 mao1 狗 gǒu）":{"zh":"生字与拼音（每组「字 拼音」，空格或换行分隔，如：猫 mao1 狗 gǒu）","ja":"漢字と拼音（「字 拼音」の組を空白または改行で区切る。例：猫 mao1 狗 gǒu）","en":"Characters and pinyin (each pair as “character pinyin”, separated by spaces or line breaks, e.g. 猫 mao1 狗 gǒu)"},"模式":{"zh":"模式","ja":"モード","en":"Mode"},"范字描红（拼音+汉字）":{"zh":"范字描红（拼音+汉字）","ja":"お手本なぞり（拼音＋漢字）","en":"Model tracing (pinyin + character)"},"看拼音写词语（只给拼音）":{"zh":"看拼音写词语（只给拼音）","ja":"拼音を見て単語を書く（拼音のみ）","en":"Write from pinyin (pinyin only)"},"一年级常用生字（96字带拼音）":{"zh":"一年级常用生字（96字带拼音）","ja":"1年生の常用漢字（拼音付き96字）","en":"Grade 1 common characters (96 with pinyin)"},"拼音田字格怎么用":{"zh":"拼音田字格怎么用","ja":"拼音田字格の使い方","en":"How to use the pinyin Tianzige"},"范字描红模式":{"zh":"范字描红模式","ja":"お手本なぞりモード","en":"Model tracing mode"},"适合学新字：每个字先看拼音读一遍，再描红、临写，把字形和读音绑在一起。":{"zh":"适合学新字：每个字先看拼音读一遍，再描红、临写，把字形和读音绑在一起。","ja":"は新しい字を覚えるのに向いています。まず拼音を見て読み、次になぞり書きと自力書きをして、字形と読みを結びつけます。","en":" is for learning new characters: read each one from its pinyin first, then trace it and write it on your own, tying the character's shape to its pronunciation."},"看拼音写词语模式":{"zh":"看拼音写词语模式","ja":"拼音を見て単語を書くモード","en":"Write-from-pinyin mode"},"适合听写前的自测和单元复习：纸上只有拼音，孩子在田字格里写出汉字，写完对照课本自查。预设的 96 个字是幼小衔接和一年级上册最常见的字（天、地、人、你、我、他、一到十、山水花草、爸爸妈妈、春夏秋冬等），拼音按字典读音标注；「一」等字在词组里有变调，朗读时以老师示范为准。":{"zh":"适合听写前的自测和单元复习：纸上只有拼音，孩子在田字格里写出汉字，写完对照课本自查。预设的 96 个字是幼小衔接和一年级上册最常见的字（天、地、人、你、我、他、一到十、山水花草、爸爸妈妈、春夏秋冬等），拼音按字典读音标注；「一」等字在词组里有变调，朗读时以老师示范为准。","ja":"は書き取り前のセルフチェックや単元復習に向いています。紙には拼音だけがあり、子どもが田字格に漢字を書き、終わったら教科書と照らして確認します。プリセットの96字は就学前〜1年生前期で最もよく出る字（天、地、人、你、我、他、一から十、山水花草、爸爸妈妈、春夏秋冬など）で、拼音は辞書の読みで付けています。「一」などは語句の中で声調が変わるため、音読時は先生の見本に従ってください。","en":" is for self-testing before dictation and for unit review: only pinyin is printed, your child writes the characters in the grids, then checks against the textbook. The 96 preset characters are the most common ones in preschool transition and the first half of Grade 1 (天、地、人、你、我、他, one to ten, 山水花草, 爸爸妈妈, 春夏秋冬 and more), with dictionary pronunciations; characters such as 一 change tone inside phrases, so follow the teacher's model when reading aloud."},"自定义本周生字":{"zh":"自定义本周生字","ja":"今週の新出漢字をカスタム入力","en":"Enter this week's characters yourself"},"把老师布置的生字按「字 拼音」逐组输入即可，拼音可以带调号（māo），也可以用数字声调（mao1），ü 可以写成 v 或 u:（如 绿 lv4）。多音字请按课文里的读音填写。格子大小建议一年级用 20mm 左右，拼音格高度会自动按比例缩放。":{"zh":"把老师布置的生字按「字 拼音」逐组输入即可，拼音可以带调号（māo），也可以用数字声调（mao1），ü 可以写成 v 或 u:（如 绿 lv4）。多音字请按课文里的读音填写。格子大小建议一年级用 20mm 左右，拼音格高度会自动按比例缩放。","ja":"先生が出した新出漢字を「字 拼音」の組で順に入力するだけです。拼音は声調記号付き（māo）でも数字声調（mao1）でもよく、ü は v または u: と書けます（例：绿 lv4）。多音字は教科書での読みで入力してください。マスの大きさは1年生なら20mm前後がおすすめで、拼音マスの高さは自動で比例調整されます。","en":"Just enter the characters your teacher assigned as “character + pinyin” pairs. Pinyin may carry tone marks (māo) or number tones (mao1), and ü can be typed as v or u: (e.g. 绿 lv4). For characters with multiple readings, use the reading from the textbook. About 20mm is recommended for Grade 1, and the pinyin grid height scales automatically in proportion."},"拼音的调号标错了怎么办？":{"zh":"拼音的调号标错了怎么办？","ja":"拼音の声調記号が間違っていたら？","en":"What if a pinyin tone mark is wrong?"},"预设 96 字已逐字核对；自定义输入时数字声调按标准规则标调（a、o、e 优先，iu/ui 标在后面一个元音上）。如果发现预设拼音有误，欢迎到本站 GitHub 仓库提 Issue，我们会修正。":{"zh":"预设 96 字已逐字核对；自定义输入时数字声调按标准规则标调（a、o、e 优先，iu/ui 标在后面一个元音上）。如果发现预设拼音有误，欢迎到本站 GitHub 仓库提 Issue，我们会修正。","ja":"プリセット96字は1字ずつ確認済みです。カスタム入力では数字声調が標準ルールで記号化されます（a・o・e を優先し、iu／ui は後ろの母音に付きます）。プリセット拼音の誤りを見つけたら、本サイトのGitHubリポジトリにIssueを立ててください。修正します。","en":"The 96 preset characters have been checked one by one; for custom input, number tones are marked by the standard rules (a, o and e take priority; in iu/ui the mark goes on the second vowel). If you spot an error in a preset pinyin, please open an Issue in this site's GitHub repository and we will fix it."},"打印缩放选「实际大小 / 100%」，不要选「适合页面」。量一下田字格边长，应与设定的毫米数一致。":{"zh":"打印缩放选「实际大小 / 100%」，不要选「适合页面」。量一下田字格边长，应与设定的毫米数一致。","ja":"印刷倍率は「実際のサイズ／100%」を選び、「ページに合わせる」は選ばないでください。田字格の一辺を測ると、設定したmm数と一致するはずです。","en":"Set print scaling to “Actual size / 100%”, not “Fit to page”. Measure one side of a grid — it should match the millimetre size you set."},"可以只要空白拼音田字格模板吗？":{"zh":"可以只要空白拼音田字格模板吗？","ja":"空白の拼音田字格テンプレートだけ印刷できますか？","en":"Can I print just a blank pinyin Tianzige template?"},"可以：把输入框清空后点打印，会生成一页空白的拼音格+田字格模板，格子大小照样可调。":{"zh":"可以：把输入框清空后点打印，会生成一页空白的拼音格+田字格模板，格子大小照样可调。","ja":"できます。入力欄を空にして印刷すると、拼音マス＋田字格の空白テンプレートが1ページ生成され、マスの大きさも調整できます。","en":"Yes: clear the input box and print, and you get a full page of blank pinyin-grid + Tianzige template, with grid size still adjustable."},"和普通田字格有什么区别？":{"zh":"和普通田字格有什么区别？","ja":"通常の田字格との違いは？","en":"How is this different from a regular Tianzige?"},"普通":{"zh":"普通","ja":"通常の","en":"The regular "},"只有汉字格，适合纯练字；拼音田字格每个字上方多一行拼音格，适合一年级「认字+读音」同步练习和看拼音写词语。":{"zh":"只有汉字格，适合纯练字；拼音田字格每个字上方多一行拼音格，适合一年级「认字+读音」同步练习和看拼音写词语。","ja":"は漢字マスだけで、純粋な字の練習に向いています。拼音田字格は各字の上に拼音マスが1行加わり、1年生の「字を覚える＋読み」同時練習や、拼音を見て単語を書く練習に適しています。","en":" has only character grids and suits pure handwriting practice; the pinyin Tianzige adds a pinyin row above each character, suiting Grade 1 practice that pairs character recognition with pronunciation, and writing words from pinyin."},"Aa 英文字帖・四线三格练习纸":{"zh":"Aa 英文字帖・四线三格练习纸","ja":"Aa 英語練習プリント・四線三格（4本線）","en":"Aa English Handwriting — Four-Line Practice Paper"},"每行输入一个练习单元（字母组、单词或句子），自动排成「范写一行 → 描红若干行 → 空白行临写」。留空内容则生成整页空白四线三格纸。":{"zh":"每行输入一个练习单元（字母组、单词或句子），自动排成「范写一行 → 描红若干行 → 空白行临写」。留空内容则生成整页空白四线三格纸。","ja":"1行に1つの練習単位（文字の組み合わせ、単語、文）を入力すると、「お手本1行 → なぞり書き数行 → 空白行に自分で書く」の順に自動で並びます。内容を空にすると、空白の四線三格用紙が1ページ生成されます。","en":"Enter one practice unit per line (a letter group, word or sentence) and it is laid out automatically as one model row → several tracing rows → blank rows to write on your own. Leave the content empty to generate a full page of blank four-line paper."},"练习内容（一行一个）":{"zh":"练习内容（一行一个）","ja":"練習内容（1行に1つ）","en":"Practice content (one per line)"},"行高（四线总高）":{"zh":"行高（四线总高）","ja":"行の高さ（4本線の合計）","en":"Line height (total height of the four lines)"},"描红行数":{"zh":"描红行数","ja":"なぞり行数","en":"Tracing rows"},"空白行数":{"zh":"空白行数","ja":"空白行数","en":"Blank rows"},"第三线标红":{"zh":"第三线标红","ja":"第3線を赤くする","en":"Highlight the third line in red"},"四线三格的字母占格规则":{"zh":"四线三格的字母占格规则","ja":"四線三格での文字の位置ルール","en":"Where letters sit on the four lines"},"四条线自上而下为第一至第四线，":{"zh":"四条线自上而下为第一至第四线，","ja":"4本の線は上から第1〜第4線で、","en":"The four lines are numbered 1 to 4 from the top, and "},"第三线是基线":{"zh":"第三线是基线","ja":"第3線がベースライン","en":"the third line is the baseline"},"，所有字母都「坐」在基线上。小写 a、c、e、m、n、o、r、s、u、v、w、x、z 只占中格；b、d、f、h、k、l 占上中两格；g、p、q、y 占中下两格（尾巴伸到下格）；i、j 的点在上格。大写字母和数字占上中两格。本工具把第三线标红，就是为了让孩子先记住基线。":{"zh":"，所有字母都「坐」在基线上。小写 a、c、e、m、n、o、r、s、u、v、w、x、z 只占中格；b、d、f、h、k、l 占上中两格；g、p、q、y 占中下两格（尾巴伸到下格）；i、j 的点在上格。大写字母和数字占上中两格。本工具把第三线标红，就是为了让孩子先记住基线。","ja":"です。すべての文字はベースラインの上に「座り」ます。小文字 a・c・e・m・n・o・r・s・u・v・w・x・z は真ん中の段だけ、b・d・f・h・k・l は上と真ん中の2段、g・p・q・y は真ん中と下の2段（しっぽが下段に伸びます）を使い、i・j の点は上段に来ます。大文字と数字は上と真ん中の2段を使います。本ツールが第3線を赤くするのは、まずベースラインを覚えてもらうためです。","en":": every letter “sits” on the baseline. Lowercase a, c, e, m, n, o, r, s, u, v, w, x and z use only the middle space; b, d, f, h, k and l use the top and middle spaces; g, p, q and y use the middle and bottom spaces (their tails reach down); the dots of i and j go in the top space. Capital letters and numbers use the top and middle spaces. This tool highlights the third line in red so children learn the baseline first."},"行高怎么选":{"zh":"行高怎么选","ja":"行の高さの選び方","en":"Choosing a line height"},"行高指四条线的总高度。学龄前和一年级用 18–24mm，一二年级 14–18mm，三年级以上 10–14mm，接近普通英语本的格线。先打一页让孩子写一行，确认大小合适再批量打印。":{"zh":"行高指四条线的总高度。学龄前和一年级用 18–24mm，一二年级 14–18mm，三年级以上 10–14mm，接近普通英语本的格线。先打一页让孩子写一行，确认大小合适再批量打印。","ja":"行の高さとは4本線の合計の高さです。就学前・1年生は18〜24mm、1〜2年生は14〜18mm、3年生以上は10〜14mmが目安で、通常の英語ノートの罫線に近くなります。まず1枚印刷してお子さんに1行書かせ、大きさが合うことを確認してからまとめて印刷しましょう。","en":"Line height means the total height of the four lines. Use 18–24mm for preschool and Grade 1, 14–18mm for Grades 1–2, and 10–14mm for Grade 3 and up, close to ordinary English notebook ruling. Print one page first, have your child write a row, and batch-print once the size feels right."},"怎么打印空白四线三格纸？":{"zh":"怎么打印空白四线三格纸？","ja":"空白の四線三格用紙はどう印刷しますか？","en":"How do I print blank four-line paper?"},"把练习内容清空，描红行数设为 0、空白行数调大，就会铺满整页空白格线。":{"zh":"把练习内容清空，描红行数设为 0、空白行数调大，就会铺满整页空白格线。","ja":"練習内容を空にし、なぞり行数を0、空白行数を大きくすると、ページ全体が空白の罫線で埋まります。","en":"Clear the practice content, set tracing rows to 0 and increase blank rows, and the whole page fills with blank ruled lines."},"字母位置和课本略有不同？":{"zh":"字母位置和课本略有不同？","ja":"文字の位置が教科書と少し違います","en":"Letter positions differ slightly from the textbook — why?"},"本工具使用设备自带字体排版，个别字母（如 f、Q）的占格与教材可能略有出入，以老师要求为准。专用描红字体的版本在开发计划中。":{"zh":"本工具使用设备自带字体排版，个别字母（如 f、Q）的占格与教材可能略有出入，以老师要求为准。专用描红字体的版本在开发计划中。","ja":"本ツールは端末内蔵フォントで組版するため、一部の文字（f、Qなど）の位置が教材と少し異なる場合があります。先生の指示を優先してください。専用なぞりフォント版は開発予定です。","en":"This tool typesets with your device's built-in fonts, so a few letters (such as f and Q) may sit slightly differently from the textbook — follow your teacher's requirements. A version with a dedicated tracing font is on the roadmap."},"打印后行高变小了？":{"zh":"打印后行高变小了？","ja":"印刷したら行の高さが小さくなりました","en":"The line height shrank after printing — why?"},"打印缩放选「实际大小 / 100%」，不要选「适合页面」。":{"zh":"打印缩放选「实际大小 / 100%」，不要选「适合页面」。","ja":"印刷倍率は「実際のサイズ／100%」を選び、「ページに合わせる」は選ばないでください。","en":"Set print scaling to “Actual size / 100%”, not “Fit to page”."},"あ ひらがな・カタカナ練習プリント（全46字）":{"zh":"あ 平假名・片假名练习纸（全46字）","ja":"あ ひらがな・カタカナ練習プリント（全46字）","en":"あ Hiragana & Katakana Practice Sheets (All 46 Characters)"},"五十音の行を選ぶか、お子さんの名前などを自由入力してください。1字ごとに「お手本 → うすい字（なぞり書き）→ 空白マス」の順に並びます。十字の補助線つきで、マスの大きさはmm単位で調整できます。":{"zh":"选择五十音的行，或自由输入孩子的名字等。每个字按「范字 → 浅色字（描红）→ 空格」的顺序排列。带十字辅助线，格子大小可按 mm 调整。","ja":"五十音の行を選ぶか、お子さんの名前などを自由入力してください。1字ごとに「お手本 → うすい字（なぞり書き）→ 空白マス」の順に並びます。十字の補助線つきで、マスの大きさはmm単位で調整できます。","en":"Choose a row of the gojuon chart, or freely type your child's name or any other text. Each character is laid out as model → light character (tracing) → blank grid, with dashed cross guides, and grid size adjusts in millimetres."},"プリセット":{"zh":"预设","ja":"プリセット","en":"Preset"},"ひらがな 五十音（清音）":{"zh":"平假名 五十音（清音）","ja":"ひらがな 五十音（清音）","en":"Hiragana gojuon (seion)"},"カタカナ 五十音（清音）":{"zh":"片假名 五十音（清音）","ja":"カタカナ 五十音（清音）","en":"Katakana gojuon (seion)"},"ひらがな 濁点・半濁点":{"zh":"平假名 浊音・半浊音","ja":"ひらがな 濁点・半濁点","en":"Hiragana dakuten & handakuten"},"自由入力（名前など）":{"zh":"自由输入（名字等）","ja":"自由入力（名前など）","en":"Free input (name, etc.)"},"自由入力（プリセットが「自由入力」のときに使います）":{"zh":"自由输入（预设选「自由输入」时使用）","ja":"自由入力（プリセットが「自由入力」のときに使います）","en":"Free input (used when the preset is “Free input”)"},"マスの大きさ":{"zh":"格子大小","ja":"マスの大きさ","en":"Grid size"},"なぞりマス数":{"zh":"描红格数","ja":"なぞりマス数","en":"Tracing grids"},"空白マス数":{"zh":"空格数","ja":"空白マス数","en":"Blank grids"},"縦書き（右から左）":{"zh":"竖排（从右到左）","ja":"縦書き（右から左）","en":"Vertical writing (right to left)"},"名前・日付欄":{"zh":"姓名・日期栏","ja":"名前・日付欄","en":"Name & date fields"},"使い方とコツ":{"zh":"使用方法与小窍门","ja":"使い方とコツ","en":"How to use it, and tips"},"年長さん〜小学1年生のひらがな練習に。まずは自分の名前から始めるのがおすすめです（「自由入力」に名前を入れてください）。マスは年長さんなら25〜30mm、慣れてきたら20mm前後が目安です。十字の補助線は、文字のバランス（中心の位置）を覚える助けになります。":{"zh":"适合幼儿园大班到小学一年级的平假名练习。建议先从自己的名字开始（在「自由输入」里填名字）。格子大小：大班用 25〜30mm，熟练后 20mm 左右为宜。十字辅助线有助于记住文字的平衡（中心位置）。","ja":"年長さん〜小学1年生のひらがな練習に。まずは自分の名前から始めるのがおすすめです（「自由入力」に名前を入れてください）。マスは年長さんなら25〜30mm、慣れてきたら20mm前後が目安です。十字の補助線は、文字のバランス（中心の位置）を覚える助けになります。","en":"For hiragana practice from the final year of kindergarten through Grade 1. Starting with the child's own name is recommended (enter it under “Free input”). Grid size: 25–30mm for kindergarteners, around 20mm once they are used to it. The dashed cross guides help children learn each character's balance (where its centre sits)."},"書き順について（正直なお知らせ）":{"zh":"关于笔顺（坦白说明）","ja":"書き順について（正直なお知らせ）","en":"About stroke order (an honest note)"},"現在のバージョンでは書き順の段階表示（1画ずつ増えるマス）はまだ入っていません。書き順データ（KanjiVG、CC BY-SA）を使った段階表示は開発ロードマップに入れており、対応次第このページに追加します。それまでは、お手本を見ながら書き順を声に出して確認する使い方がおすすめです。":{"zh":"当前版本还没有笔顺分步显示（逐画增加的格子）。使用笔顺数据（KanjiVG，CC BY-SA）的分步显示已列入开发路线图，做好后会加到本页。在此之前，建议看着范字、一边出声确认笔顺一边写。","ja":"現在のバージョンでは書き順の段階表示（1画ずつ増えるマス）はまだ入っていません。書き順データ（KanjiVG、CC BY-SA）を使った段階表示は開発ロードマップに入れており、対応次第このページに追加します。それまでは、お手本を見ながら書き順を声に出して確認する使い方がおすすめです。","en":"The current version does not yet show stroke order step by step (grids that add one stroke at a time). Step-by-step display using stroke-order data (KanjiVG, CC BY-SA) is on the development roadmap and will be added to this page when ready. Until then, we recommend writing while looking at the model and saying the stroke order aloud to check it."},"コンビニで印刷できますか？":{"zh":"可以在便利店打印吗？","ja":"コンビニで印刷できますか？","en":"Can I print this at a convenience store?"},"「印刷 / PDF保存」でPDFを保存し、コンビニのネットプリントに登録すれば印刷できます。倍率は100%（実際のサイズ）を選んでください。":{"zh":"用「打印 / 保存 PDF」保存 PDF，登记到便利店的网络打印即可打印。倍率请选 100%（实际大小）。","ja":"「印刷 / PDF保存」でPDFを保存し、コンビニのネットプリントに登録すれば印刷できます。倍率は100%（実際のサイズ）を選んでください。","en":"Save the PDF with “Print / Save PDF”, register it with a convenience store net-print service, and print it there. Choose 100% scale (actual size)."},"漢字も入れられますか？":{"zh":"汉字也可以输入吗？","ja":"漢字も入れられますか？","en":"Can I enter kanji too?"},"自由入力に漢字を入れればそのまま並びます。ただし書き順表示は未対応です（上記参照）。":{"zh":"在自由输入里填汉字，就会原样排列。不过笔顺显示尚不支持（见上文）。","ja":"自由入力に漢字を入れればそのまま並びます。ただし書き順表示は未対応です（上記参照）。","en":"Yes — type kanji in the free-input field and they will be laid out as-is. Stroke-order display is not supported yet, though (see above)."},"入力した名前は送信されますか？":{"zh":"输入的名字会被发送吗？","ja":"入力した名前は送信されますか？","en":"Is the name I enter sent anywhere?"},"されません。すべてブラウザ内で生成されます。":{"zh":"不会。全部在浏览器内生成。","ja":"されません。すべてブラウザ内で生成されます。","en":"No. Everything is generated inside your browser."},"名字描红生成器（姓名描红）":{"zh":"名字描红生成器（姓名描红）","ja":"名前なぞり書きジェネレーター","en":"Name Tracing Worksheet Generator"},"Name Tracing / 名前なぞり書き":{"zh":"Name Tracing / 名前なぞり書き","ja":"名前なぞり書き / Name Tracing","en":"Name Tracing Worksheet"},"输入孩子的名字，生成一整页姓名描红练习纸：英文名用四线三格、中文名用田字格、日语名用十字格。范字一行、浅色描红若干行、最后留空白行自己写——入园入学前练写自己的名字，三种语言一页搞定。":{"zh":"输入孩子的名字，生成一整页姓名描红练习纸：英文名用四线三格、中文名用田字格、日语名用十字格。范字一行、浅色描红若干行、最后留空白行自己写——入园入学前练写自己的名字，三种语言一页搞定。","ja":"お子さんの名前を入力すると、名前なぞり書き練習プリントが1ページできます。英語の名前は四線三格、中国語の名前は田字格、日本語の名前は十字マスを使います。お手本1行、うすい字のなぞり数行、最後は空白行に自分で書く構成で、入園・入学前に自分の名前を書く練習が、3言語とも1ページで完結します。","en":"Type your child's name and get a full page of name tracing practice: English names on four-line guides, Chinese names in Tianzige grids, Japanese names in cross grids. One model row, several light tracing rows, then blank rows to write independently — practicing their own name before kindergarten or school entry, in three languages on one page."},"English name":{"zh":"英文名字","ja":"英語の名前","en":"English name"},"中文姓名":{"zh":"中文姓名","ja":"中国語","en":"Chinese"},"日本語の名前":{"zh":"日语名字","ja":"日本語の名前","en":"Japanese name"},"Name / 姓名 / 名前":{"zh":"姓名","ja":"名前","en":"Name"},"ふりがな（任意）":{"zh":"注音假名（可选）","ja":"ふりがな（任意）","en":"Furigana (optional)"},"やまだ はな":{"zh":"やまだ はな","ja":"やまだ はな","en":"やまだ はな"},"行高":{"zh":"行高","ja":"行の高さ","en":"Line height"},"A4":{"zh":"A4","ja":"A4","en":"A4"},"Letter":{"zh":"Letter（美式）","ja":"レター","en":"Letter"},"线条颜色 Lines":{"zh":"线条颜色","ja":"罫線の色","en":"Line colour"},"标准（红基线）":{"zh":"标准（红基线）","ja":"標準（赤いベースライン）","en":"Standard (red baseline)"},"蓝红蓝 Blue-Red-Blue":{"zh":"蓝红蓝","ja":"青・赤・青","en":"Blue-Red-Blue"},"一行重复写满":{"zh":"一行重复写满","ja":"1行に繰り返して埋める","en":"Repeat across the row"},"页眉（日期）":{"zh":"页眉（日期）","ja":"ヘッダー（日付）","en":"Header (date)"},"为什么先练写自己的名字":{"zh":"为什么先练写自己的名字","ja":"なぜ最初に自分の名前を練習するのか","en":"Why start by practicing their own name"},"名字是孩子最先想写、也最有动力写好的词：入园入学的用品、作品、签到表都要写名字。姓名描红的顺序是「看范字 → 沿浅色字描 → 在空白行独立写」，一页之内逐步撤掉辅助，比整页描红更能真正学会。英文名用四线三格（第三线是基线，字母坐在线上），中文名用田字格（十字虚线定位笔画），日语名用十字格（ひらがな・漢字都可）。":{"zh":"名字是孩子最先想写、也最有动力写好的词：入园入学的用品、作品、签到表都要写名字。姓名描红的顺序是「看范字 → 沿浅色字描 → 在空白行独立写」，一页之内逐步撤掉辅助，比整页描红更能真正学会。英文名用四线三格（第三线是基线，字母坐在线上），中文名用田字格（十字虚线定位笔画），日语名用十字格（ひらがな・漢字都可）。","ja":"名前は、子どもが最初に書きたがり、最も意欲を持って上手く書こうとする言葉です。入園・入学の持ち物、作品、出席表のすべてに名前を書きます。名前なぞり書きの順序は「お手本を見る → うすい字をなぞる → 空白行に自力で書く」で、1ページの中で補助を少しずつ外していくため、全面なぞり書きよりも本当に身につきます。英語の名前は四線三格（第3線がベースラインで、文字がその上に座ります）、中国語の名前は田字格（十字の点線で画の位置を決めます）、日本語の名前は十字マス（ひらがな・漢字どちらも可）を使います。","en":"A child's name is the first word they want to write and the one they are most motivated to write well: belongings, artwork and sign-in sheets at kindergarten and school all need it. Name tracing goes model → trace the light letters → write independently on blank rows, gradually removing support within a single page, which teaches far more than a full page of tracing. English names use four-line guides (the third line is the baseline letters sit on), Chinese names use Tianzige grids (the dashed cross positions the strokes), and Japanese names use cross grids (hiragana and kanji both work)."},"Name tracing worksheet — how it works":{"zh":"姓名描红练习纸 — 使用方法","ja":"名前なぞり書きプリントの使い方","en":"Name tracing worksheet — how it works"},"Type your child's name and get a printable name tracing worksheet: one solid model row on four-line guides, light tracing rows to follow, then blank rows for independent writing. Choose standard lines or blue-red-blue lines (blue and red guides). Adjust line height in millimetres (18–24mm for preschool, 14–18mm for early elementary), tracing darkness, and paper size (A4 or US Letter). Print at 100% / actual size.":{"zh":"输入孩子的名字，即可得到可打印的姓名描红练习纸：四线三格上一行实色范字、若干行浅色描红、然后是独立书写的空白行。可选标准线条或蓝红蓝线条（蓝色与红色辅助线）。可调整行高（学龄前 18–24mm、小学低年级 14–18mm）、描红深浅和纸张大小（A4 或美式 Letter）。打印请选 100% / 实际大小。","ja":"お子さんの名前を入力すると、印刷できる名前なぞり書きプリントができます。四線三格の上に濃いお手本1行、うすいなぞり行、そして自力で書く空白行が並びます。罫線は標準または青・赤・青（青と赤の補助線）から選べます。行の高さ（就学前18〜24mm、小学校低学年14〜18mm）、なぞり文字の濃さ、用紙サイズ（A4またはUSレター）を調整でき、印刷は100%／実際のサイズでどうぞ。","en":"Type your child's name and get a printable name tracing worksheet: one solid model row on four-line guides, light tracing rows to follow, then blank rows for independent writing. Choose standard lines or blue-red-blue lines (blue and red guides). Adjust line height in millimetres (18–24mm for preschool, 14–18mm for early elementary), tracing darkness, and paper size (A4 or US Letter). Print at 100% / actual size."},"名前なぞり書きプリントの使い方":{"zh":"日语名字描红练习纸的使用方法","ja":"名前なぞり書きプリントの使い方","en":"How to use the Japanese name tracing sheet"},"お子さんの名前（ひらがな・カタカナ・漢字）を入力すると、お手本→うすい字なぞり→空白マスの順に並んだ練習プリントができます。ふりがなも入れられます。入園・入学前に自分の名前を書く練習にどうぞ。書き順の段階表示は今後の対応予定です（現在はお手本と十字補助線のみ）。":{"zh":"输入孩子的名字（平假名・片假名・汉字），即可生成按「范字→浅色字描红→空格」顺序排列的练习纸。也可以填写注音假名。适合入园・入学前练写自己的名字。笔顺分步显示为今后计划（目前只有范字和十字辅助线）。","ja":"お子さんの名前（ひらがな・カタカナ・漢字）を入力すると、お手本→うすい字なぞり→空白マスの順に並んだ練習プリントができます。ふりがなも入れられます。入園・入学前に自分の名前を書く練習にどうぞ。書き順の段階表示は今後の対応予定です（現在はお手本と十字補助線のみ）。","en":"Enter your child's name (hiragana, katakana or kanji) to create a practice sheet laid out as model → light tracing → blank grids. Furigana can be added too. Perfect for practicing their own name before kindergarten or school entry. Step-by-step stroke order is planned for the future (for now, models and cross guides only)."},"名字会被上传吗？":{"zh":"名字会被上传吗？","ja":"名前はアップロードされますか？","en":"Will the name be uploaded?"},"不会。练习纸完全在你的浏览器里生成，名字不会发送到任何服务器，刷新页面即消失。":{"zh":"不会。练习纸完全在你的浏览器里生成，名字不会发送到任何服务器，刷新页面即消失。","ja":"されません。プリントはすべてブラウザ内で生成され、名前がサーバーに送信されることはありません。ページを再読み込みすると消えます。","en":"No. The worksheet is generated entirely in your browser; the name is never sent to any server and disappears when you refresh the page."},"可以给全班每个孩子各生成一页吗？":{"zh":"可以给全班每个孩子各生成一页吗？","ja":"クラス全員分を1人1ページずつ作れますか？","en":"Can I generate one page for every child in the class?"},"描红太淡/太深怎么办？":{"zh":"描红太淡/太深怎么办？","ja":"なぞり文字が薄すぎる／濃すぎる場合は？","en":"What if the tracing is too light or too dark?"},"调「描红深浅」：刚开始用 40–50%，能独立写后逐步调到 15% 左右，最后只留范字和空白行。打印时缩放选「实际大小 / 100%」。":{"zh":"调「描红深浅」：刚开始用 40–50%，能独立写后逐步调到 15% 左右，最后只留范字和空白行。打印时缩放选「实际大小 / 100%」。","ja":"「なぞり文字の濃さ」を調整してください。最初は40〜50%、自力で書けるようになったら15%程度まで少しずつ薄くし、最後はお手本と空白行だけにします。印刷倍率は「実際のサイズ／100%」を選んでください。","en":"Adjust “Tracing darkness”: start at 40–50%, fade gradually to about 15% once they can write independently, and finally keep only the model and blank rows. Print at “Actual size / 100%”."},"中文名带拼音、日语名带書き順吗？":{"zh":"中文名带拼音、日语名带笔顺吗？","ja":"中国語の名前に拼音、日本語の名前に書き順は付きますか？","en":"Do Chinese names get pinyin, and Japanese names stroke order?"},"拼音注音和日语書き順段階表示都在开发计划中；现在中文名是田字格范字+描红，日语名可填ふりがな显示在练习纸上方。":{"zh":"拼音注音和日语笔顺分步显示都在开发计划中；现在中文名是田字格范字+描红，日语名可填注音假名显示在练习纸上方。","ja":"拼音の注音と日本語の書き順段階表示はどちらも開発予定です。現在、中国語の名前は田字格のお手本＋なぞり書き、日本語の名前はふりがなを入力するとプリント上部に表示されます。","en":"Pinyin annotation and Japanese step-by-step stroke order are both on the roadmap. For now, Chinese names get a Tianzige model plus tracing, and Japanese names can show furigana above the practice area."},"原稿用紙ジェネレーター（400字詰め・200字詰め）":{"zh":"原稿用纸生成器（400字格・200字格）","ja":"原稿用紙ジェネレーター（400字詰め・200字詰め）","en":"Genkouyoushi Generator (400- and 200-Character Sheets)"},"空白の原稿用紙テンプレートとして印刷するだけでも、文章を流し込んで清書・なぞり書き用にするのも自由自在。縦書き・横書き、ます目の大きさ（mm）も調整できます。登録不要・無料・透かしなし。":{"zh":"既可直接打印空白原稿用纸模板，也可把文章填入做誊清・描红练习。竖排・横排、格子大小（mm）都可调整。无需注册・免费・无水印。","ja":"空白の原稿用紙テンプレートとして印刷するだけでも、文章を流し込んで清書・なぞり書き用にするのも自由自在。縦書き・横書き、ます目の大きさ（mm）も調整できます。登録不要・無料・透かしなし。","en":"Print it as a blank genkouyoushi (Japanese manuscript paper) template, or flow your text in for fair-copy and tracing practice. Vertical or horizontal writing, and grid size in millimetres, are all adjustable. No sign-up, free, no watermark."},"形式":{"zh":"形式","ja":"形式","en":"Format"},"400字詰め（20字×20行）":{"zh":"400字格（20字×20行）","ja":"400字詰め（20字×20行）","en":"400 characters (20 × 20)"},"200字詰め（20字×10行）":{"zh":"200字格（20字×10行）","ja":"200字詰め（20字×10行）","en":"200 characters (20 × 10)"},"向き":{"zh":"方向","ja":"向き","en":"Direction"},"縦書き":{"zh":"竖排","ja":"縦書き","en":"Vertical"},"横書き":{"zh":"横排","ja":"横書き","en":"Horizontal"},"ます目の大きさ":{"zh":"格子大小","ja":"ます目の大きさ","en":"Grid size"},"題名":{"zh":"标题","ja":"題名","en":"Title"},"題名（空欄なら記入欄）":{"zh":"标题（留空则为填写栏）","ja":"題名（空欄なら記入欄）","en":"Title (leave blank for a write-in field)"},"名前":{"zh":"姓名","ja":"名前","en":"Name"},"名前（空欄なら記入欄）":{"zh":"姓名（留空则为填写栏）","ja":"名前（空欄なら記入欄）","en":"Name (leave blank for a write-in field)"},"段落の最初は1マス空ける":{"zh":"段落开头空一格","ja":"段落の最初は1マス空ける","en":"Indent the first grid of each paragraph"},"なぞり書き（うすい字）":{"zh":"描红（浅色字）","ja":"なぞり書き（うすい字）","en":"Tracing (light characters)"},"文章を流し込む（空欄なら空白の原稿用紙になります。改行＝段落）":{"zh":"填入文章（留空则为空白原稿用纸。换行＝段落）","ja":"文章を流し込む（空欄なら空白の原稿用紙になります。改行＝段落）","en":"Flow in your text (leave blank for blank manuscript paper; line break = new paragraph)"},"ここに作文や手紙の文章を貼り付けてください。1マスに1文字ずつ入ります。":{"zh":"把作文或书信的文章粘贴到这里。一格填一个字。","ja":"ここに作文や手紙の文章を貼り付けてください。1マスに1文字ずつ入ります。","en":"Paste your essay or letter here. One character goes in each grid."},"原稿用紙の使い方":{"zh":"原稿用纸的使用方法","ja":"原稿用紙の使い方","en":"How to use genkouyoushi"},"小学校の作文・読書感想文、中学・高校の小論文練習、履歴書の下書き、手紙の清書まで、原稿用紙は「1マス1文字」で文章量と段落構成を目で確認できるのが強みです。このツールでは、まず空白のまま印刷して手書き用テンプレートとして使う方法と、文章を貼り付けて流し込み、字数確認やなぞり書き練習に使う方法の両方ができます。400字詰めは20字×20行、200字詰めは20字×10行で、どちらもA4用紙に100%倍率で収まります。ます目は標準的な9mmが初期値で、小さいお子さん向けには大きく、字数を詰めたいときは小さく調整してください。":{"zh":"从小学作文・读后感、中学・高中小论文练习、简历草稿到书信誊清，原稿用纸的优势是「一格一字」，文章量和段落结构一目了然。本工具既可留空打印作手写模板，也可粘贴文章填入，用于确认字数或描红练习。400字格为20字×20行、200字格为20字×10行，都能以100%倍率装进A4纸。格子默认是标准的9mm，给小孩子用可调大，想多塞字数可调小。","ja":"小学校の作文・読書感想文、中学・高校の小論文練習、履歴書の下書き、手紙の清書まで、原稿用紙は「1マス1文字」で文章量と段落構成を目で確認できるのが強みです。このツールでは、まず空白のまま印刷して手書き用テンプレートとして使う方法と、文章を貼り付けて流し込み、字数確認やなぞり書き練習に使う方法の両方ができます。400字詰めは20字×20行、200字詰めは20字×10行で、どちらもA4用紙に100%倍率で収まります。ます目は標準的な9mmが初期値で、小さいお子さん向けには大きく、字数を詰めたいときは小さく調整してください。","en":"From elementary-school compositions and book reports to middle- and high-school essay practice, résumé drafts and fair copies of letters, genkouyoushi's strength is one character per grid, so text length and paragraph structure are visible at a glance. With this tool you can print it blank as a handwriting template, or paste text in to check character count or practice tracing. The 400-character format is 20 × 20 and the 200-character format 20 × 10; both fit A4 at 100% scale. Grid size defaults to the standard 9mm — make it bigger for young children, smaller to fit more characters."},"段落の最初を1マス空ける設定は初期状態でオンです。句読点や小さい「ゃ・ゅ・ょ・っ」が行の先頭に来てしまう場合は、前のマスにぶら下げる簡易処理を行います。ただし、行末に開き括弧が来る場合の追い出しなど、完全な禁則処理には未対応です。学校提出用の清書では、印刷後に目視で確認してください。":{"zh":"段落开头空一格的设置默认开启。句读点或小写「ゃ・ゅ・ょ・っ」落到行首时，会做挂到前一格的简易处理。但行尾出现开括号时的推出等完整禁则处理尚不支持。学校提交用誊清请在打印后目视确认。","ja":"段落の最初を1マス空ける設定は初期状態でオンです。句読点や小さい「ゃ・ゅ・ょ・っ」が行の先頭に来てしまう場合は、前のマスにぶら下げる簡易処理を行います。ただし、行末に開き括弧が来る場合の追い出しなど、完全な禁則処理には未対応です。学校提出用の清書では、印刷後に目視で確認してください。","en":"Paragraph indenting (leaving the first grid empty) is on by default. If punctuation or small kana (ゃ・ゅ・ょ・っ) would land at the start of a line, a simple hanging treatment attaches them to the previous grid. Full kinsoku processing — such as pushing out an opening bracket at line end — is not supported, so check school fair copies visually after printing."},"中文说明":{"zh":"中文说明","ja":"中国語の説明","en":"Notes in Chinese"},"这是日本原稿用紙（作文格纸）生成器：400字詰め为20字×20行，200字詰め为20字×10行，支持縦書き（竖排、从右到左）和横書き。留空直接打印就是空白作文纸模板；粘贴文章则自动一字一格排版，还可切换成浅色描红模式给孩子临摹。在日华人家庭给孩子练日语作文、写読書感想文时很好用。打印请选100%实际大小。":{"zh":"这是日本原稿用纸（作文格纸）生成器：400字格为20字×20行，200字格为20字×10行，支持竖排（从右到左）和横排。留空直接打印就是空白作文纸模板；粘贴文章则自动一字一格排版，还可切换成浅色描红模式给孩子临摹。在日华人家庭给孩子练日语作文、写读后感时很好用。打印请选100%实际大小。","ja":"これは日本の原稿用紙（作文用マス目用紙）ジェネレーターです。400字詰めは20字×20行、200字詰めは20字×10行で、縦書き（右から左）と横書きに対応します。空欄のまま印刷すれば空白の作文用紙テンプレートになり、文章を貼り付けると1マス1文字で自動組版され、うすい字のなぞり書きモードに切り替えてお子さんに練習させることもできます。日本在住の中国人家庭で、お子さんの日本語作文や読書感想文の練習に便利です。印刷は100%（実際のサイズ）を選んでください。","en":"This is a Japanese genkouyoushi (composition grid paper) generator: the 400-character format is 20 × 20 and the 200-character format 20 × 10, with vertical (right-to-left) and horizontal writing. Print it blank for a blank composition-paper template, or paste text to typeset it automatically one character per grid, with a light tracing mode for children to copy. Handy for Chinese families in Japan practicing Japanese compositions and book reports. Print at 100% actual size."},"空白の原稿用紙だけ印刷できますか？":{"zh":"可以只打印空白原稿用纸吗？","ja":"空白の原稿用紙だけ印刷できますか？","en":"Can I print just blank manuscript paper?"},"できます。文章欄を空欄のまま印刷すれば、ます目だけのテンプレートになります。400字詰め・200字詰め、縦書き・横書きを選べます。":{"zh":"可以。文章栏留空打印，就是只有格子的模板。可选400字格・200字格、竖排・横排。","ja":"できます。文章欄を空欄のまま印刷すれば、ます目だけのテンプレートになります。400字詰め・200字詰め、縦書き・横書きを選べます。","en":"Yes. Print with the text field blank and you get a grids-only template, in 400- or 200-character format, vertical or horizontal."},"400字を超える文章はどうなりますか？":{"zh":"超过400字的文章会怎样？","ja":"400字を超える文章はどうなりますか？","en":"What happens to text longer than 400 characters?"},"自動で次のページに続きます。ページごとに題名・名前欄が付きます。印刷時はページ単位で改ページされます。":{"zh":"自动续到下一页。每页都带标题・姓名栏。打印时按页分页。","ja":"自動で次のページに続きます。ページごとに題名・名前欄が付きます。印刷時はページ単位で改ページされます。","en":"It continues automatically onto the next page. Each page has its own title and name fields, and printing breaks page by page."},"禁則処理（句読点のぶら下げ）は対応していますか？":{"zh":"支持禁则处理（句读点悬挂）吗？","ja":"禁則処理（句読点のぶら下げ）は対応していますか？","en":"Is kinsoku processing (hanging punctuation) supported?"},"句読点・小書き仮名・閉じ括弧が行頭に来る場合のぶら下げは簡易対応しています。行末の開き括弧の追い出しなど完全な禁則処理は未対応なので、提出用清書では印刷後の確認をお願いします。":{"zh":"句读点・小写假名・闭括号落到行首时的悬挂有简易支持。行尾开括号推出等完整禁则处理尚不支持，提交用誊清请打印后确认。","ja":"句読点・小書き仮名・閉じ括弧が行頭に来る場合のぶら下げは簡易対応しています。行末の開き括弧の追い出しなど完全な禁則処理は未対応なので、提出用清書では印刷後の確認をお願いします。","en":"Hanging treatment for punctuation, small kana and closing brackets at line start is supported in a simple form. Full kinsoku processing, such as pushing out opening brackets at line end, is not supported, so please check fair copies for submission after printing."},"班级批量（老师用）":{"zh":"班级批量（老师用）","ja":"クラス一括（先生用）","en":"Class set (for teachers)"},"全班名单（一行一个名字，最多 40 人）":{"zh":"全班名单（一行一个名字，最多 40 人）","ja":"名簿（1行に1人、最大40人）","en":"Class list (one name per line, up to 40)"},"可以。勾选「班级批量（老师用）」，把全班名单一行一个粘贴进去（最多 40 人），每人自动生成一页，点打印一次全部打出。名单只在浏览器本地处理，不上传。":{"zh":"可以。勾选「班级批量（老师用）」，把全班名单一行一个粘贴进去（最多 40 人），每人自动生成一页，点打印一次全部打出。名单只在浏览器本地处理，不上传。","ja":"できます。「クラス一括（先生用）」にチェックして名簿を1行に1人ずつ貼り付けると（最大40人）、1人1ページ自動作成され、印刷ボタンでまとめて印刷できます。名簿はブラウザ内だけで処理され、アップロードされません。","en":"Yes. Tick \"Class set (for teachers)\", paste the class list one name per line (up to 40), and one page is generated per child — print once to get them all. The list is processed only in your browser and never uploaded."},"幼儿数学练习纸（加减法・数字描红）":{"zh":"幼儿数学练习纸（加减法・数字描红）","ja":"幼児算数プリント（足し算・引き算・数字なぞり書き）","en":"Kids Math Worksheets (Addition, Subtraction & Number Tracing)"},"10以内 / 20以内加减法随机出题，横式竖式可选，附答案页方便家长批改；也有0–9数字描红大格。每次点「换一套题」都是新题，免费打印、不用注册。":{"zh":"10以内 / 20以内加减法随机出题，横式竖式可选，附答案页方便家长批改；也有0–9数字描红大格。每次点「换一套题」都是新题，免费打印、不用注册。","ja":"10まで・20までの足し算と引き算をランダムに出題。横式・筆算（縦式）が選べ、答えのページ付きで丸つけも簡単です。0〜9の数字なぞり書きの大きなマスもあります。「新しい問題」を押すたびに新しい問題に。無料印刷・登録不要。","en":"Random addition and subtraction within 10 or 20, in horizontal or vertical format, with an answer key page for easy checking; plus big 0–9 number-tracing grids. Every click of “New set” makes fresh problems. Free to print, no sign-up."},"练习类型":{"zh":"练习类型","ja":"練習の種類","en":"Practice type"},"加减法练习":{"zh":"加减法练习","ja":"足し算・引き算","en":"Addition & subtraction"},"数字描红（0–9）":{"zh":"数字描红（0–9）","ja":"数字なぞり書き（0〜9）","en":"Number tracing (0–9)"},"范围":{"zh":"范围","ja":"範囲","en":"Range"},"10以内":{"zh":"10以内","ja":"10まで","en":"Within 10"},"20以内":{"zh":"20以内","ja":"20まで","en":"Within 20"},"运算":{"zh":"运算","ja":"計算","en":"Operation"},"加减混合":{"zh":"加减混合","ja":"足し算と引き算","en":"Mixed + and −"},"只加法":{"zh":"只加法","ja":"足し算のみ","en":"Addition only"},"只减法":{"zh":"只减法","ja":"引き算のみ","en":"Subtraction only"},"题目数量":{"zh":"题目数量","ja":"問題数","en":"Number of problems"},"题型":{"zh":"题型","ja":"形式","en":"Format"},"横式":{"zh":"横式","ja":"横式","en":"Horizontal"},"竖式":{"zh":"竖式","ja":"筆算（縦式）","en":"Vertical"},"描红格大小":{"zh":"描红格大小","ja":"なぞりマスの大きさ","en":"Tracing grid size"},"附答案页":{"zh":"附答案页","ja":"答えのページ付き","en":"Include answer key"},"姓名・日期栏":{"zh":"姓名・日期栏","ja":"名前・日付欄","en":"Name & date line"},"🔀 换一套题":{"zh":"🔀 换一套题","ja":"🔀 新しい問題","en":"🔀 New set"},"怎么用这张练习纸":{"zh":"怎么用这张练习纸","ja":"このプリントの使い方","en":"How to use this worksheet"},"幼儿园大班到小学一年级，数学启蒙的核心是「数感」：先会数、会写数字，再理解加减。建议顺序是先用数字描红模式把0–9写顺（范字→浅色描红→空白格），再做10以内加减法，最后进阶到20以内（涉及进位退位）。每天一页、10分钟，比周末刷一叠更有效。题目每次随机生成且同一页尽量不重复，点「换一套题」即可刷新；答案页单独分页打印，家长批改不用自己算。":{"zh":"幼儿园大班到小学一年级，数学启蒙的核心是「数感」：先会数、会写数字，再理解加减。建议顺序是先用数字描红模式把0–9写顺（范字→浅色描红→空白格），再做10以内加减法，最后进阶到20以内（涉及进位退位）。每天一页、10分钟，比周末刷一叠更有效。题目每次随机生成且同一页尽量不重复，点「换一套题」即可刷新；答案页单独分页打印，家长批改不用自己算。","ja":"年長から小学1年生の算数入門で大切なのは「数の感覚」です。まず数える・数字を書く、それから足し算と引き算へ。おすすめの順番は、数字なぞり書きで0〜9をすらすら書けるようにし（見本→うすい文字をなぞる→空白マス）、次に10までの計算、最後に繰り上がり・繰り下がりのある20まで。毎日1ページ・10分が、週末にまとめてやるより効果的です。問題は毎回ランダムに作られ、同じページ内ではなるべく重なりません。「新しい問題」で更新でき、答えは別ページに印刷されるので丸つけも簡単です。","en":"For kindergarten through first grade, the core of early math is number sense: first count and write numbers, then understand addition and subtraction. A good order is number tracing for 0–9 (model → light tracing → blank grid), then addition/subtraction within 10, and finally within 20 (with carrying and borrowing). One page a day for 10 minutes beats a weekend stack. Problems are generated randomly with as few repeats on a page as possible — click “New set” to refresh; the answer key prints on its own page so parents don't have to work it out."},"20以内加减法包括进位退位吗？":{"zh":"20以内加减法包括进位退位吗？","ja":"20までの計算には繰り上がり・繰り下がりが含まれますか？","en":"Does within-20 include carrying and borrowing?"},"包括。加法结果不超过20、减法不出现负数，所以会出现如 8+7、15−6 这类需要进位退位的题。刚开始建议先练10以内。":{"zh":"包括。加法结果不超过20、减法不出现负数，所以会出现如 8+7、15−6 这类需要进位退位的题。刚开始建议先练10以内。","ja":"含まれます。足し算の答えは20以下、引き算で負の数は出ないので、8+7 や 15−6 のような繰り上がり・繰り下がりの問題が出ます。最初は10までから始めるのがおすすめです。","en":"Yes. Sums stay at or below 20 and subtraction never goes negative, so you'll see problems like 8+7 and 15−6 that need carrying or borrowing. Start with within 10."},"题目会重复吗？":{"zh":"题目会重复吗？","ja":"問題は重なりますか？","en":"Will problems repeat?"},"同一页内尽量不重复（程序去重）。但10以内纯加法的组合总数有限，题目数量设得太多时可能出现少量重复或实际题数少于设定值。":{"zh":"同一页内尽量不重复（程序去重）。但10以内纯加法的组合总数有限，题目数量设得太多时可能出现少量重复或实际题数少于设定值。","ja":"同じページ内ではなるべく重ならないようにしています（プログラムで重複を除去）。ただし10までの足し算だけでは組み合わせの総数が限られるため、問題数を多く設定すると少し重なったり、実際の問題数が設定より少なくなったりすることがあります。","en":"Problems on the same page are de-duplicated as far as possible. But addition-only within 10 has a limited number of combinations, so with a very high problem count you may see a few repeats, or fewer problems than set."},"答案页可以不打印吗？":{"zh":"答案页可以不打印吗？","ja":"答えのページを印刷しないことはできますか？","en":"Can I skip printing the answer key?"},"可以，取消勾选「附答案页」即可；或者在打印对话框里只选第一页。":{"zh":"可以，取消勾选「附答案页」即可；或者在打印对话框里只选第一页。","ja":"できます。「答えのページ付き」のチェックを外すか、印刷ダイアログで1ページ目だけを選んでください。","en":"Yes — uncheck “Include answer key”, or select only the first page in the print dialog."},"竖式适合几岁？":{"zh":"竖式适合几岁？","ja":"筆算（縦式）は何歳からですか？","en":"What age is the vertical format for?"},"竖式（笔算）一般小学一、二年级学进位退位时用；幼儿园阶段建议横式，先理解加减的含义。":{"zh":"竖式（笔算）一般小学一、二年级学进位退位时用；幼儿园阶段建议横式，先理解加减的含义。","ja":"筆算は一般に小学1・2年生で繰り上がり・繰り下がりを学ぶときに使います。幼児期は横式で、まず足し算と引き算の意味を理解するのがおすすめです。","en":"Vertical (column) format is usually for grades 1–2, when children learn carrying and borrowing. For preschoolers, use the horizontal format and focus on what addition and subtraction mean."},"儿童奖励表・好习惯打卡表（贴纸集点表）":{"zh":"儿童奖励表・好习惯打卡表（贴纸集点表）","ja":"ごほうび表・習慣チェック表（シール台紙）","en":"Kids Reward Chart & Habit Tracker (Sticker Chart)"},"刷牙、早睡、读书、练琴……把想养成的习惯写进去，生成一周或一个月的打卡表，打印贴在墙上。做到一天涂一颗星，集满换奖励——对幼儿比讲道理管用得多。":{"zh":"刷牙、早睡、读书、练琴……把想养成的习惯写进去，生成一周或一个月的打卡表，打印贴在墙上。做到一天涂一颗星，集满换奖励——对幼儿比讲道理管用得多。","ja":"はみがき、早寝、読書、ピアノの練習……身につけたい習慣を書き込んで、1週間版または1ヶ月版のチェック表を作り、印刷して壁に貼りましょう。できたら1日1つ星を塗って、集まったらごほうびと交換。幼児には言葉で説明するよりずっと効果的です。","en":"Brushing teeth, early bedtime, reading, piano practice… write in the habits you want to build, generate a one-week or one-month chart, print it and stick it on the wall. Color a star each day it's done and trade a full row for a reward — far more effective for young kids than lectures."},"孩子名字":{"zh":"孩子名字","ja":"お子さんの名前","en":"Child's name"},"如：小明":{"zh":"如：小明","ja":"例：ゆい","en":"e.g. Emma"},"周期":{"zh":"周期","ja":"期間","en":"Period"},"一周（7天）":{"zh":"一周（7天）","ja":"1週間（7日）","en":"One week (7 days)"},"一月（31天）":{"zh":"一月（31天）","ja":"1ヶ月（31日）","en":"One month (31 days)"},"打卡样式":{"zh":"打卡样式","ja":"チェックの形","en":"Mark style"},"☆ 星星（涂色）":{"zh":"☆ 星星（涂色）","ja":"☆ 星（ぬる）","en":"☆ Stars (color in)"},"☐ 方框（打勾）":{"zh":"☐ 方框（打勾）","ja":"☐ 四角（チェック）","en":"☐ Boxes (tick)"},"○ 圆圈（贴纸）":{"zh":"○ 圆圈（贴纸）","ja":"○ 丸（シール）","en":"○ Circles (stickers)"},"奖励目标":{"zh":"奖励目标","ja":"ごほうび目標","en":"Reward goal"},"如：集满星星去动物园":{"zh":"如：集满星星去动物园","ja":"例：星が集まったら動物園","en":"e.g. Zoo trip when the stars are full"},"预设习惯":{"zh":"预设习惯","ja":"習慣プリセット","en":"Habit preset"},"中文预设":{"zh":"中文预设","ja":"中国語プリセット","en":"Chinese preset"},"日本語プリセット":{"zh":"日语预设","ja":"日本語プリセット","en":"Japanese preset"},"English preset":{"zh":"英语预设","ja":"英語プリセット","en":"English preset"},"自定义（不覆盖）":{"zh":"自定义（不覆盖）","ja":"カスタム（上書きしない）","en":"Custom (don't overwrite)"},"习惯清单（一行一个，可自由增减改名；行首可加 emoji 图标）":{"zh":"习惯清单（一行一个，可自由增减改名；行首可加 emoji 图标）","ja":"習慣リスト（1行に1つ。自由に追加・削除・名前変更できます。行頭に絵文字アイコンも付けられます）","en":"Habit list (one per line; add, remove or rename freely; an emoji icon can go at the start of a line)"},"打卡表为什么管用":{"zh":"打卡表为什么管用","ja":"チェック表が効く理由","en":"Why a habit chart works"},"3–7岁孩子对抽象的「要养成好习惯」没感觉，但对「今天星星涂上了没有」非常在意。打卡表把行为变成看得见的进度：每天固定时间（比如睡前）一起回顾、涂星，本身就是仪式感。建议习惯别贪多，3–5个足够；奖励目标写具体（去动物园、选一本绘本），比「表现好有奖励」有效。一周表适合刚开始或短期挑战（戒夜奶、自己穿衣服），一月表适合长期习惯（读书、练琴）。打印后贴在孩子够得着、看得见的地方，冰箱门和书桌前最好。":{"zh":"3–7岁孩子对抽象的「要养成好习惯」没感觉，但对「今天星星涂上了没有」非常在意。打卡表把行为变成看得见的进度：每天固定时间（比如睡前）一起回顾、涂星，本身就是仪式感。建议习惯别贪多，3–5个足够；奖励目标写具体（去动物园、选一本绘本），比「表现好有奖励」有效。一周表适合刚开始或短期挑战（戒夜奶、自己穿衣服），一月表适合长期习惯（读书、练琴）。打印后贴在孩子够得着、看得见的地方，冰箱门和书桌前最好。","ja":"3〜7歳の子は「良い習慣を身につけよう」という抽象的な話にはピンときませんが、「今日の星は塗れたかな」にはとても敏感です。チェック表は行動を目に見える進み具合に変えます。毎日決まった時間（たとえば寝る前）に一緒に振り返って星を塗ること自体が儀式になります。習慣は欲張らず3〜5個で十分。ごほうび目標は具体的に（動物園に行く、絵本を1冊選ぶ）書くほうが、「いい子にしたらごほうび」より効きます。1週間版は始めたばかりの頃や短期チャレンジ（夜中のミルク卒業、自分で着替える）に、1ヶ月版は読書やピアノなど長期の習慣に。印刷したら子どもの手が届き、目に入る場所へ。冷蔵庫の扉や机の前がおすすめです。","en":"Children aged 3–7 don't respond to the abstract idea of “building good habits”, but they care a lot about whether today's star got colored. A chart turns behavior into visible progress: reviewing the day and coloring the star together at a set time (say, before bed) becomes a ritual in itself. Don't overload it — 3–5 habits is plenty; and make the reward concrete (a zoo trip, choosing a picture book) rather than “a reward for being good”. The one-week chart suits beginners and short challenges (dropping the night feed, dressing independently); the one-month chart suits long-term habits like reading or piano. Print it and put it where your child can reach and see it — the fridge door or in front of the desk works best."},"习惯可以自己改吗？":{"zh":"习惯可以自己改吗？","ja":"習慣は自分で変えられますか？","en":"Can I edit the habits?"},"可以。清单里一行一个习惯，随意增减改名，行首加 emoji 图标孩子更容易认。预设只是起点。":{"zh":"可以。清单里一行一个习惯，随意增减改名，行首加 emoji 图标孩子更容易认。预设只是起点。","ja":"できます。リストに1行1習慣で、自由に追加・削除・名前変更ができます。行頭に絵文字アイコンを付けると子どもが分かりやすくなります。プリセットは出発点にすぎません。","en":"Yes. One habit per line — add, remove or rename freely, and an emoji at the start of the line helps your child recognize it. The presets are just a starting point."},"一月表打印出来会不会太小？":{"zh":"一月表打印出来会不会太小？","ja":"1ヶ月版は印刷すると小さくなりませんか？","en":"Will the one-month chart print too small?"},"一月表自动按横向（landscape）排版，31天格子在A4上每格约6.5mm，涂星或贴小贴纸都够用。打印时请选100%实际大小。":{"zh":"一月表自动按横向（landscape）排版，31天格子在A4上每格约6.5mm，涂星或贴小贴纸都够用。打印时请选100%实际大小。","ja":"1ヶ月版は自動で横向き（landscape）にレイアウトされ、31日分のマスはA4で1マス約6.5mm。星を塗るにも小さなシールを貼るにも十分です。印刷時は実際のサイズ（100%）を選んでください。","en":"The one-month chart is laid out in landscape automatically; each of the 31 cells is about 6.5 mm on A4 — enough to color a star or stick a small sticker. Print at 100% (actual size)."},"几岁开始用打卡表合适？":{"zh":"几岁开始用打卡表合适？","ja":"何歳からチェック表を使うのがよいですか？","en":"What age is a habit chart good for?"},"3岁左右能理解「涂星星」就可以开始，先从2–3个简单习惯（刷牙、收玩具）入手；小学生可以自己管理一月表。":{"zh":"3岁左右能理解「涂星星」就可以开始，先从2–3个简单习惯（刷牙、收玩具）入手；小学生可以自己管理一月表。","ja":"「星を塗る」が分かる3歳ごろから始められます。まずははみがきやお片付けなど簡単な習慣を2〜3個から。小学生なら1ヶ月版を自分で管理できます。","en":"Around age 3, once a child understands “coloring the star”, is a good start — begin with 2–3 simple habits (brushing teeth, tidying toys). School-age kids can manage the one-month chart themselves."},"名字和习惯会上传吗？":{"zh":"名字和习惯会上传吗？","ja":"名前や習慣は送信されますか？","en":"Are the name and habits uploaded?"},"不会。全部在浏览器里生成，不上传服务器。":{"zh":"不会。全部在浏览器里生成，不上传服务器。","ja":"されません。すべてブラウザの中で生成され、サーバーには送られません。","en":"No. Everything is generated in your browser and never uploaded to a server."},"お支度ボード 無料テンプレート｜朝の支度・夜の支度チェック表":{"zh":"晨间/晚间流程板 免费模板｜早晨准备・睡前准备打卡表","ja":"お支度ボード 無料テンプレート｜朝の支度・夜の支度チェック表","en":"Morning & Evening Routine Chart — Free Template | Getting-Ready Checklist"},"「早くして！」を減らす一番の近道は、やることを目に見える順番にすること。朝の支度・夜の支度を絵つきの手順カードにして印刷し、玄関や洗面所に貼るだけ。できたら丸にチェック（シールでもOK）。名前入り・手順は自由に書き換えられます。入園・入学準備にも。":{"zh":"想少说「快点！」，最有效的办法是把要做的事按看得见的顺序排好。把早晨准备、睡前准备做成带图的步骤卡，打印贴在玄关或洗手间即可。做完在圆圈里打勾（贴贴纸也可以）。可加名字、步骤可自由改写。也适合入园入学准备。","ja":"「早くして！」を減らす一番の近道は、やることを目に見える順番にすること。朝の支度・夜の支度を絵つきの手順カードにして印刷し、玄関や洗面所に貼るだけ。できたら丸にチェック（シールでもOK）。名前入り・手順は自由に書き換えられます。入園・入学準備にも。","en":"The quickest way to say “hurry up!” less is to put what needs doing in a visible order. Turn morning and evening routines into picture step cards, print them, and stick them by the door or in the bathroom. Tick the circle when done (stickers work too). Add your child's name and edit every step freely. Great for kindergarten and school readiness."},"お子さんの名前":{"zh":"孩子名字","ja":"お子さんの名前","en":"Child's name"},"例：はな":{"zh":"如：小明","ja":"例：はな","en":"e.g. Emma"},"種類":{"zh":"类型","ja":"種類","en":"Type"},"☀️ 朝の支度ボード":{"zh":"☀️ 早晨流程板","ja":"☀️ 朝の支度ボード","en":"☀️ Morning routine board"},"🌙 夜の支度ボード":{"zh":"🌙 睡前流程板","ja":"🌙 夜の支度ボード","en":"🌙 Evening routine board"},"🗓 1週間チェック表":{"zh":"🗓 一周打卡表","ja":"🗓 1週間チェック表","en":"🗓 One-week check chart"},"年齢プリセット":{"zh": "年龄预设", "ja": "年齢プリセット", "en": "Age preset"},"表示":{"zh": "显示", "ja": "表示", "en": "Display"},"🖼 絵だけ（文字なし）":{"zh": "🖼 纯图（无文字）", "ja": "🖼 絵だけ（文字なし）", "en": "🖼 Pictures only (no words)"},"🖼✏️ 絵＋ことば":{"zh": "🖼✏️ 图＋文字", "ja": "🖼✏️ 絵＋ことば", "en": "🖼✏️ Picture + words"},"🕐 ことば＋時刻":{"zh": "🕐 文字＋时刻", "ja": "🕐 ことば＋時刻", "en": "🕐 Words + times"},"お支度ボード 無料テンプレート｜年齢別 朝の支度・夜の支度チェック表":{"zh": "お支度ボード 免费模板｜按年龄的晨间・晚间流程表", "ja": "お支度ボード 無料テンプレート｜年齢別 朝の支度・夜の支度チェック表", "en": "Free routine chart template | Morning & evening charts by age"},"「早くして！」を減らす一番の近道は、やることを目に見える順番にすること。朝の支度・夜の支度を絵つきの手順カードにして印刷し、玄関や洗面所に貼るだけ。できたら丸にチェック（シールでもOK）。2歳・3歳は文字なしの絵だけ、4〜6歳は絵＋ことば、小学生は時刻つき——年齢プリセットを選ぶだけ。名前入り・手順は自由に書き換えられます。入園・入学準備にも。":{"zh": "减少「快点！」的最好办法，是把要做的事变成看得见的顺序。把晨间・晚间流程做成带图步骤卡打印出来，贴在玄关或洗手间，做完一步在圆圈里打勾（贴贴纸也可以）。2–3岁纯图无字、4–6岁图＋文字、小学生带时刻——选年龄预设即可。可改名字、自由增删步骤，也适合入园入学准备。", "ja": "「早くして！」を減らす一番の近道は、やることを目に見える順番にすること。朝の支度・夜の支度を絵つきの手順カードにして印刷し、玄関や洗面所に貼るだけ。できたら丸にチェック（シールでもOK）。2歳・3歳は文字なしの絵だけ、4〜6歳は絵＋ことば、小学生は時刻つき——年齢プリセットを選ぶだけ。名前入り・手順は自由に書き換えられます。入園・入学準備にも。", "en": "The fastest way to say “hurry up!” less is to make the steps visible, in order. Print morning and evening routine cards and stick them by the door or sink; sticker or tick the circle when each step is done. Pictures only for ages 2–3, picture + words for 4–6, times for school kids — just pick an age preset. Add a name, edit any step; great for kindergarten readiness."},"2歳ごろから使えます。年齢プリセット「2〜3歳」を選ぶと文字なしの大きな絵だけ・6ステップになり、字が読めなくても順番が分かります。4〜6歳は絵＋ことば、小学生は時刻つきプリセットで時計を見て動く練習ができます。":{"zh": "2岁左右就可以用。选年龄预设「2–3岁」会变成无字大图、6个步骤，不识字也能看懂顺序。4–6岁是图＋文字，小学生有带时刻的预设，可以练习看时钟行动。", "ja": "2歳ごろから使えます。年齢プリセット「2〜3歳」を選ぶと文字なしの大きな絵だけ・6ステップになり、字が読めなくても順番が分かります。4〜6歳は絵＋ことば、小学生は時刻つきプリセットで時計を見て動く練習ができます。", "en": "From about age 2. The “Ages 2–3” preset gives big pictures with no words and just 6 steps, so pre-readers can follow the order. Ages 4–6 get picture + words, and school kids get times on every step to practise watching the clock."},"👶 2〜3歳・絵だけ":{"zh": "👶 2–3岁・纯图", "ja": "👶 2〜3歳・絵だけ", "en": "👶 Ages 2–3 · pictures"},"🧒 4〜6歳・絵＋ことば":{"zh": "🧒 4–6岁・图＋文字", "ja": "🧒 4〜6歳・絵＋ことば", "en": "🧒 Ages 4–6 · pic + words"},"🎒 小学生・時刻つき":{"zh": "🎒 小学生・带时刻", "ja": "🎒 小学生・時刻つき", "en": "🎒 School · with times"},"チェック欄":{"zh":"打卡栏","ja":"チェック欄","en":"Check column"},"○ 丸（シール・はんこ）":{"zh":"○ 圆圈（贴纸・盖章）","ja":"○ 丸（シール・はんこ）","en":"○ Circle (sticker / stamp)"},"☆ 星（ぬる）":{"zh":"☆ 星星（涂色）","ja":"☆ 星（ぬる）","en":"☆ Star (color in)"},"☐ 四角（チェック）":{"zh":"☐ 方框（打勾）","ja":"☐ 四角（チェック）","en":"☐ Square (tick)"},"手順（1行に1つ、順番どおりに。行頭の絵文字は自由に変更できます）":{"zh":"步骤（一行一个，按顺序排列。行首 emoji 可自由修改）","ja":"手順（1行に1つ、順番どおりに。行頭の絵文字は自由に変更できます）","en":"Steps (one per line, in order. The emoji at the start of each line can be changed freely)"},"お支度ボードの使い方":{"zh":"流程板的使用方法","ja":"お支度ボードの使い方","en":"How to use the routine board"},"お支度ボードは、朝や夜にやることを「絵＋短い言葉＋順番」で見せるボードです。3〜6歳の子は、耳で聞いた指示よりも、目で見て確認できる手順のほうがずっと動きやすくなります。使い方は簡単で、印刷して子どもの目の高さ（玄関・洗面所・子ども部屋のドアなど）に貼り、終わった手順の丸にシールを貼る・はんこを押す・色をぬる、それだけです。「次は何だっけ？」と聞かれたら、答える代わりにボードを指さすのがコツ。自分で確認して動けた経験が、「自分でできた」という自信につながります。":{"zh":"流程板是把早晨和晚上要做的事用「图＋短句＋顺序」呈现的板子。3〜6岁的孩子，比起听口头指令，看着确认步骤要容易行动得多。用法很简单：打印后贴在孩子眼睛的高度（玄关、洗手间、儿童房门等），做完一步就在圆圈里贴贴纸、盖章或涂色，就这样。孩子问「接下来是什么？」时，不要直接回答，而是指向板子——这是关键。自己确认、自己行动的经验，会变成「我自己做到了」的自信。","ja":"お支度ボードは、朝や夜にやることを「絵＋短い言葉＋順番」で見せるボードです。3〜6歳の子は、耳で聞いた指示よりも、目で見て確認できる手順のほうがずっと動きやすくなります。使い方は簡単で、印刷して子どもの目の高さ（玄関・洗面所・子ども部屋のドアなど）に貼り、終わった手順の丸にシールを貼る・はんこを押す・色をぬる、それだけです。「次は何だっけ？」と聞かれたら、答える代わりにボードを指さすのがコツ。自分で確認して動けた経験が、「自分でできた」という自信につながります。","en":"A routine board shows what to do in the morning and evening as picture + short words + order. Children aged 3–6 act far more easily on steps they can see and check than on spoken instructions. It's simple to use: print it, stick it at your child's eye level (entryway, bathroom, bedroom door), and put a sticker, stamp or color in the circle for each finished step. When they ask “what's next?”, point to the board instead of answering — that's the trick. Checking and moving on their own builds the confidence of “I did it myself”."},"手順は家庭の生活に合わせて自由に書き換えられます。幼稚園・保育園の朝なら「起きる→トイレ→顔を洗う→着替える→朝ごはん→歯みがき→かばんチェック→いってきます」、小学校入学前後は「ランドセルに教科書」「ハンカチ・ティッシュ」「水筒」などの持ち物チェックを足すと忘れ物が減ります。夜の支度は「明日の準備を先に終わらせる」のがポイントで、翌朝のバタバタがぐっと減ります。手順は多すぎると逆効果なので、まずは6〜8個から始めるのがおすすめです。":{"zh":"步骤可按家庭生活自由改写。幼儿园、保育园的早晨可以是「起床→上厕所→洗脸→换衣服→吃早饭→刷牙→检查书包→我出发了」；小学入学前后加上「课本放进书包」「手帕・纸巾」「水壶」等物品检查，能减少忘带东西。睡前准备的要点是「先把明天的准备做完」，第二天早上的手忙脚乱会大为减少。步骤太多反而适得其反，建议先从6〜8个开始。","ja":"手順は家庭の生活に合わせて自由に書き換えられます。幼稚園・保育園の朝なら「起きる→トイレ→顔を洗う→着替える→朝ごはん→歯みがき→かばんチェック→いってきます」、小学校入学前後は「ランドセルに教科書」「ハンカチ・ティッシュ」「水筒」などの持ち物チェックを足すと忘れ物が減ります。夜の支度は「明日の準備を先に終わらせる」のがポイントで、翌朝のバタバタがぐっと減ります。手順は多すぎると逆効果なので、まずは6〜8個から始めるのがおすすめです。","en":"Edit the steps to fit your family's life. For a kindergarten morning: “wake up → toilet → wash face → get dressed → breakfast → brush teeth → bag check → off we go”. Around starting elementary school, adding item checks like “books in the school bag”, “handkerchief & tissues” and “water bottle” cuts down on forgotten things. For the evening, the key is finishing tomorrow's preparation first, which makes the next morning far less frantic. Too many steps backfires, so start with 6–8."},"入園・入学準備に":{"zh":"用于入园・入学准备","ja":"入園・入学準備に","en":"For kindergarten & school readiness"},"入園・入学の前後は生活リズムが大きく変わり、朝の支度が一番の山場になります。入園の1〜2ヶ月前からお支度ボードで「朝の流れ」を体に覚えさせておくと、4月の新生活がスムーズです。名前入りにすると「自分のボード」という意識が強くなり、やる気も上がります。1週間チェック表モードは、毎日できたかどうかを記録する版で、ごほうびシール台紙として使えます。長く続けたい習慣づくりには":{"zh":"入园入学前后生活节奏变化很大，早晨准备是最难的一关。提前1〜2个月用流程板让孩子把「早晨流程」记在身体里，4月的新生活就会顺利很多。加上名字后，「这是我的板子」的意识更强，积极性也更高。一周打卡表模式是记录每天是否做到的版本，可作奖励贴纸台纸。想长期养成的习惯，请用","ja":"入園・入学の前後は生活リズムが大きく変わり、朝の支度が一番の山場になります。入園の1〜2ヶ月前からお支度ボードで「朝の流れ」を体に覚えさせておくと、4月の新生活がスムーズです。名前入りにすると「自分のボード」という意識が強くなり、やる気も上がります。1週間チェック表モードは、毎日できたかどうかを記録する版で、ごほうびシール台紙として使えます。長く続けたい習慣づくりには","en":"Around starting kindergarten or school, daily rhythms change a lot and the morning routine becomes the biggest hurdle. Using a routine board for 1–2 months beforehand to learn the “morning flow” by heart makes the new life in April much smoother. Adding the child's name strengthens the sense that “this is my board” and boosts motivation. The one-week check chart mode records whether each day was done and works as a reward sticker sheet. For habits you want to keep up long-term, try the "},"習慣チェック表・ごほうびシール台紙":{"zh":"习惯打卡表・奖励贴纸台纸","ja":"習慣チェック表・ごほうびシール台紙","en":"habit chart & reward sticker sheet"},"、名前の練習には":{"zh":"，练习写名字请用","ja":"、名前の練習には","en":", for name practice the "},"名前なぞり書きプリント":{"zh":"姓名描红练习纸","ja":"名前なぞり書きプリント","en":"name tracing worksheet"},"、入園グッズの準備には":{"zh":"，准备入园用品请用","ja":"、入園グッズの準備には","en":", and for kindergarten supplies the "},"入園準備パック":{"zh":"入园准备包","ja":"入園準備パック","en":"kindergarten readiness pack"},"もあわせてどうぞ。":{"zh":"，也请一并使用。","ja":"もあわせてどうぞ。","en":" as well."},"何歳から使えますか？":{"zh":"几岁开始可以用？","ja":"何歳から使えますか？","en":"From what age can it be used?"},"絵を見て「次はこれ」が分かる3歳ごろから使えます。文字が読めなくても絵文字アイコンで判断できるようにしてあるので、入園前から大丈夫です。小学生には持ち物チェック中心の内容に書き換えてください。":{"zh":"从能看着图明白「接下来是这个」的3岁左右就可以用。即使不识字也能靠 emoji 图标判断，入园前也没问题。小学生请改写成以物品检查为主的内容。","ja":"絵を見て「次はこれ」が分かる3歳ごろから使えます。文字が読めなくても絵文字アイコンで判断できるようにしてあるので、入園前から大丈夫です。小学生には持ち物チェック中心の内容に書き換えてください。","en":"From around age 3, when a child can look at a picture and tell “this is next”. The emoji icons work even before they can read, so it's fine before kindergarten. For elementary schoolers, rewrite it around item checks."},"手順は変えられますか？":{"zh":"步骤可以修改吗？","ja":"手順は変えられますか？","en":"Can I change the steps?"},"はい。手順の欄は1行に1つ、自由に増減・並び替え・書き換えができます。行頭の絵文字も好きなものに変えられます。朝・夜・1週間チェックを切り替えると、その種類の定番手順が入ります（書き換えた内容は上書きされるので、切り替え前にコピーをおすすめします）。":{"zh":"可以。步骤栏一行一个，可自由增减、排序、改写。行首 emoji 也可换成喜欢的。切换早晨／睡前／一周打卡时，会填入该类型的标准步骤（改写的内容会被覆盖，建议切换前先复制保存）。","ja":"はい。手順の欄は1行に1つ、自由に増減・並び替え・書き換えができます。行頭の絵文字も好きなものに変えられます。朝・夜・1週間チェックを切り替えると、その種類の定番手順が入ります（書き換えた内容は上書きされるので、切り替え前にコピーをおすすめします）。","en":"Yes. One step per line — add, remove, reorder and rewrite freely, and change the leading emoji to whatever you like. Switching between morning, evening and one-week check loads that type's standard steps (your edits will be overwritten, so copy them first)."},"毎日チェックする版はありますか？":{"zh":"有每天打卡的版本吗？","ja":"毎日チェックする版はありますか？","en":"Is there a version for daily checking?"},"「1週間チェック表」モードが、曜日ごとにできたかどうかを記録する版です。1ヶ月単位で続けたい場合は":{"zh":"「一周打卡表」模式就是按星期记录是否做到的版本。想以一个月为单位坚持的话，请用","ja":"「1週間チェック表」モードが、曜日ごとにできたかどうかを記録する版です。1ヶ月単位で続けたい場合は","en":"The “one-week check chart” mode records each day of the week. To keep it up for a whole month, use the one-month version of the "},"習慣チェック表":{"zh":"习惯打卡表","ja":"習慣チェック表","en":"habit chart"},"の1ヶ月版をご利用ください。":{"zh":"的一月版。","ja":"の1ヶ月版をご利用ください。","en":"."},"印刷のコツは？":{"zh":"打印有什么窍门？","ja":"印刷のコツは？","en":"Any printing tips?"},"A4・実際のサイズ（100%）で印刷してください。「ページに合わせる」を選ぶと小さくなります。毎日使うものなので、クリアファイルに入れるかラミネートすると長持ちし、ホワイトボードマーカーで書いて消す使い方もできます。":{"zh":"请用 A4、实际大小（100%）打印。选「适合页面」会变小。每天都要用，装进透明文件袋或过塑更耐用，也可以用白板笔写了再擦。","ja":"A4・実際のサイズ（100%）で印刷してください。「ページに合わせる」を選ぶと小さくなります。毎日使うものなので、クリアファイルに入れるかラミネートすると長持ちし、ホワイトボードマーカーで書いて消す使い方もできます。","en":"Print on A4 at actual size (100%). “Fit to page” will shrink it. Since it's used every day, a clear file or lamination makes it last, and you can write on it with a whiteboard marker and wipe it clean."},"名前や手順は送信されますか？":{"zh":"名字和步骤会被发送吗？","ja":"名前や手順は送信されますか？","en":"Are the name and steps sent anywhere?"},"されません。すべてブラウザの中で生成され、サーバーには送られません。":{"zh":"不会。全部在浏览器里生成，不会发送到服务器。","ja":"されません。すべてブラウザの中で生成され、サーバーには送られません。","en":"No. Everything is generated in your browser and never sent to a server."},"入园入学准备包（免费打印组合包）":{"zh":"入园入学准备包（免费打印组合包）","ja":"入園・入学準備パック（無料印刷セット）","en":"Kindergarten Readiness Pack (Free Printable Set)"},"输入孩子名字，一次打印整套入园准备材料：物品清单（日本版含上履き・給食袋等入园用品）、自我介绍卡、名字描红、数字 1–10 描红、三语情绪表达卡、给老师的话卡。共 6 页，分页打印，免费样本全套可用。":{"zh":"输入孩子名字，一次打印整套入园准备材料：物品清单（日本版含上履き・給食袋等入园用品）、自我介绍卡、名字描红、数字 1–10 描红、三语情绪表达卡、给老师的话卡。共 6 页，分页打印，免费样本全套可用。","ja":"お子さんの名前を入れるだけで、入園準備の印刷物をまとめて作れます。持ち物リスト（日本版は上履き・給食袋など園用品入り）、自己紹介カード、名前なぞり書き、数字1〜10のなぞり書き、三言語の気持ちカード、先生への連絡カード。全6ページ、ページごとに印刷でき、無料サンプルとして全ページ使えます。","en":"Type your child's name once and print the whole kindergarten readiness set: a supplies checklist (the Japanese edition includes uwabaki indoor shoes, lunch bags and other kindergarten items), an all-about-me card, name tracing, number 1–10 tracing, trilingual feelings cards, and a note-to-teacher card. Six pages in total, printed page by page — the free sample is fully usable."},"如：小明 / ゆい / Emma":{"zh":"如：小明 / ゆい / Emma","ja":"例：ゆい / 小明 / Emma","en":"e.g. Emma / ゆい / 小明"},"年龄":{"zh":"年龄","ja":"年齢","en":"Age"},"如：4":{"zh":"如：4","ja":"例：4","en":"e.g. 4"},"喜欢的东西":{"zh":"喜欢的东西","ja":"好きなもの","en":"Favorite things"},"如：恐龙 / ねこ / trains":{"zh":"如：恐龙 / ねこ / trains","ja":"例：ねこ / 恐龙 / trains","en":"e.g. trains / ねこ / 恐龙"},"清单版本":{"zh":"清单版本","ja":"リストの版","en":"Checklist edition"},"日本版（入園準備）":{"zh":"日本版（入園準備）","ja":"日本版（入園準備）","en":"Japanese edition (kindergarten supplies)"},"中文通用版":{"zh":"中文通用版","ja":"中国語・汎用版","en":"Chinese (general)"},"English (general)":{"zh":"英语通用版","ja":"英語・汎用版","en":"English (general)"},"入园准备包里有什么":{"zh":"入园准备包里有什么","ja":"入園準備パックの内容","en":"What's inside the readiness pack"},"清单里的物品和我家幼儿园要求的不一样怎么办？":{"zh":"清单里的物品和我家幼儿园要求的不一样怎么办？","ja":"リストの持ち物がうちの園の指定と違う場合は？","en":"What if the checklist doesn't match our kindergarten's list?"},"清单是常见用品的参考汇总，各园要求不同，请以园方发的入园须知为准。打印后可以手写增删；日本版特意标了上履き・給食袋等容易漏的日本园特有物品。":{"zh":"清单是常见用品的参考汇总，各园要求不同，请以园方发的入园须知为准。打印后可以手写增删；日本版特意标了上履き・給食袋等容易漏的日本园特有物品。","ja":"リストはよくある用品の参考まとめです。園ごとに指定が違うので、園から配られる入園案内を優先してください。印刷後に手書きで追加・削除もできます。日本版では、上履き・給食袋など忘れやすい日本の園特有の用品を特に入れています。","en":"The checklist is a reference roundup of common items; every kindergarten differs, so follow the guidance your school sends. You can add or cross out items by hand after printing. The Japanese edition deliberately includes easy-to-miss Japan-specific items like uwabaki indoor shoes and lunch bags."},"名字描红支持哪种文字？":{"zh":"名字描红支持哪种文字？","ja":"名前なぞり書きはどの文字に対応していますか？","en":"Which scripts does name tracing support?"},"中文名自动进田字格，英文名上四线三格（基线标红），假名进十字格。混排名字按字符逐个进格。想要更细的尺寸与行数控制，可以用本站的姓名描红生成器单独做。":{"zh":"中文名自动进田字格，英文名上四线三格（基线标红），假名进十字格。混排名字按字符逐个进格。想要更细的尺寸与行数控制，可以用本站的姓名描红生成器单独做。","ja":"中国語の名前は自動で田字格に、英語の名前は4線（ベースラインは赤）に、かなは十字マスに入ります。混ざった名前は1文字ずつマスに入ります。サイズや行数を細かく調整したい場合は、当サイトの名前なぞり書き生成ツールで別に作れます。","en":"Chinese names go into tianzige grids, English names onto four-line paper (baseline in red), and kana into cross-grid cells. Mixed names are placed character by character. For finer control of size and rows, use this site's name tracing generator separately."},"这是免费的吗？完整包什么时候有？":{"zh":"这是免费的吗？完整包什么时候有？","ja":"無料ですか？完全版はいつ出ますか？","en":"Is it free? When will the full pack be available?"},"本页 6 页整套免费打印。分龄完整包（更多主题练习与活动页）还在计划中，上线前不会收费，也没有假的购买按钮——现在看到的都能直接打。":{"zh":"本页 6 页整套免费打印。分龄完整包（更多主题练习与活动页）还在计划中，上线前不会收费，也没有假的购买按钮——现在看到的都能直接打。","ja":"このページの6ページは全て無料で印刷できます。年齢別の完全版（テーマ練習や活動ページを増やしたもの）は計画中で、公開前に課金したり、偽の購入ボタンを置いたりはしません。今見えているものは全てそのまま印刷できます。","en":"All six pages here print free. The fuller age-by-age pack (more themed practice and activity pages) is still in the works; there will be no charge before it launches and no fake buy buttons — everything you see now can be printed as is."},"孩子名字会上传吗？":{"zh":"孩子名字会上传吗？","ja":"お子さんの名前は送信されますか？","en":"Is my child's name uploaded?"},"不会。全部在浏览器里生成，不上传服务器。打印时请选「实际大小 / 100%」，格子尺寸才准确。":{"zh":"不会。全部在浏览器里生成，不上传服务器。打印时请选「实际大小 / 100%」，格子尺寸才准确。","ja":"されません。すべてブラウザの中で生成され、サーバーには送られません。印刷時は「実際のサイズ / 100%」を選ぶとマスの大きさが正確になります。","en":"No. Everything is generated in your browser and never uploaded. Print at “actual size / 100%” so the grid sizes stay accurate."},"Weekly Print Club 每周主题练习包":{"zh":"Weekly Print Club 每周主题练习包","ja":"Weekly Print Club 週間テーマプリントパック","en":"Weekly Print Club — Weekly Themed Printable Pack"},"不用自己想这周练什么：一个主题、三语同练。首期主题「Animals 动物」共 5 页——英文单词四线描红、中文汉字田字格描红、日语假名十字格描红、观察任务单、成果展示卡。输入孩子名字，整包打印。":{"zh":"不用自己想这周练什么：一个主题、三语同练。首期主题「Animals 动物」共 5 页——英文单词四线描红、中文汉字田字格描红、日语假名十字格描红、观察任务单、成果展示卡。输入孩子名字，整包打印。","ja":"今週なにを練習するか、自分で考えなくて大丈夫。1つのテーマを三言語で練習します。第1弾テーマ「どうぶつ Animals」は全5ページ——英単語の4線なぞり、中国語漢字の田字格なぞり、日本語かなの十字マスなぞり、観察ミッション、成果カード。お子さんの名前を入れて、まとめて印刷できます。","en":"No need to decide what to practice this week: one theme, practiced in three languages. Our first theme, “Animals”, has five pages — English words traced on four-line paper, Chinese characters in tianzige grids, Japanese kana in cross-grid cells, an observation mission sheet, and a completion card. Enter your child's name and print the whole pack."},"本周日期":{"zh":"本周日期","ja":"今週の日付","en":"This week's dates"},"如：12月15日–12月21日":{"zh":"如：12月15日–12月21日","ja":"例：12月15日〜12月21日","en":"e.g. Dec 15 – Dec 21"},"Weekly Print Club 是什么":{"zh":"Weekly Print Club 是什么","ja":"Weekly Print Club とは","en":"What is the Weekly Print Club?"},"每周都会更新新主题吗？":{"zh":"每周都会更新新主题吗？","ja":"毎週新しいテーマに更新されますか？","en":"Will there be a new theme every week?"},"这是计划中的节奏：首期 Animals 先上线验证，后续主题（食物、颜色与形状、季节节日等）陆续追加。页面结构已预留换主题，更新时本页内容会直接换新一期。":{"zh":"这是计划中的节奏：首期 Animals 先上线验证，后续主题（食物、颜色与形状、季节节日等）陆续追加。页面结构已预留换主题，更新时本页内容会直接换新一期。","ja":"それが計画しているペースです。第1弾 Animals をまず公開して様子を見て、続くテーマ（食べ物、色と形、季節と行事など）を順次追加します。ページはテーマ交換に対応した作りで、更新時はこのページが新しい号に切り替わります。","en":"That's the planned rhythm: the first Animals pack is live to test the waters, and later themes (food, colors and shapes, seasons and festivals, and more) will be added over time. The page is built for theme swaps, so when it updates this page becomes the new issue."},"只想练一种语言，可以只打一页吗？":{"zh":"只想练一种语言，可以只打一页吗？","ja":"1つの言語だけ練習したい場合、1ページだけ印刷できますか？","en":"Can I print just one page for one language?"},"可以。打印对话框里选择需要的页码即可，每页都是独立完整的练习。":{"zh":"可以。打印对话框里选择需要的页码即可，每页都是独立完整的练习。","ja":"できます。印刷ダイアログで必要なページ番号を選んでください。各ページは独立した完結した練習になっています。","en":"Yes. Just select the page you need in the print dialog — every page is a complete practice sheet on its own."},"完整合集包要收费吗？":{"zh":"完整合集包要收费吗？","ja":"完全な合集パックは有料ですか？","en":"Will the full collection pack cost money?"},"整季/整年主题合集包在计划中，尚未上线，也没有预售按钮。当前这一包整套免费，先打先练。":{"zh":"整季/整年主题合集包在计划中，尚未上线，也没有预售按钮。当前这一包整套免费，先打先练。","ja":"シーズン／年間テーマ合集パックは計画中で、まだ公開されておらず、予約販売のボタンもありません。今のこのパックは全ページ無料なので、まず印刷して練習してください。","en":"A season-long / year-long theme collection is in the works but not yet available, and there is no pre-order button. This pack is completely free — print it and start practicing."},"名字会上传吗？":{"zh":"名字会上传吗？","ja":"名前は送信されますか？","en":"Is the name uploaded?"},"不会。全部在浏览器里生成。打印时请选「实际大小 / 100%」，格子尺寸才准确。":{"zh":"不会。全部在浏览器里生成。打印时请选「实际大小 / 100%」，格子尺寸才准确。","ja":"されません。すべてブラウザの中で生成されます。印刷時は「実際のサイズ / 100%」を選ぶとマスの大きさが正確になります。","en":"No. Everything is generated in your browser. Print at “actual size / 100%” so the grid sizes stay accurate."},"孩子的多语言护照（免费样本 3 页）":{"zh":"孩子的多语言护照（免费样本 3 页）","ja":"子どもの多言語パスポート（無料サンプル3ページ）","en":"My Child's Multilingual Passport (Free 3-Page Sample)"},"给同时接触中文、日语、英语的孩子一本自己的「语言探索护照」：封面写上名字，「我的语言」页勾选会说的语言、对照第一批单词，学习印章页集 ABC / 漢字 / ひらがな 成就章。打印对折装订，就是一本成长记录小册子。":{"zh":"给同时接触中文、日语、英语的孩子一本自己的「语言探索护照」：封面写上名字，「我的语言」页勾选会说的语言、对照第一批单词，学习印章页集 ABC / 漢字 / ひらがな 成就章。打印对折装订，就是一本成长记录小册子。","ja":"中国語・日本語・英語に同時に触れるお子さんに、自分だけの「ことば探検パスポート」を。表紙に名前を書き、「わたしの言葉」ページで話せる言葉にチェックして最初の単語を見比べ、学習スタンプページで ABC / 漢字 / ひらがな の達成スタンプを集めます。印刷して二つ折りに綴じれば、成長記録の小冊子になります。","en":"Give a child growing up with Chinese, Japanese and English their own “language explorer passport”: write their name on the cover, tick the languages they speak and compare a first set of words on the “My Languages” page, and collect ABC / 漢字 / ひらがな achievement stamps on the stamp page. Print, fold and bind it into a little record booklet of their growth."},"出生年份":{"zh":"出生年份","ja":"生まれた年","en":"Birth year"},"如：2022":{"zh":"如：2022","ja":"例：2022","en":"e.g. 2022"},"多语言护照是什么":{"zh":"多语言护照是什么","ja":"多言語パスポートとは","en":"What is the multilingual passport?"},"样本只有 3 页，完整版有什么？":{"zh":"样本只有 3 页，完整版有什么？","ja":"サンプルは3ページだけですか？完全版には何がありますか？","en":"The sample is only 3 pages — what's in the full version?"},"完整版计划包含更多单词对照页、节日页、去过的国家页和作品页，做成 12 页左右的小册子。尚未上线，也没有预售——样本先打印装订起来用。":{"zh":"完整版计划包含更多单词对照页、节日页、去过的国家页和作品页，做成 12 页左右的小册子。尚未上线，也没有预售——样本先打印装订起来用。","ja":"完全版には単語対照ページ、行事ページ、行った国のページ、作品ページなどを増やし、12ページほどの小冊子にする計画です。まだ公開されておらず、予約販売もありません。まずはサンプルを印刷して綴じて使ってください。","en":"The full version is planned to add more word-comparison pages, festival pages, countries-visited pages and artwork pages, as a booklet of about 12 pages. It isn't out yet and there's no pre-order — print and bind the sample first."},"怎么装订成小册子？":{"zh":"怎么装订成小册子？","ja":"小冊子に綴じる方法は？","en":"How do I bind it into a booklet?"},"3 页按顺序打印，对折后在折线处订两颗订书钉，或用针线简单线装。想更耐用可以先过塑封面页，或装进透明文件袋。":{"zh":"3 页按顺序打印，对折后在折线处订两颗订书钉，或用针线简单线装。想更耐用可以先过塑封面页，或装进透明文件袋。","ja":"3ページを順番に印刷し、二つ折りにして折り目にホッチキスを2か所打つか、針と糸で簡単に綴じてください。長持ちさせたい場合は表紙をラミネートするか、クリアファイルに入れるのもおすすめです。","en":"Print the three pages in order, fold them in half, and put two staples along the fold — or stitch simply with needle and thread. For durability, laminate the cover or slip it into a clear file."},"印章格怎么用？":{"zh":"印章格怎么用？","ja":"スタンプ欄はどう使いますか？","en":"How do the stamp circles work?"},"孩子达成一项（认全 ABC、会写 10 个汉字、读完第一本小故事）就在圆圈里盖章、贴星星贴纸或画个笑脸，并写上日期。仪式感比奖励本身更重要。":{"zh":"孩子达成一项（认全 ABC、会写 10 个汉字、读完第一本小故事）就在圆圈里盖章、贴星星贴纸或画个笑脸，并写上日期。仪式感比奖励本身更重要。","ja":"お子さんが1つ達成したら（ABCを全部覚えた、漢字を10個書けるようになった、最初の小さな物語を読み終えた）、丸の中にスタンプを押す・星シールを貼る・笑顔を描いて、日付を書きましょう。ごほうびそのものより、儀式感が大切です。","en":"When your child achieves something (knows the whole ABC, can write 10 Chinese characters, finishes a first little story), stamp the circle, add a star sticker or draw a smiley, and write the date. The ritual matters more than the reward itself."},"不会。全部在浏览器里生成，不上传服务器。打印时请选「实际大小 / 100%」。":{"zh":"不会。全部在浏览器里生成，不上传服务器。打印时请选「实际大小 / 100%」。","ja":"されません。すべてブラウザの中で生成され、サーバーには送られません。印刷時は「実際のサイズ / 100%」を選んでください。","en":"No. Everything is generated in your browser and never uploaded. Print at “actual size / 100%”."},"幼儿涂色画":{"zh":"幼儿涂色画","ja":"幼児の塗り絵","en":"Coloring Pages for Toddlers"},"塗り絵 / Coloring Pages":{"zh":"涂色画 / Coloring Pages","ja":"塗り絵 / Coloring Pages","en":"Coloring Pages / 塗り絵"},"为 2–5 岁幼儿设计的大轮廓粗线稿，区域大、好涂、不容易涂出界。选一张打印，或整套一次打印装订成涂色册。线稿均为本站原创绘制。":{"zh":"为 2–5 岁幼儿设计的大轮廓粗线稿，区域大、好涂、不容易涂出界。选一张打印，或整套一次打印装订成涂色册。线稿均为本站原创绘制。","ja":"2〜5歳向けにデザインした、大きな輪郭と太い線の塗り絵です。塗る範囲が広く、はみ出しにくいのが特長。1枚選んで印刷しても、全て印刷して塗り絵ブックに綴じてもOK。線画はすべて当サイトのオリジナルです。","en":"Bold outlines and big areas designed for ages 2–5 — easy to color and hard to go outside the lines. Print one page, or print the whole set and bind it into a coloring book. All line art is original to this site."},"选择图案":{"zh":"选择图案","ja":"絵柄を選ぶ","en":"Choose a picture"},"印名字栏":{"zh":"印名字栏","ja":"名前欄を印刷","en":"Print name line"},"涂色对幼儿有什么好处":{"zh":"涂色对幼儿有什么好处","ja":"塗り絵が幼児に良い理由","en":"Why coloring is good for young children"},"涂色练习手部小肌肉和手眼协调，是握笔写字的前置训练；大区域、粗轮廓的设计让低龄孩子容易获得「涂满了」的成就感。建议用粗蜡笔或可水洗彩笔，纸张选稍厚的（100g 以上）不容易透色。":{"zh":"涂色练习手部小肌肉和手眼协调，是握笔写字的前置训练；大区域、粗轮廓的设计让低龄孩子容易获得「涂满了」的成就感。建议用粗蜡笔或可水洗彩笔，纸张选稍厚的（100g 以上）不容易透色。","ja":"塗り絵は手の小さな筋肉と手と目の協調を鍛え、鉛筆を持って書く前の準備になります。広い範囲と太い輪郭のデザインで、小さな子でも「塗り終わった」という達成感を得やすくなっています。太いクレヨンや水で落とせるペンがおすすめで、紙は少し厚め（100g以上）だと裏写りしにくくなります。","en":"Coloring exercises the small hand muscles and hand–eye coordination — a stepping stone to holding a pencil and writing. Big areas and bold outlines let young children easily feel the satisfaction of “I filled it in”. Thick crayons or washable markers work best, on slightly thicker paper (100 gsm or more) so colors don't bleed through."},"可以整套打印吗？":{"zh":"可以整套打印吗？","ja":"全て印刷できますか？","en":"Can I print the whole set?"},"图案选「全部」即可，每张一页。打印后用订书机装订就是一本涂色册。":{"zh":"图案选「全部」即可，每张一页。打印后用订书机装订就是一本涂色册。","ja":"絵柄で「全部」を選べば、1枚につき1ページで印刷できます。印刷後にホッチキスで綴じれば塗り絵ブックになります。","en":"Choose “All” for the picture and each one prints on its own page. Staple them together and you have a coloring book."},"可以在幼儿园/教室里用吗？":{"zh":"可以在幼儿园/教室里用吗？","ja":"幼稚園や教室で使えますか？","en":"Can I use these in a kindergarten or classroom?"},"可以，家庭和教室使用都免费。请不要把线稿打包转售。":{"zh":"可以，家庭和教室使用都免费。请不要把线稿打包转售。","ja":"できます。家庭でも教室でも無料です。線画をまとめて転売することはお控えください。","en":"Yes — free for both home and classroom use. Please don't bundle and resell the line art."},"会有更多图案吗？":{"zh":"会有更多图案吗？","ja":"絵柄は増えますか？","en":"Will there be more pictures?"},"会，季节主题（圣诞、万圣节、樱花）和交通工具、动物系列都在开发计划中。":{"zh":"会，季节主题（圣诞、万圣节、樱花）和交通工具、动物系列都在开发计划中。","ja":"はい。季節テーマ（クリスマス、ハロウィン、桜）や乗り物、動物シリーズを開発計画に入れています。","en":"Yes — seasonal themes (Christmas, Halloween, cherry blossoms) plus vehicle and animal series are in the development plan."},"识字闪卡生成器":{"zh":"识字闪卡生成器","ja":"文字フラッシュカード生成ツール","en":"Flashcard Maker for Early Readers"},"选一套预设或自己输入内容，打印后沿虚线裁开就是闪卡。建议用稍厚的纸（120g 以上）或打印后过塑，更耐用。":{"zh":"选一套预设或自己输入内容，打印后沿虚线裁开就是闪卡。建议用稍厚的纸（120g 以上）或打印后过塑，更耐用。","ja":"プリセットを選ぶか自分で内容を入力し、印刷して点線に沿って切ればフラッシュカードの完成です。少し厚めの紙（120g以上）を使うか、印刷後にラミネートすると長持ちします。","en":"Pick a preset or type your own content, print, and cut along the dashed lines to make flashcards. Slightly thicker paper (120 gsm or more), or laminating after printing, makes them last longer."},"卡片类型":{"zh":"卡片类型","ja":"カードの種類","en":"Card type"},"ABC 字母卡（单词+图）":{"zh":"ABC 字母卡（单词+图）","ja":"ABCカード（単語＋絵）","en":"ABC letter cards (word + picture)"},"数字卡 1–20":{"zh":"数字卡 1–20","ja":"数字カード 1〜20","en":"Number cards 1–20"},"拼音声母韵母卡":{"zh":"拼音声母韵母卡","ja":"ピンイン声母・韻母カード","en":"Pinyin initial & final cards"},"あいうえお カード":{"zh":"あいうえお 假名卡","ja":"あいうえお カード","en":"Hiragana (aiueo) cards"},"自定义（正面|背面）":{"zh":"自定义（正面|背面）","ja":"カスタム（表|裏）","en":"Custom (front|back)"},"每页张数":{"zh":"每页张数","ja":"1ページの枚数","en":"Cards per page"},"4 张（大卡）":{"zh":"4 张（大卡）","ja":"4枚（大きなカード）","en":"4 cards (large)"},"6 张":{"zh":"6 张","ja":"6枚","en":"6 cards"},"8 张":{"zh":"8 张","ja":"8枚","en":"8 cards"},"12 张（小卡）":{"zh":"12 张（小卡）","ja":"12枚（小さなカード）","en":"12 cards (small)"},"自定义内容（每行一张：正面|背面，背面可空）":{"zh":"自定义内容（每行一张：正面|背面，背面可空）","ja":"カスタム内容（1行に1枚：表|裏、裏は空でもOK）","en":"Custom content (one card per line: front|back; the back may be left empty)"},"猫|cat 🐱\n狗|dog 🐶\n苹果|apple 🍎":{"zh":"猫|cat 🐱\n狗|dog 🐶\n苹果|apple 🍎","ja":"猫|cat 🐱\n犬|dog 🐶\nりんご|apple 🍎","en":"cat|猫 🐱\ndog|狗 🐶\napple|苹果 🍎"},"闪卡怎么用效果好":{"zh":"闪卡怎么用效果好","ja":"フラッシュカードの効果的な使い方","en":"How to use flashcards well"},"幼儿识字闪卡重在「短时、高频、游戏化」：每次 3–5 分钟，先从孩子认识的图开始（比如 ABC 卡先认图再认字母），答对就夸、答错直接告诉答案不纠缠。把卡片藏起来找、配对、排顺序，比坐着认读更有效。":{"zh":"幼儿识字闪卡重在「短时、高频、游戏化」：每次 3–5 分钟，先从孩子认识的图开始（比如 ABC 卡先认图再认字母），答对就夸、答错直接告诉答案不纠缠。把卡片藏起来找、配对、排顺序，比坐着认读更有效。","ja":"幼児向け文字フラッシュカードのポイントは「短く、頻繁に、ゲーム感覚で」。1回3〜5分、まずは子どもが知っている絵から始め（ABCカードなら絵を覚えてから文字へ）、正解したら褒め、間違えたら答えをそのまま教えて引きずらないこと。カードを隠して探す、ペアを合わせる、順番に並べるなど、座って読むより遊びながらのほうが効果的です。","en":"Early-literacy flashcards work best short, often, and as a game: 3–5 minutes at a time, starting from pictures your child already knows (with ABC cards, the picture first, then the letter). Praise correct answers; for wrong ones, just give the answer and move on. Hiding cards to find, matching pairs, and putting them in order all beat sitting still and reading aloud."},"双面打印对齐吗？":{"zh":"双面打印对齐吗？","ja":"両面印刷で位置は合いますか？","en":"Does double-sided printing line up?"},"当前版本是单面版式（正面大字、背面内容印在卡片下方），裁开后折叠或贴在硬卡纸上即可。双面镜像对齐版在开发计划中。":{"zh":"当前版本是单面版式（正面大字、背面内容印在卡片下方），裁开后折叠或贴在硬卡纸上即可。双面镜像对齐版在开发计划中。","ja":"現在の版は片面レイアウトです（表の大きな文字と、裏の内容をカードの下部に印刷）。切った後に折るか、厚紙に貼ってください。両面ミラー位置合わせ版は開発計画中です。","en":"The current version uses a single-sided layout (big front text, with the back content printed below it on the card). Cut them out, then fold or glue onto card stock. A double-sided mirror-aligned version is in the development plan."},"可以做自己的单词卡吗？":{"zh":"可以做自己的单词卡吗？","ja":"自分の単語カードを作れますか？","en":"Can I make my own word cards?"},"选「自定义」，每行写「正面|背面」，例如「apple|苹果 🍎」。做 JLPT 单词卡、汉字卡、九九乘法卡都可以。":{"zh":"选「自定义」，每行写「正面|背面」，例如「apple|苹果 🍎」。做 JLPT 单词卡、汉字卡、九九乘法卡都可以。","ja":"「カスタム」を選び、1行に「表|裏」と書いてください。例：「apple|りんご 🍎」。JLPT単語カード、漢字カード、九九カードなども作れます。","en":"Choose “Custom” and write one “front|back” per line, for example “apple|苹果 🍎”. JLPT word cards, kanji/hanzi cards and times-table cards all work."},"卡片大小怎么选？":{"zh":"卡片大小怎么选？","ja":"カードの大きさはどう選べばよいですか？","en":"How do I choose the card size?"},"2–3 岁用每页 4 张的大卡，好抓握；4 岁以上 8 张；做单词卡随身带用 12 张小卡。":{"zh":"2–3 岁用每页 4 张的大卡，好抓握；4 岁以上 8 张；做单词卡随身带用 12 张小卡。","ja":"2〜3歳には1ページ4枚の大きなカードが持ちやすくておすすめ。4歳以上は8枚、持ち歩く単語カードには12枚の小さなカードが便利です。","en":"For ages 2–3, the large 4-per-page cards are easy to hold; age 4 and up can use 8 per page; for word cards to carry around, the small 12-per-page size works well."},"12 个月（每页一月）":{"zh":"12 个月（每页一月）","ja":"12か月（1か月1ページ）","en":"12 months (one per page)"},"全年 1 页总览":{"zh":"全年 1 页总览","ja":"1年分を1ページに表示","en":"Whole year on one page"},"主假日地区 Primary Holidays":{"zh":"主假日地区","ja":"メインの祝日地域","en":"Primary holiday region"},"叠加副地区 Overlay Region":{"zh":"叠加副地区","ja":"重ねる副地域","en":"Overlay region"},"不叠加 / None":{"zh":"不叠加","ja":"重ねない","en":"None"},"显示周数 (W)":{"zh":"显示周数 (W)","ja":"週番号を表示 (W)","en":"Show week numbers (W)"},"右侧备忘栏":{"zh":"右侧备忘栏","ja":"右側メモ欄","en":"Notes column on right"},"格线配色 Theme":{"zh":"格线配色","ja":"罫線カラー","en":"Grid color theme"},"标准 Standard":{"zh":"标准","ja":"標準","en":"Standard"},"护眼绿 Eye-care Green":{"zh":"护眼绿","ja":"目にやさしいグリーン","en":"Eye-care green"},"黑白省墨 B&W Ink-saver":{"zh":"黑白省墨","ja":"白黒・省インク","en":"B&W ink-saver"},"渐进淡出描红":{"zh":"渐进淡出描红","ja":"徐々に薄くなるなぞり","en":"Gradually fading tracing"},"渐进淡出描红（逐行变浅）":{"zh":"渐进淡出描红（逐行变浅）","ja":"徐々に薄くなるなぞり（行ごとに薄く）","en":"Gradually fading tracing (lighter each row)"},"空格补满整行":{"zh":"空格补满整行","ja":"空白マスで行を埋める","en":"Fill the row with blank cells"},"行末まで空白マスで埋める":{"zh":"空格补满整行","ja":"行末まで空白マスで埋める","en":"Fill the row with blank cells"},"跳到主要内容":{"zh":"跳到主要内容","ja":"メインコンテンツへスキップ","en":"Skip to main content"},"お名前シール 無料テンプレート｜名前シール印刷 入園・入学準備":{"zh":"姓名贴免费模板｜幼儿园姓名贴打印 入园入学准备","ja":"お名前シール 無料テンプレート｜名前シール印刷 入園・入学準備","en":"Printable Name Labels for Kids — Free Template | Kindergarten & School Supplies"},"お名前シール・名前シール 無料テンプレート":{"zh":"姓名贴免费模板（幼儿园・小学入学）","ja":"お名前シール・名前シール 無料テンプレート","en":"Printable Name Labels for Kids — Free Template"},"名前を入れるだけで、入園・入学グッズに貼るお名前シールが1枚まるごと完成。水筒・文具箱用の大きなサイズから、えんぴつ・クレヨン用の極小サイズまで4種類。普通紙に印刷して切って貼っても、ラベル用紙に印刷してもOK。クラス名簿から全員分を一度に作るモードもあります。":{"zh":"输入孩子姓名，整页姓名贴就排好了：从水杯、文具盒用的大号，到铅笔、蜡笔用的极小号，共4种尺寸。普通纸打印剪贴，或打在标签纸上都可以；还有班级名单模式，老师可一次生成全班的。","ja":"名前を入れるだけで、入園・入学グッズに貼るお名前シールが1枚まるごと完成。水筒・文具箱用の大きなサイズから、えんぴつ・クレヨン用の極小サイズまで4種類。普通紙に印刷して切って貼っても、ラベル用紙に印刷してもOK。クラス名簿から全員分を一度に作るモードもあります。","en":"Type a name and get a full page of name labels for kindergarten and school supplies — four sizes from water bottles and pencil cases down to pencils and crayons. Print on plain paper to cut and stick, or on label paper. A class-list mode makes labels for the whole class at once."},"1人の名前を全面に":{"zh":"一个名字铺满整页","ja":"1人の名前を全面に","en":"One name, full page"},"クラス名簿（全員分）":{"zh":"班级名单（全班）","ja":"クラス名簿（全員分）","en":"Class list (everyone)"},"例：たなか はな":{"zh":"例：王小明","ja":"例：たなか はな","en":"e.g. Emma Smith"},"クラス・組（任意・小さい文字）":{"zh":"班级/组别（可选，小字）","ja":"クラス・組（任意・小さい文字）","en":"Class / group (optional, small text)"},"例：さくらぐみ":{"zh":"例：小一班","ja":"例：さくらぐみ","en":"e.g. Class 1"},"名簿（1行に1人、最大40人）":{"zh":"名单（一行一人，最多40人）","ja":"名簿（1行に1人、最大40人）","en":"Class list (one name per line, up to 40)"},"1人あたりの枚数":{"zh":"每人枚数","ja":"1人あたりの枚数","en":"Labels per child"},"2枚":{"zh":"2枚","ja":"2枚","en":"2 labels"},"4枚":{"zh":"4枚","ja":"4枚","en":"4 labels"},"6枚":{"zh":"6枚","ja":"6枚","en":"6 labels"},"10枚":{"zh":"10枚","ja":"10枚","en":"10 labels"},"シールの大きさ":{"zh":"标签尺寸","ja":"シールの大きさ","en":"Label size"},"大 70×25mm（水筒・文具箱）":{"zh":"大 70×25mm（水杯・文具盒）","ja":"大 70×25mm（水筒・文具箱）","en":"Large 70×25mm (bottle, pencil case)"},"中 50×18mm（ノート・お道具箱）":{"zh":"中 50×18mm（笔记本・收纳盒）","ja":"中 50×18mm（ノート・お道具箱）","en":"Medium 50×18mm (notebook, supply box)"},"小 35×12mm（えんぴつ・クレヨン）":{"zh":"小 35×12mm（铅笔・蜡笔）","ja":"小 35×12mm（えんぴつ・クレヨン）","en":"Small 35×12mm (pencils, crayons)"},"極小 25×9mm（小さな文具）":{"zh":"极小 25×9mm（小文具）","ja":"極小 25×9mm（小さな文具）","en":"XS 25×9mm (small stationery)"},"アイコン（任意）":{"zh":"图标（可选）","ja":"アイコン（任意）","en":"Icon (optional)"},"なし":{"zh":"无","ja":"なし","en":"None"},"🐰 うさぎ":{"zh":"🐰 兔子","ja":"🐰 うさぎ","en":"🐰 Bunny"},"🐻 くま":{"zh":"🐻 熊","ja":"🐻 くま","en":"🐻 Bear"},"🐱 ねこ":{"zh":"🐱 猫","ja":"🐱 ねこ","en":"🐱 Cat"},"🐶 いぬ":{"zh":"🐶 狗","ja":"🐶 いぬ","en":"🐶 Dog"},"🦁 ライオン":{"zh":"🦁 狮子","ja":"🦁 ライオン","en":"🦁 Lion"},"🐼 パンダ":{"zh":"🐼 熊猫","ja":"🐼 パンダ","en":"🐼 Panda"},"🌸 さくら":{"zh":"🌸 樱花","ja":"🌸 さくら","en":"🌸 Sakura"},"⭐ ほし":{"zh":"⭐ 星星","ja":"⭐ ほし","en":"⭐ Star"},"🚀 ロケット":{"zh":"🚀 火箭","ja":"🚀 ロケット","en":"🚀 Rocket"},"🚗 くるま":{"zh":"🚗 汽车","ja":"🚗 くるま","en":"🚗 Car"},"🍎 りんご":{"zh":"🍎 苹果","ja":"🍎 りんご","en":"🍎 Apple"},"⚽ サッカー":{"zh":"⚽ 足球","ja":"⚽ サッカー","en":"⚽ Soccer"},"🎀 リボン":{"zh":"🎀 蝴蝶结","ja":"🎀 リボン","en":"🎀 Ribbon"},"🦖 きょうりゅう":{"zh":"🦖 恐龙","ja":"🦖 きょうりゅう","en":"🦖 Dinosaur"},"🐳 くじら":{"zh":"🐳 鲸鱼","ja":"🐳 くじら","en":"🐳 Whale"},"用紙":{"zh":"纸张","ja":"用紙","en":"Paper"},"Letter（レター）":{"zh":"Letter（信纸）","ja":"Letter（レター）","en":"Letter"},"形":{"zh":"形状","ja":"形","en":"Shape"},"角丸":{"zh":"圆角","ja":"角丸","en":"Rounded"},"四角":{"zh":"直角","ja":"四角","en":"Square"},"背景色":{"zh":"底色","ja":"背景色","en":"Background"},"白":{"zh":"白色","ja":"白","en":"White"},"さくら色":{"zh":"樱花粉","ja":"さくら色","en":"Sakura pink"},"レモン色":{"zh":"柠檬黄","ja":"レモン色","en":"Lemon"},"ミント":{"zh":"薄荷绿","ja":"ミント","en":"Mint"},"空色":{"zh":"天空蓝","ja":"空色","en":"Sky blue"},"ラベンダー":{"zh":"薰衣草紫","ja":"ラベンダー","en":"Lavender"},"ラベル用紙（シール用紙）にも印刷できますか？":{"zh":"可以打在标签纸（不干胶）上吗？","ja":"ラベル用紙（シール用紙）にも印刷できますか？","en":"Can I print on label (sticker) paper?"},"A4・Letter対応のラベル用紙に印刷できますが、市販品は面付け（1枚の配置）が製品ごとに違います。まず普通紙に1枚試し刷りしてラベル用紙に重ね、点線の位置が合うか確認してください。合わない場合は、普通紙に印刷して点線に沿って切り、のりや両面テープで貼る方法が確実です。防水にしたい水筒などには、透明テープを上から貼ると長持ちします。":{"zh":"可以打在 A4/Letter 标签纸上，但各品牌标签纸的排版（每张的分布）不一样。请先用普通纸试打一张，与标签纸重叠核对虚线位置是否对齐。对不齐时，用普通纸打印、沿虚线剪下、用胶水或双面胶粘贴最稳妥。水杯等怕水的物品，表面再贴一层透明胶带更防水耐用。","ja":"A4・Letter対応のラベル用紙に印刷できますが、市販品は面付け（1枚の配置）が製品ごとに違います。まず普通紙に1枚試し刷りしてラベル用紙に重ね、点線の位置が合うか確認してください。合わない場合は、普通紙に印刷して点線に沿って切り、のりや両面テープで貼る方法が確実です。防水にしたい水筒などには、透明テープを上から貼ると長持ちします。","en":"Yes, on A4/Letter label paper — but layouts differ by brand, so print one test sheet on plain paper first and hold it over the label sheet to check the dashed lines line up. If they don't, printing on plain paper, cutting along the dashed lines and gluing or taping is the reliable route. Clear tape over the top makes labels on water bottles water-resistant."},"サイズは正確ですか？":{"zh":"尺寸准确吗？","ja":"サイズは正確ですか？","en":"Are the sizes exact?"},"シールの大きさはmm単位で指定しています。印刷時に「実際のサイズ／100%」を選べば（「用紙に合わせる」は選ばない）、定規で測って大70×25mm・中50×18mm・小35×12mm・極小25×9mmどおりになります。配置は四辺10mmの余白を前提にしています。":{"zh":"标签尺寸按毫米精确设定。打印时选「实际大小/100%」（不要选「适合页面」），用尺量就是大70×25mm、中50×18mm、小35×12mm、极小25×9mm。排版按四边10mm页边距计算。","ja":"シールの大きさはmm単位で指定しています。印刷時に「実際のサイズ／100%」を選べば（「用紙に合わせる」は選ばない）、定規で測って大70×25mm・中50×18mm・小35×12mm・極小25×9mmどおりになります。配置は四辺10mmの余白を前提にしています。","en":"Label sizes are specified in exact millimetres. Print at “Actual size / 100%” (not “Fit to page”) and a ruler will confirm Large 70×25mm, Medium 50×18mm, Small 35×12mm, XS 25×9mm. The layout assumes 10mm margins on all sides."},"名前が長い場合はどうなりますか？":{"zh":"名字很长怎么办？","ja":"名前が長い場合はどうなりますか？","en":"What if the name is long?"},"名前の長さに合わせて文字が自動で小さくなり、シールからはみ出しません。クラス・組の名前を小さい文字で2行目に入れることもできます。長い名前には大・中サイズがおすすめです。":{"zh":"字号会按名字长度自动缩小，不会溢出标签。班级/组别可以作为第二行小字。名字较长时推荐用大号或中号。","ja":"名前の長さに合わせて文字が自動で小さくなり、シールからはみ出しません。クラス・組の名前を小さい文字で2行目に入れることもできます。長い名前には大・中サイズがおすすめです。","en":"The text shrinks automatically to fit the label, so long names never overflow. You can add the class or group as a smaller second line. Large or Medium works best for long names."},"クラス全員分を一度に作れますか？":{"zh":"可以一次做全班的吗？","ja":"クラス全員分を一度に作れますか？","en":"Can I make labels for the whole class at once?"},"はい。「クラス名簿（全員分）」モードで名簿を貼り付ける（1行に1人、最大40人）と、1人あたり2・4・6・10枚ずつ全員分をまとめて作成できます。先生や保護者会の準備にどうぞ。":{"zh":"可以。切换到「班级名单（全班）」模式，粘贴名单（一行一人，最多40人），每人生成2/4/6/10枚，一次做完全班。适合老师和家委会准备。","ja":"はい。「クラス名簿（全員分）」モードで名簿を貼り付ける（1行に1人、最大40人）と、1人あたり2・4・6・10枚ずつ全員分をまとめて作成できます。先生や保護者会の準備にどうぞ。","en":"Yes. Switch to “Class list” mode and paste the roster (one name per line, up to 40) to generate 2, 4, 6 or 10 labels per child in one go — handy for teachers and parent volunteers."},"名前は送信されますか？":{"zh":"姓名会上传吗？","ja":"名前は送信されますか？","en":"Is the name uploaded?"},"Little Paper Print":{"zh":"Little Paper Print","ja":"Little Paper Print","en":"Little Paper Print"},"／":{"zh":"／","ja":"／","en":"／"},"小小纸张，大大探索":{"zh": "小小纸张，大大探索", "ja": "小さな紙、大きな発見", "en": "Small Pages. Big Discoveries."},"孩子要练的字、要写的名字、家里要贴的日历——输入内容，选好格子大小和假日地区，直接打印。中文田字格、英文四线三格、日语假名、姓名描红、带日本祝日/中国调休/台湾假日的日历，一站备齐。全部免费、免注册、无水印，内容只在你的浏览器里生成。":{"zh": "孩子要练的字、要写的名字、家里要贴的日历——输入内容，选好格子大小和假日地区，直接打印。中文田字格、英文四线三格、日语假名、姓名描红、带日本祝日/中国调休/台湾假日的日历，一站备齐。全部免费、免注册、无水印，内容只在你的浏览器里生成。", "ja": "お子さんの名前のなぞり書き、ひらがな・カタカナ練習、英語4線ノート、漢字の田字格、そして2027年の祝日カレンダーまで、入力してそのまま印刷できます。中国の調休・台湾の國定假日にも対応。無料・登録不要・透かしなし、生成はすべてブラウザ内です。", "en": "Type your child's name for a tracing worksheet, pick a grid size for hanzi or kana practice, or print a 2027 calendar with Japanese, Chinese, Taiwan or US holidays. Free, no sign-up, no watermark — everything is generated in your browser."},"打印 2027 日历":{"zh": "打印 2027 日历", "ja": "2027カレンダーを印刷", "en": "Print a 2027 calendar"},"给孩子做姓名描红":{"zh": "给孩子做姓名描红", "ja": "名前なぞり書きを作る", "en": "Make a name tracing sheet"},"为什么做这个站":{"zh": "为什么做这个站", "ja": "Little Paper Print について", "en": "Why Little Paper Print"},"网上的打印模板很多，但大多是单语言、绑定本国假日和本国练习纸。海外华人家庭、在日外国人家庭、国际学校家庭常常需要「本地的假日 + 母语的练习纸」，却找不到一站解决的地方。这里的每个工具都可定制（格子大小精确到毫米、内容自己输入、假日按官方安排标注），生成后直接打印或保存 PDF。":{"zh": "网上的打印模板很多，但大多是单语言、绑定本国假日和本国练习纸。海外华人家庭、在日外国人家庭、国际学校家庭常常需要「本地的假日 + 母语的练习纸」，却找不到一站解决的地方。这里的每个工具都可定制（格子大小精确到毫米、内容自己输入、假日按官方安排标注），生成后直接打印或保存 PDF。", "ja": "印刷テンプレートは多くありますが、ほとんどは単一言語で、その国の祝日と練習プリントに固定されています。海外在住の家庭やインターナショナルスクールの家庭に必要な「現地の祝日＋母語の練習プリント」を一か所で作れる場所を目指しています。マスの大きさはmm単位で調整でき、祝日は公式発表に基づいて表示します。", "en": "Printable templates are everywhere, but most are single-language and locked to one country's holidays and school paper. Families living abroad need local holidays plus home-language practice sheets in one place. Every tool here is customizable — grid sizes in exact millimetres, your own content, holidays marked from official announcements — then print or save as PDF."},"：11 个联邦假日按法规计算，observed 日自动标注，A4 与 Letter 均可打印。9 个三天长周末与圣诞请4休10攻略见":{"zh": "：11 个联邦假日按法规计算，observed 日自动标注，A4 与 Letter 均可打印。9 个三天长周末与圣诞请4休10攻略见", "ja": "：11の連邦祝日を法令のルールで計算し、observed（振替）日も自動表示。A4・Letterどちらでも印刷できます。3連休9回とクリスマスの有給攻略は", "en": ": 11 federal holidays calculated from the legal rules, with observed days marked automatically; printable on A4 or Letter. For the 9 three-day weekends and the Christmas PTO hack, see the "},"US Federal Holidays 2027 long weekends 专页":{"zh": "US Federal Holidays 2027 long weekends 专页", "ja": "US Federal Holidays 2027 long weekends ページ", "en": "US Federal Holidays 2027 long weekends page"},"选「中国」地区，即可生成2027年月历或全年日历，放假标「休」、调休上班标「班」，还能加上家人生日和纪念日，A4免费打印、无水印、免注册。同站也支持日本祝日、台湾國定假日與補假、美国联邦假日——在日华人、跨国家庭可以分别生成各地区的日历对照查看（每次选一个地区；想把另一边的假期也标上，可写进「自定义日期」）：日本2027年祝日与连休见":{"zh": "选「中国」地区，即可生成2027年月历或全年日历，放假标「休」、调休上班标「班」，还能加上家人生日和纪念日，A4免费打印、无水印、免注册。同站也支持日本祝日、台湾國定假日與補假、美国联邦假日——在日华人、跨国家庭可以分别生成各地区的日历对照查看（每次选一个地区；想把另一边的假期也标上，可写进「自定义日期」）：日本2027年祝日与连休见", "ja": "で「中国」を選ぶだけで、2027年の月間・年間カレンダーを作成できます。休日は「休」、振替出勤は「班」と表示され、家族の誕生日や記念日も追加可能。A4で無料印刷、透かしなし、登録不要です。日本の祝日・台湾の國定假日與補假・アメリカの連邦祝日にも対応し、地域ごとにカレンダーを作成して見比べられます（1回に1地域。もう一方の休日も入れたい場合は「カスタム日付」へ）：2027年の日本の祝日と連休は", "en": "Choose China in the generator to make a 2027 monthly or full-year calendar, with days off marked 休 and make-up workdays marked 班; add family birthdays and anniversaries, then print free on A4 with no watermark or sign-up. Japanese holidays, Taiwan national holidays and US federal holidays are supported too — families abroad can generate each region's calendar separately to compare (one region at a time; add the other side's holidays via Custom dates). For Japan 2027 holidays and long weekends, see "},"書き順の段階表示について":{"zh": "关于笔顺分步显示", "ja": "書き順の段階表示について", "en": "About the step-by-step stroke order display"},"ひらがな・カタカナ（清音・濁点・半濁点・小書き仮名・長音、計168字）で、1画ずつ黒くなっていく段階表示に対応しました。「段階マス」は1画目だけ黒・残りはグレー、次は1・2画目が黒、最後に完成形（全画が黒）と行内に等大マスで並びます。「ミニ書き順」は行の上に小さな手順図をまとめ、下の行でたっぷり書けます。「今描く画を赤で強調」に切り替えると、そのマスで新しく書く1画が赤で表示されます。":{"zh": "平假名・片假名（清音・浊点・半浊点・小写假名・长音，共168字）支持逐笔变黑的分步笔顺显示。「分步格」模式下，第一格只有第1笔是黑色、其余灰色，下一格第1・2笔变黑，最后一格是完成形（全笔黑色），等大格子排成一行。「迷你笔顺」把小步骤图放在行上方，下面的行可以充分练习。切换到「当前笔画红色强调」后，该格新写的那一笔会以红色显示。", "ja": "ひらがな・カタカナ（清音・濁点・半濁点・小書き仮名・長音、計168字）で、1画ずつ黒くなっていく段階表示に対応しました。「段階マス」は1画目だけ黒・残りはグレー、次は1・2画目が黒、最後に完成形（全画が黒）と行内に等大マスで並びます。「ミニ書き順」は行の上に小さな手順図をまとめ、下の行でたっぷり書けます。「今描く画を赤で強調」に切り替えると、そのマスで新しく書く1画が赤で表示されます。", "en": "All 168 hiragana and katakana (seion, dakuten, handakuten, small kana and long vowels) support a step-by-step stroke order display that turns black one stroke at a time. In Step cells mode, the first cell shows only stroke 1 in black with the rest grey, the next shows strokes 1–2 in black, and the last cell is the finished character, all in equal cells across the row. Mini stroke order puts a small step diagram above the row so the line below stays free for practice. Switch on Highlight current stroke in red and the new stroke in each cell is shown in red."},"書き順データは":{"zh": "笔顺数据使用", "ja": "書き順データは", "en": "Stroke order data: "},"を使用しています。":{"zh": "。", "ja": "を使用しています。", "en": "."},"書き順ステップ":{"zh": "笔顺步骤", "ja": "書き順ステップ", "en": "Stroke order steps"},"段階マス（1画ずつ黒く）":{"zh": "分步格（逐笔变黑）", "ja": "段階マス（1画ずつ黒く）", "en": "Step cells (one stroke at a time)"},"ミニ書き順（行の上）":{"zh": "迷你笔顺（行上方）", "ja": "ミニ書き順（行の上）", "en": "Mini stroke order (above the row)"},"なし（お手本のみ）":{"zh": "无（仅范字）", "ja": "なし（お手本のみ）", "en": "None (model only)"},"書き順の色":{"zh": "笔顺颜色", "ja": "書き順の色", "en": "Stroke order colour"},"黒＋グレー（省インク）":{"zh": "黑＋灰（省墨）", "ja": "黒＋グレー（省インク）", "en": "Black + grey (ink-saving)"},"赤で強調（カラー）":{"zh": "红色强调（彩色）", "ja": "赤で強調（カラー）", "en": "Highlight in red (colour)"},"書き順番号を表示（1・2・3）":{"zh": "显示笔顺编号（1・2・3）", "ja": "書き順番号を表示（1・2・3）", "en": "Show stroke numbers (1, 2, 3)"},"）を使用しています。":{"zh": "）。", "ja": "）を使用しています。", "en": ")."},"書き順表示はどの文字に対応していますか？":{"zh": "笔顺显示支持哪些文字？", "ja": "書き順表示はどの文字に対応していますか？", "en": "Which characters support the stroke order display?"},"ひらがな・カタカナ（清音・濁音・半濁音・小書き仮名など168字）に対応しています。自由入力に漢字を入れた場合もそのまま印刷できますが、漢字の書き順段階表示は未対応です。":{"zh": "支持平假名・片假名（清音・浊音・半浊音・小写假名等168字）。自由输入里填汉字也可以直接打印，但汉字的分步笔顺显示暂不支持。", "ja": "ひらがな・カタカナ（清音・濁音・半濁音・小書き仮名など168字）に対応しています。自由入力に漢字を入れた場合もそのまま印刷できますが、漢字の書き順段階表示は未対応です。", "en": "All 168 hiragana and katakana (seion, dakuon, handakuon, small kana and more). Kanji typed into the free-text field print as-is, but step-by-step stroke order for kanji is not supported yet."},"小学课程表打印模板（時間割・School Timetable）":{"zh": "小学课程表打印模板（時間割・School Timetable）", "ja": "時間割テンプレート 無料印刷（小学校・持ち物欄つき）", "en": "School Timetable Printable Template (Editable)"},"新学期把课程表贴在书桌前、玄关或冰箱上，孩子自己看明天上什么课、要带什么。三种预设任选：日本小学（月〜金・6限）、中国小学（上午4节＋午休＋下午3节）、English elementary（Mon–Fri）。预设已填好大半，直接点格子改成自己学校的科目就行，同科目自动同色，底部还有携带物品提醒行。免费、免注册，A4/Letter 横版一页打印。":{"zh": "新学期把课程表贴在书桌前、玄关或冰箱上，孩子自己看明天上什么课、要带什么。三种预设任选：日本小学（月〜金・6限）、中国小学（上午4节＋午休＋下午3节）、English elementary（Mon–Fri）。预设已填好大半，直接点格子改成自己学校的科目就行，同科目自动同色，底部还有携带物品提醒行。免费、免注册，A4/Letter 横版一页打印。", "ja": "新学期、時間割表を玄関や机の前に貼れば、明日は何の授業で何を持っていくか子ども自身で確認できます。日本の小学校（月〜金・6限）、中国の小学校（午前4時間＋昼休み＋午後3時間）、英語圏（Mon–Fri）の3プリセット付き。マスをタップして教科を書き換えるだけ、同じ教科は自動で同じ色に。いちばん下には持ち物欄もあります。無料・登録不要、A4/Letter横向き1ページ印刷。", "en": "Stick the new term's timetable on the fridge or by the door so kids can check tomorrow's classes and what to bring. Three presets: Japanese elementary (Mon–Fri, 6 periods), Chinese elementary (4 morning + lunch + 3 afternoon periods) and English elementary (Mon–Fri). Click any cell to edit; the same subject always gets the same colour, with a “Bring” row along the bottom. Free, no sign-up, one A4/Letter landscape page."},"课程表预设":{"zh": "课程表预设", "ja": "プリセット", "en": "Preset"},"日本小学（月〜金・6限）":{"zh": "日本小学（月〜金・6限）", "ja": "日本の小学校（月〜金・6限）", "en": "Japanese elementary (Mon–Fri, 6 periods)"},"中国小学（周一至周五・7节）":{"zh": "中国小学（周一至周五・7节）", "ja": "中国の小学校（月〜金・7時間）", "en": "Chinese elementary (Mon–Fri, 7 periods)"},"English elementary (Mon–Fri, 6 periods)":{"zh": "English elementary (Mon–Fri, 6 periods)", "ja": "英語圏の小学校（月〜金・6時間）", "en": "English elementary (Mon–Fri, 6 periods)"},"标题":{"zh": "标题", "ja": "タイトル", "en": "Title"},"如：三年二班课程表":{"zh": "如：三年二班课程表", "ja": "例：3年2組 時間割", "en": "e.g. Class 3B Timetable"},"姓名 / 班级":{"zh": "姓名 / 班级", "ja": "名前・クラス", "en": "Name / class"},"如：小明・三（2）班":{"zh": "如：小明・三（2）班", "ja": "例：たなか はな・3年2組", "en": "e.g. Emma · Class 3B"},"星期范围":{"zh": "星期范围", "ja": "曜日の範囲", "en": "Weekdays"},"周一至周五":{"zh": "周一至周五", "ja": "月曜〜金曜", "en": "Monday to Friday"},"周一至周六":{"zh": "周一至周六", "ja": "月曜〜土曜", "en": "Monday to Saturday"},"每天节数":{"zh": "每天节数", "ja": "1日の時間数", "en": "Periods per day"},"4 节":{"zh": "4 节", "ja": "4限", "en": "4 periods"},"5 节":{"zh": "5 节", "ja": "5限", "en": "5 periods"},"6 节":{"zh": "6 节", "ja": "6限", "en": "6 periods"},"7 节":{"zh": "7 节", "ja": "7限", "en": "7 periods"},"8 节":{"zh": "8 节", "ja": "8限", "en": "8 periods"},"纸张":{"zh": "纸张", "ja": "用紙", "en": "Paper"},"方向":{"zh": "方向", "ja": "向き", "en": "Orientation"},"横向（推荐）":{"zh": "横向（推荐）", "ja": "横向き（おすすめ）", "en": "Landscape (recommended)"},"竖向":{"zh": "竖向", "ja": "縦向き", "en": "Portrait"},"配色":{"zh": "配色", "ja": "色", "en": "Colour"},"彩色（科目淡彩底色）":{"zh": "彩色（科目淡彩底色）", "ja": "カラー（教科ごとに淡い色）", "en": "Colour (soft subject colours)"},"省墨（全白）":{"zh": "省墨（全白）", "ja": "省インク（白地）", "en": "Ink saver (all white)"},"显示午休行（第4节后）":{"zh": "显示午休行（第4节后）", "ja": "給食・昼休みの行を表示（4限のあと）", "en": "Show lunch row (after period 4)"},"显示携带物品提醒行":{"zh": "显示携带物品提醒行", "ja": "持ち物欄を表示", "en": "Show “Bring” reminder row"},"直接点预览表里的格子就能改科目，空着的格子可以打印后手写。改动会自动记在这台设备的浏览器里。":{"zh": "直接点预览表里的格子就能改科目，空着的格子可以打印后手写。改动会自动记在这台设备的浏览器里。", "ja": "プレビューのマスをタップすると教科を書き換えられます。空欄は印刷後に手書きでもOK。変更はこの端末のブラウザに自動保存されます。", "en": "Click any cell in the preview to edit a subject; blank cells can be handwritten after printing. Changes are saved automatically in this browser."},"恢复预设课表":{"zh": "恢复预设课表", "ja": "プリセットに戻す", "en": "Reset to preset"},"科目可以自己改吗？":{"zh": "科目可以自己改吗？", "ja": "教科は書き換えられますか？", "en": "Can I edit the subjects?"},"可以。直接点预览表里的任意格子打字就能改，空着的格子打印后可以手写。同一种科目会自动配同一种淡彩底色，方便孩子一眼认出；选省墨（全白）则全部白底。改动会自动记在浏览器里，下次打开还在。":{"zh": "可以。直接点预览表里的任意格子打字就能改，空着的格子打印后可以手写。同一种科目会自动配同一种淡彩底色，方便孩子一眼认出；选省墨（全白）则全部白底。改动会自动记在浏览器里，下次打开还在。", "ja": "はい。プレビューのマスをタップして入力するだけです。空欄は印刷後に手書きでもOK。同じ教科は自動で同じ淡い色になり、省インク（白地）も選べます。変更はブラウザに自動保存され、次回も残ります。", "en": "Yes — click any cell in the preview and type. Blank cells can be handwritten after printing. The same subject always gets the same soft colour; ink-saver mode is all white. Changes are saved in your browser for next time."},"日本小学、中国小学和英文课表有什么区别？":{"zh": "日本小学、中国小学和英文课表有什么区别？", "ja": "日本・中国・英語圏のプリセットの違いは？", "en": "How do the Japanese, Chinese and English presets differ?"},"日本小学预设是月〜金、每天6限（国語・算数・理科・社会・体育・音楽・図工・道徳・総合・外国語）；中国小学预设是周一至周五、上午4节加午休、下午3节（语文・数学・英语・科学・体育・音乐・美术・道德与法治）；英文预设是 Mon–Fri、每天6 periods。节数可在4–8之间调，星期可扩到周六，午休行固定插在第4节之后，也可以关掉。":{"zh": "日本小学预设是月〜金、每天6限（国語・算数・理科・社会・体育・音楽・図工・道徳・総合・外国語）；中国小学预设是周一至周五、上午4节加午休、下午3节（语文・数学・英语・科学・体育・音乐・美术・道德与法治）；英文预设是 Mon–Fri、每天6 periods。节数可在4–8之间调，星期可扩到周六，午休行固定插在第4节之后，也可以关掉。", "ja": "日本の小学校は月〜金・1日6限（国語・算数・理科・社会・体育・音楽・図工・道徳・総合・外国語）、中国の小学校は月〜金・午前4時間＋昼休み＋午後3時間、英語圏はMon–Fri・1日6 periodsです。時間数は4〜8限、土曜まで表示でき、給食・昼休みの行は4限のあとに表示／非表示を選べます。", "en": "Japanese elementary is Mon–Fri with 6 periods a day; Chinese elementary is Mon–Fri with 4 morning periods, lunch, then 3 afternoon periods; English elementary is Mon–Fri with 6 periods. You can set 4–8 periods, add Saturday, and toggle the lunch row after period 4."},"携带物品提醒行是什么？":{"zh": "携带物品提醒行是什么？", "ja": "持ち物欄とは何ですか？", "en": "What is the “Bring” reminder row?"},"课表每列底部可以加一行「携带/持ち物/Bring」，写每天要带的东西，如周一跳绳、周三美术用品、周五图书馆还书。贴在玄关或书桌前，前一晚照着收书包，少忘带。这一行可以关掉，每格也可直接点着改。":{"zh": "课表每列底部可以加一行「携带/持ち物/Bring」，写每天要带的东西，如周一跳绳、周三美术用品、周五图书馆还书。贴在玄关或书桌前，前一晚照着收书包，少忘带。这一行可以关掉，每格也可直接点着改。", "ja": "時間割のいちばん下に曜日ごとの持ち物（体操服・習字セット・絵の具・図書の本など）を書ける行です。前日の夜にランドセルを準備するときのチェックに使えます。非表示にもでき、各マスはタップして書き換えられます。", "en": "A row along the bottom for weekday items — PE kit on Monday, art supplies on Wednesday, library book on Friday. Pack the bag the night before and forget less. You can hide the row, and every cell is editable."},"打印出来会不会超出一页？":{"zh": "打印出来会不会超出一页？", "ja": "印刷で1ページに収まりますか？", "en": "Will it fit on one printed page?"},"不会。表格按 A4/Letter、横版/竖版的毫米尺寸自动排版，一页完整打出。打印时请选「实际大小/100%」，不要选「适合页面」。科目名太长会自动缩小字号换行，不会撑破格子。":{"zh": "不会。表格按 A4/Letter、横版/竖版的毫米尺寸自动排版，一页完整打出。打印时请选「实际大小/100%」，不要选「适合页面」。科目名太长会自动缩小字号换行，不会撑破格子。", "ja": "はい。A4・Letter、横向き・縦向きに合わせてmm単位で配置し、1ページに収まります。印刷時は「実際のサイズ／100%」を選んでください。長い教科名は自動で小さくなり、マスからはみ出しません。", "en": "Yes. The table is laid out in millimetres for A4/Letter, landscape or portrait, and always fits one page. Print at “Actual size / 100%”, not “Fit to page”. Long subject names shrink and wrap instead of breaking the cell."},"收纳标签打印模板免费｜标签生成器（收纳・文件・厨房・搬家纸箱）・ラベル印刷 テンプレート・Printable Labels Maker":{"zh": "收纳标签打印模板免费｜标签生成器（收纳・文件・厨房・搬家纸箱）・ラベル印刷 テンプレート・Printable Labels Maker", "ja": "収納ラベル印刷テンプレート無料｜ラベル作成（収納・ファイル・キッチン・引っ越し段ボール）", "en": "Free Printable Labels Maker | Storage, File, Kitchen & Moving Box Labels"},"收纳标签打印模板（ラベル印刷・Printable Labels）":{"zh": "收纳标签打印模板（ラベル印刷・Printable Labels）", "ja": "収納ラベル印刷テンプレート（引っ越し・ファイル・調味料）", "en": "Printable Labels for Storage, Files, Kitchen & Moving Boxes"},"衣柜储物箱、文件夹、厨房调料瓶、搬家纸箱——贴上标签就不用再翻箱倒柜。四种场景预设已填好大半，一行一个标签直接改，用 | 还能加一行小字副标题。三种毫米精确尺寸、虚线裁切，淡彩同名同色或省墨全白，A4/Letter 自动分页，免费免注册。":{"zh": "衣柜储物箱、文件夹、厨房调料瓶、搬家纸箱——贴上标签就不用再翻箱倒柜。四种场景预设已填好大半，一行一个标签直接改，用 | 还能加一行小字副标题。三种毫米精确尺寸、虚线裁切，淡彩同名同色或省墨全白，A4/Letter 自动分页，免费免注册。", "ja": "クローゼットの収納ケース、ファイル、調味料びん、引っ越し段ボール——ラベルを貼れば中身を探し回らなくて済みます。4種類のプリセットは8割ほど入力済みで、1行1ラベルをそのまま書き換えるだけ。| で小さい副題も追加できます。mm単位の3サイズ、点線で切るだけ、同じ名前は同じ淡い色か省インクの白地、A4・Letter自動改ページ、無料・登録不要。", "en": "Storage bins, folders, spice jars, moving boxes — stick a label on and stop rummaging. Four scene presets come pre-filled about 80%: one label per line, edit in place, add a small second line after |. Three exact millimetre sizes with dashed cut lines, soft colours matched by name or ink-saver white, A4/Letter with automatic paging. Free, no sign-up."},"标签场景预设":{"zh": "标签场景预设", "ja": "ラベルのプリセット", "en": "Label preset"},"收纳整理（衣柜・储物箱）":{"zh": "收纳整理（衣柜・储物箱）", "ja": "収納整理（クローゼット・収納ケース）", "en": "Storage (closet & bins)"},"文件档案（文件夹・档案盒）":{"zh": "文件档案（文件夹・档案盒）", "ja": "ファイル・書類（ファイル・書類ケース）", "en": "Files (folders & file boxes)"},"厨房调料（调料瓶・储物罐）":{"zh": "厨房调料（调料瓶・储物罐）", "ja": "キッチン調味料（調味料びん・保存容器）", "en": "Kitchen (spice jars & canisters)"},"搬家纸箱（房间・编号・易碎）":{"zh": "搬家纸箱（房间・编号・易碎）", "ja": "引っ越し段ボール（部屋・番号・われもの）", "en": "Moving boxes (room · number · fragile)"},"标签列表（一行一个，最多200个；用 | 分隔主标题和副标题）":{"zh": "标签列表（一行一个，最多200个；用 | 分隔主标题和副标题）", "ja": "ラベル一覧（1行に1枚、最大200枚。| で副題を追加）", "en": "Label list (one per line, up to 200; use | for a subtitle)"},"例：衣物・冬装|卧室衣柜（换行写下一个）":{"zh": "例：衣物・冬装|卧室衣柜（换行写下一个）", "ja": "例：衣類・冬物|寝室クローゼット（改行で次のラベル）", "en": "e.g. Winter clothes|Bedroom closet (new line for the next label)"},"标签尺寸":{"zh": "标签尺寸", "ja": "ラベルの大きさ", "en": "Label size"},"大 92×58mm（搬家纸箱・储物箱）":{"zh": "大 92×58mm（搬家纸箱・储物箱）", "ja": "大 92×58mm（段ボール箱・大きな収納ケース）", "en": "Large 92×58mm (moving boxes & big bins)"},"中 61×38mm（收纳盒・文件夹）":{"zh": "中 61×38mm（收纳盒・文件夹）", "ja": "中 61×38mm（収納ボックス・ファイル）", "en": "Medium 61×38mm (storage boxes & folders)"},"小 45×28mm（调料瓶・小罐子）":{"zh": "小 45×28mm（调料瓶・小罐子）", "ja": "小 45×28mm（調味料びん・小容器）", "en": "Small 45×28mm (spice jars & small canisters)"},"每个标签打几枚":{"zh": "每个标签打几枚", "ja": "1種類あたりの枚数", "en": "Copies of each label"},"每种 1 枚":{"zh": "每种 1 枚", "ja": "1枚ずつ", "en": "1 each"},"每种 2 枚":{"zh": "每种 2 枚", "ja": "2枚ずつ", "en": "2 each"},"每种 4 枚":{"zh": "每种 4 枚", "ja": "4枚ずつ", "en": "4 each"},"淡彩（同名同色）":{"zh": "淡彩（同名同色）", "ja": "淡い色（同じ名前は同じ色）", "en": "Soft colour (same name, same colour)"},"直接改上面的列表，预览立刻更新；清空列表会生成一页空白标签，可以打印后手写。改动会自动记在这台设备的浏览器里。":{"zh": "直接改上面的列表，预览立刻更新；清空列表会生成一页空白标签，可以打印后手写。改动会自动记在这台设备的浏览器里。", "ja": "上の一覧を書き換えるとプレビューがすぐ更新されます。一覧を空にすると空白ラベル1ページになり、印刷して手書きできます。変更はこの端末のブラウザに自動保存されます。", "en": "Edit the list above and the preview updates instantly. Clear the list to get a page of blank labels to handwrite after printing. Changes are saved automatically in this browser."},"恢复场景预设":{"zh": "恢复场景预设", "ja": "プリセットに戻す", "en": "Restore preset"},"标签有哪几种尺寸？一页能打多少枚？":{"zh": "标签有哪几种尺寸？一页能打多少枚？", "ja": "サイズは？1ページに何枚印刷できますか？", "en": "What sizes are there, and how many fit on a page?"},"三种毫米精确尺寸：大92×58mm（搬家纸箱、储物箱，A4/Letter每页8枚）、中61×38mm（收纳盒、文件夹，每页18枚）、小45×28mm（调料瓶、小罐子，A4每页36枚、Letter每页32枚）。标签之间留2mm间隔，沿虚线裁切。打印时请选「实际大小/100%」，不要选「适合页面」，尺寸才准确。":{"zh": "三种毫米精确尺寸：大92×58mm（搬家纸箱、储物箱，A4/Letter每页8枚）、中61×38mm（收纳盒、文件夹，每页18枚）、小45×28mm（调料瓶、小罐子，A4每页36枚、Letter每页32枚）。标签之间留2mm间隔，沿虚线裁切。打印时请选「实际大小/100%」，不要选「适合页面」，尺寸才准确。", "ja": "mm単位の3サイズです：大92×58mm（段ボール箱・収納ケース、A4・Letterとも1ページ8枚）、中61×38mm（収納ボックス・ファイル、1ページ18枚）、小45×28mm（調味料びん・小容器、A4で36枚・Letterで32枚）。ラベルの間には2mmの余白があり、点線に沿って切ります。印刷時は「実際のサイズ／100%」を選んでください（「用紙に合わせる」だと大きさが変わります）。", "en": "Three exact millimetre sizes: Large 92×58mm for moving boxes and bins (8 per A4/Letter page), Medium 61×38mm for storage boxes and folders (18 per page), Small 45×28mm for spice jars and canisters (36 per A4 page, 32 per Letter page). Labels sit 2mm apart — cut along the dashed lines. Print at “Actual size / 100%”, not “Fit to page”, so the sizes stay exact."},"能打在市售标签纸上吗？":{"zh": "能打在市售标签纸上吗？", "ja": "市販のラベル用紙にも印刷できますか？", "en": "Can I print on store-bought label paper?"},"可以尝试，但各品牌标签纸的排版（面付け）不一样，本站不承诺与某个型号完全对位。先用普通纸试打一张，叠在标签纸上对光看虚线位置是否对齐，对齐了再正式打。最稳妥的用法是普通纸打印、沿虚线剪下，用胶水、双面胶或透明胶带贴上。":{"zh": "可以尝试，但各品牌标签纸的排版（面付け）不一样，本站不承诺与某个型号完全对位。先用普通纸试打一张，叠在标签纸上对光看虚线位置是否对齐，对齐了再正式打。最稳妥的用法是普通纸打印、沿虚线剪下，用胶水、双面胶或透明胶带贴上。", "ja": "できますが、ラベル用紙の面付けは製品ごとに違うので、特定の型番との一致は保証しません。まず普通紙に試し刷りしてラベル用紙に重ね、点線の位置が合うか確認してから本番を印刷してください。いちばん確実なのは、普通紙に印刷して点線に沿って切り、のり・両面テープ・透明テープで貼る方法です。", "en": "You can try, but label-paper layouts differ by brand and we do not promise an exact match with any specific product. Print a test sheet on plain paper first and hold it over the label sheet to check the dashed lines line up. The surest way is plain paper: cut along the dashed lines and stick with glue, double-sided tape or clear tape."},"标签文字怎么排？副标题是什么？":{"zh": "标签文字怎么排？副标题是什么？", "ja": "文字の入れ方は？副題とは何ですか？", "en": "How does the text work? What is the subtitle?"},"列表里一行就是一个标签，最多200个。用竖线 | 可以加一行小字副标题，如「衣物・冬装|卧室衣柜」「客厅・01|书籍・易碎」。文字太长会自动缩小字号并换行，不会撑破标签。每个标签可以打1、2或4枚。":{"zh": "列表里一行就是一个标签，最多200个。用竖线 | 可以加一行小字副标题，如「衣物・冬装|卧室衣柜」「客厅・01|书籍・易碎」。文字太长会自动缩小字号并换行，不会撑破标签。每个标签可以打1、2或4枚。", "ja": "一覧の1行が1枚のラベルで、最大200枚まで作れます。縦線 | のあとに小さい文字の副題を書けます（例：「衣類・冬物|寝室クローゼット」「リビング・01|本・われもの」）。長い文字は自動で小さくなって折り返し、ラベルからはみ出しません。1種類を1・2・4枚ずつ印刷できます。", "en": "One line in the list makes one label, up to 200 labels. Add a small subtitle after a vertical bar |, like “Winter clothes|Bedroom closet” or “Living room · 01|Books · Fragile”. Long text shrinks and wraps automatically instead of bursting the label. Print 1, 2 or 4 copies of each."},"搬家纸箱标签怎么编号最省事？":{"zh": "搬家纸箱标签怎么编号最省事？", "ja": "引っ越し段ボールの番号付けのコツは？", "en": "What is the easiest way to number moving boxes?"},"搬家预设按「房间・编号|内容・标记」排好：先写房间和箱号，再写内容，易碎、优先开箱、贵重物品随身携带等标记放在副标题里。照着预设改成自己家的房间和箱数，贴在纸箱侧面（不要只贴顶面，叠起来就看不见了），到新家按房间直接搬到位。":{"zh": "搬家预设按「房间・编号|内容・标记」排好：先写房间和箱号，再写内容，易碎、优先开箱、贵重物品随身携带等标记放在副标题里。照着预设改成自己家的房间和箱数，贴在纸箱侧面（不要只贴顶面，叠起来就看不见了），到新家按房间直接搬到位。", "ja": "引っ越しプリセットは「部屋・番号|中身・注意書き」の形になっています。部屋と箱番号を先に書き、われもの・すぐ開ける・貴重品は手荷物、といった注意書きは副題に入れます。ご自宅の部屋と箱数に合わせて書き換え、段ボールの側面に貼ってください（上面だけだと積み重ねたときに見えません）。新居では部屋ごとにそのまま運び込めます。", "en": "The moving preset is laid out as “Room · number|Contents · warning”: room and box number first, then contents, with Fragile, Open first or Carry with you in the subtitle. Adapt it to your rooms and box count, and stick labels on the side of each box (top-only labels disappear when boxes are stacked) so everything lands in the right room at the new place."},"清空列表会怎样？输入内容会上传吗？":{"zh": "清空列表会怎样？输入内容会上传吗？", "ja": "一覧を空にするとどうなりますか？入力内容は送信されますか？", "en": "What happens if I clear the list? Is my text uploaded?"},"清空列表会生成一页空白虚线标签，可以打印后手写。所有内容只在你的浏览器里生成并保存在本机，不上传服务器。":{"zh": "清空列表会生成一页空白虚线标签，可以打印后手写。所有内容只在你的浏览器里生成并保存在本机，不上传服务器。", "ja": "一覧を空にすると空白の点線ラベルが1ページ分でき、印刷して手書きできます。すべてブラウザ内で生成され、この端末にだけ保存されます。サーバーには送信されません。", "en": "Clearing the list gives you a page of blank dashed labels to handwrite after printing. Everything is generated in your browser and saved only on this device; nothing is uploaded."}};


  function translateStaticText(lang) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("header,footer,script,style,textarea,[data-i18n],[data-lang-block]")) {
          return NodeFilter.FILTER_REJECT;
        }
        var sheet = p.closest(".sheet");
        if (sheet && !sheet.hasAttribute("data-static-sheet")) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (node.__ptOrig === undefined) node.__ptOrig = node.nodeValue.trim();
      var entry = TEXT_I18N[node.__ptOrig];
      if (entry && entry[lang]) {
        var lead = node.nodeValue.match(/^\s*/)[0];
        var trail = node.nodeValue.match(/\s*$/)[0];
        node.nodeValue = lead + entry[lang] + trail;
      }
    });
    var ph = document.querySelectorAll("[placeholder]");
    for (var i = 0; i < ph.length; i++) {
      if (ph[i].__ptOrigPh === undefined) ph[i].__ptOrigPh = ph[i].getAttribute("placeholder");
      var e = TEXT_I18N[ph[i].__ptOrigPh];
      if (e && e[lang]) ph[i].setAttribute("placeholder", e[lang]);
    }
    var blocks = document.querySelectorAll("[data-lang-block]");
    for (var j = 0; j < blocks.length; j++) {
      blocks[j].style.display =
        blocks[j].getAttribute("data-lang-block") === lang ? "" : "none";
    }
  }

  var origTitle = null;
  function applyLang(lang) {
    if (!DICT[lang]) lang = "en";
    if (origTitle === null) origTitle = document.title;
    var titleEntry = TEXT_I18N[origTitle.trim()];
    document.title = (titleEntry && titleEntry[lang]) ? titleEntry[lang] : origTitle;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (DICT[lang][key]) nodes[i].textContent = DICT[lang][key];
    }
    if (document.documentElement.getAttribute("data-baked-lang") !== lang) {
      translateStaticText(lang);
    }
    var btns = document.querySelectorAll(".lang-toggle button");
    for (var j = 0; j < btns.length; j++) {
      var isActive = btns[j].getAttribute("data-lang") === lang;
      btns[j].classList.toggle("active", isActive);
      btns[j].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
    var nav = document.querySelector("nav.main") || document.querySelector("nav");
    if (nav) nav.setAttribute("aria-label", DICT[lang].navLabel);
    var here = (window.location.pathname.split("/").pop() || "index.html");
    var navLinks = document.querySelectorAll("nav a[href]");
    for (var k = 0; k < navLinks.length; k++) {
      var hrefBase = (navLinks[k].getAttribute("href") || "").split(/[?#]/)[0].split("/").pop();
      if (navLinks[k].classList.contains("current") || hrefBase === here) {
        navLinks[k].setAttribute("aria-current", "page");
      } else {
        navLinks[k].removeAttribute("aria-current");
      }
    }
    var wraps = document.querySelectorAll(".sheet-wrap");
    for (var w = 0; w < wraps.length; w++) {
      wraps[w].setAttribute("aria-label", DICT[lang].previewLabel);
      refreshZoomBtn(wraps[w], lang);
    }
    try { localStorage.setItem("pt-lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("pt-lang-change", { detail: { lang: lang } }));
  }

  function clampInt(v, min, max, def) {
    var n = parseInt(v, 10);
    if (isNaN(n)) n = parseInt(def, 10);
    var lo = parseInt(min, 10), hi = parseInt(max, 10);
    if (isNaN(lo)) lo = n;
    if (isNaN(hi)) hi = n;
    if (lo > hi) { var tmp = lo; lo = hi; hi = tmp; }
    if (isNaN(n)) n = lo;
    return Math.min(hi, Math.max(lo, n));
  }
  function debounce(fn, wait) {
    var timer = null;
    function debounced() {
      var self = this, args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () { timer = null; fn.apply(self, args); },
        wait == null ? 250 : wait);
    }
    debounced.cancel = function () { clearTimeout(timer); timer = null; };
    return debounced;
  }
  var lastPage = null;
  function setPage(paper, orientation) {
    var paperLabel = String(paper || "").toLowerCase() === "letter" ? "Letter" : "A4";
    var orient = orientation === "landscape" ? "landscape" : "portrait";
    lastPage = { paper: paperLabel, orientation: orient };
    var style = document.getElementById("pt-page-rule");
    if (!style) {
      style = document.createElement("style");
      style.id = "pt-page-rule";
      document.head.appendChild(style);
    }
    style.textContent = "@media print{@page{size:" +
      (paperLabel === "Letter" ? "letter" : "A4") + " " + orient + ";margin:10mm}}";
    return { paper: paperLabel, orientation: orient };
  }
  window.addEventListener("beforeprint", function () {
    if (lastPage) setPage(lastPage.paper, lastPage.orientation);
  });

  window.PT = {
    clampInt: clampInt,
    debounce: debounce,
    setPage: setPage,
    dict: DICT,
    lang: currentLang,
    applyLang: applyLang,
    t: function (key) { return (DICT[currentLang()] || DICT.en)[key] || key; },
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    /* Set @page size/orientation (see setPage), then open print dialog. */
    printSheet: function (paper, orientation) {
      setPage(paper, orientation);
      window.print();
    },
    /* SVG guide lines for a square practice cell.
       type: tian （田字格） | mi （米字格） | hui （回宫格） | fang （方格） | cross （十字） */
    cellSVG: function (type) {
      var s = '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' +
        '<rect x="1" y="1" width="98" height="98" fill="none" stroke="var(--grid-outer,#8a94a6)" stroke-width="1.6"/>';
      var dash = 'stroke="var(--grid-dash,#c3cad6)" stroke-width="1" stroke-dasharray="4 3"';
      if (type === "tian" || type === "mi" || type === "cross") {
        s += '<line x1="50" y1="0" x2="50" y2="100" ' + dash + '/>' +
             '<line x1="0" y1="50" x2="100" y2="50" ' + dash + '/>';
      }
      if (type === "mi") {
        s += '<line x1="0" y1="0" x2="100" y2="100" ' + dash + '/>' +
             '<line x1="100" y1="0" x2="0" y2="100" ' + dash + '/>';
      }
      if (type === "hui") {
        s += '<rect x="18" y="18" width="64" height="64" fill="none" ' + dash + '/>';
      }
      return s + "</svg>";
    },
    /* Graduated fading opacity across tracing rows (index 0..total-1).
       First row starts slightly stronger than baseOpacity, fading smoothly to ~10-12%. */
    fadeOpacity: function (baseOpacity, index, total) {
      if (total <= 1) return Math.round(baseOpacity * 100) / 100;
      var hi = Math.min(0.65, Math.max(baseOpacity * 1.45, baseOpacity + 0.14));
      var lo = Math.max(0.08, Math.min(baseOpacity * 0.45, 0.16));
      var val = hi - (hi - lo) * (index / (total - 1));
      return Math.round(val * 100) / 100;
    },
    /* Stateless URL share helper: restores query params on load and copies
       current configuration URL on button click (never sends data to a server). */
    initShare: function (btnId, statusId, getParams, applyParams) {
      try {
        var qs = window.location.search;
        if (qs && qs.length > 1 && typeof URLSearchParams === "function") {
          var sp = new URLSearchParams(qs);
          if (applyParams) applyParams(sp);
        }
      } catch (e) {}
      var btn = document.getElementById(btnId);
      var statusEl = statusId ? document.getElementById(statusId) : null;
      if (!btn) return;
      var timer = null;
      function setMsg(text) {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.style.display = text ? "block" : "none";
        clearTimeout(timer);
        if (text) timer = setTimeout(function () { statusEl.style.display = "none"; }, 3500);
      }
      btn.addEventListener("click", function () {
        var url = window.location.href.split("#")[0];
        try {
          if (typeof URLSearchParams === "function" && getParams) {
            var params = getParams() || {};
            /* carry ink-saver state so recipients see the same print mode;
               generic restore in initToolDefaults reads ?ink= on load */
            params.ink = document.documentElement.classList.contains("pt-ink") ? "1" : "0";
            var sp2 = new URLSearchParams();
            Object.keys(params).forEach(function (k) {
              var v = params[k];
              if (v !== undefined && v !== null && String(v) !== "") sp2.set(k, String(v));
            });
            var base = window.location.href.split("?")[0].split("#")[0];
            var str = sp2.toString();
            url = str ? base + "?" + str : base;
            if (window.history && window.history.replaceState) {
              window.history.replaceState(null, "", url);
            }
          }
        } catch (e) {}
        function fallbackCopy() {
          try {
            var ta = document.createElement("textarea");
            ta.value = url;
            ta.setAttribute("readonly", "");
            ta.style.cssText = "position:fixed;left:-9999px;top:0";
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(ta);
            setMsg(PT.t(ok ? "shareCopied" : "shareFailed"));
          } catch (err) {
            setMsg(PT.t("shareFailed"));
          }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            setMsg(PT.t("shareCopied"));
          }, fallbackCopy);
        } else {
          fallbackCopy();
        }
      });
    },
    /* One practice cell: size in mm, char (may be ""), opacity 0..1 */
    cell: function (type, sizeMm, ch, opacity) {
      var fontMm = (sizeMm * 0.78).toFixed(1);
      return '<div class="pcell" style="width:' + sizeMm + "mm;height:" + sizeMm + 'mm">' +
        PT.cellSVG(type) +
        (ch ? '<div class="ch" style="font-size:' + fontMm + "mm;opacity:" + opacity + '">' + PT.esc(ch) + "</div>" : "") +
        "</div>";
    },
    onReady: function (fn) {
      if (document.readyState !== "loading") fn();
      else document.addEventListener("DOMContentLoaded", fn);
    }
  };

  /* Grouped nav dropdowns — explicit state machine, JS is the only
     authority: a panel is visible iff its group has .open (CSS has no
     hover/focus show rules). Hover opens via mouseenter on fine pointers;
     label click toggles; Esc / outside click / scroll / switching group /
     focus leaving the group all close. */
  function initNav() {
    var header = document.querySelector("header.site");
    var nav = header && header.querySelector("nav.main");
    var groups = Array.prototype.slice.call(document.querySelectorAll(".nav-group"));
    var canHover = !!(window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    var isMobile = function () {
      return !!(window.matchMedia && window.matchMedia("(max-width: 640px)").matches);
    };
    var openGroupEl = null;
    var pinnedGroupEl = null;
    var drawerBtn = null;

    function setDrawer(open) {
      if (!header || !drawerBtn) return;
      header.classList.toggle("nav-open", open);
      drawerBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) closeAll(null);
    }

    if (header && nav && !header.querySelector(".nav-drawer-btn")) {
      var wrap = header.querySelector(".wrap");
      if (wrap) {
        drawerBtn = document.createElement("button");
        drawerBtn.type = "button";
        drawerBtn.className = "nav-drawer-btn";
        drawerBtn.setAttribute("aria-expanded", "false");
        drawerBtn.setAttribute("aria-label", PT.t("navMenu"));
        drawerBtn.innerHTML = '<span class="nav-drawer-bars" aria-hidden="true"><span></span><span></span><span></span></span>';
        wrap.appendChild(drawerBtn);
        drawerBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          setDrawer(!header.classList.contains("nav-open"));
        });
        document.addEventListener("pt-lang-change", function () {
          drawerBtn.setAttribute("aria-label", PT.t("navMenu"));
        });
      }
    }

    function labelOf(g) { return g.querySelector(".nav-group-label"); }
    function setOpen(g, open) {
      g.classList.toggle("open", open);
      var label = labelOf(g);
      if (label) label.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) openGroupEl = g;
      else {
        if (openGroupEl === g) openGroupEl = null;
        if (pinnedGroupEl === g) pinnedGroupEl = null;
      }
    }
    function closeAll(except) {
      groups.forEach(function (g) { if (g !== except) setOpen(g, false); });
    }
    function open(g) { closeAll(g); setOpen(g, true); }
    function close(g) { setOpen(g, false); }

    groups.forEach(function (g) {
      var label = labelOf(g);
      if (!label) return;
      label.setAttribute("aria-expanded", "false");
      if (canHover) {
        g.addEventListener("mouseenter", function () {
          if (isMobile()) return;
          if (pinnedGroupEl && pinnedGroupEl !== g) return;
          open(g);
        });
        g.addEventListener("mouseleave", function () {
          if (isMobile()) return;
          if (pinnedGroupEl === g) return;
          close(g);
        });
      }
      label.addEventListener("click", function (e) {
        e.stopPropagation();
        if (isMobile()) {
          if (g.classList.contains("open")) close(g);
          else { open(g); pinnedGroupEl = g; }
          return;
        }
        if (g.classList.contains("open") && pinnedGroupEl !== g) {
          /* Hover already opened it: first click pins instead of collapsing. */
          pinnedGroupEl = g;
          return;
        }
        if (g.classList.contains("open")) {
          pinnedGroupEl = null;
          close(g);
        } else {
          open(g);
          pinnedGroupEl = g;
        }
      });
      g.addEventListener("focusout", function (e) {
        if (isMobile()) return;
        if (!e.relatedTarget || !g.contains(e.relatedTarget)) {
          pinnedGroupEl = null;
          close(g);
        }
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest("header.site")) {
        pinnedGroupEl = null;
        closeAll(null);
        setDrawer(false);
      } else if (!e.target.closest(".nav-group") && !e.target.closest(".nav-drawer-btn")) {
        pinnedGroupEl = null;
        closeAll(null);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (openGroupEl) {
        var g = openGroupEl;
        pinnedGroupEl = null;
        close(g);
        var label = labelOf(g);
        if (label && document.activeElement && g.contains(document.activeElement)) label.focus();
      } else if (header && header.classList.contains("nav-open")) {
        setDrawer(false);
        if (drawerBtn) drawerBtn.focus();
      }
    });
    window.addEventListener("scroll", function () {
      if (isMobile()) return;
      var ae = document.activeElement;
      if (openGroupEl && ae && ae.closest && ae.closest(".nav-panel") &&
          openGroupEl.contains(ae)) return;
      pinnedGroupEl = null;
      closeAll(null);
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (!isMobile() && header && header.classList.contains("nav-open")) setDrawer(false);
    });
  }


  /* Preview fit-to-screen: zoom .sheet down so the whole paper width fits
     its container (no horizontal scroll) on every tool page. Screen only —
     @media print forces zoom:1, and beforeprint resets it too. */
  function sheetPageMm(sheet) {
    var isLetter = sheet.classList.contains("letter");
    var isLand = sheet.classList.contains("landscape");
    return isLetter ? (isLand ? { w: 279.4, h: 215.9 } : { w: 215.9, h: 279.4 })
                    : (isLand ? { w: 297, h: 210 } : { w: 210, h: 297 });
  }
  var isPaginating = false;
  function paginatePreview(sheet) {
    if (!sheet || isPaginating) return;
    if (sheet.querySelector(".cal-month, .sheet-page, .jp-sheet.vertical")) return;
    var container = sheet;
    var jp = sheet.children.length <= 2 ? sheet.querySelector(":scope > .jp-sheet") : null;
    if (jp) {
      /* Unwrap horizontal .jp-sheet rows into pagination cleanly while preserving any .sheet-head */
      container = jp;
    }
    var rows = Array.prototype.slice.call(container.children);
    var hasPracticeRows = rows.some(function (el) {
      return el.classList && (el.classList.contains("cell-row") || el.classList.contains("eline"));
    });
    if (!hasPracticeRows) return;
    var dims = sheetPageMm(sheet);
    var prevZoom = sheet.style.zoom;
    sheet.style.zoom = "1";
    var naturalW = sheet.offsetWidth;
    var pxPerMm = naturalW ? (naturalW / dims.w) : (96 / 25.4);
    var usableH = (dims.h - 20) * pxPerMm; /* real 10mm top header + 10mm bottom footer margin */
    var items = Array.prototype.slice.call(sheet.children);
    var units = [];
    items.forEach(function (el) {
      if (el === jp) {
        Array.prototype.slice.call(jp.children).forEach(function (r) { units.push(r); });
      } else {
        units.push(el);
      }
    });
    if (units.length < 2) { sheet.style.zoom = prevZoom; return; }
    var heights = units.map(function (el) {
      var cs = window.getComputedStyle(el);
      return el.getBoundingClientRect().height + (parseFloat(cs.marginBottom) || 0);
    });
    var totalH = heights.reduce(function (a, b) { return a + b; }, 0);
    if (totalH <= usableH + 1) {
      /* Fits on a single page: keep untouched (real 10mm padding already on .sheet) */
      sheet.style.zoom = prevZoom;
      return;
    }
    /* Group rows into separate physical .sheet-page elements, each with real 10mm top/bottom padding */
    isPaginating = true;
    try {
      var pages = [], curPage = [], curH = 0;
      for (var i = 0; i < units.length; i++) {
        var h = heights[i];
        if (curPage.length > 0 && curH + h > usableH + 1) {
          pages.push(curPage);
          curPage = [units[i]];
          curH = h;
        } else {
          curPage.push(units[i]);
          curH += h;
        }
      }
      if (curPage.length) pages.push(curPage);
      sheet.innerHTML = "";
      pages.forEach(function (grp) {
        var p = document.createElement("div");
        p.className = "sheet-page";
        grp.forEach(function (el) { p.appendChild(el); });
        sheet.appendChild(p);
      });
    } finally {
      sheet.style.zoom = prevZoom;
      setTimeout(function () { isPaginating = false; }, 0);
    }
  }
  function snapSheetPages(sheet) {
    if (!sheet) return 1;
    paginatePreview(sheet);
    var explicitPages = sheet.querySelectorAll(".cal-month, .sheet-page").length;
    if (explicitPages > 0) {
      sheet.style.minHeight = "";
      return explicitPages;
    }
    var dims = sheetPageMm(sheet);
    var prevZoom = sheet.style.zoom;
    sheet.style.zoom = "1";
    sheet.style.minHeight = dims.h + "mm";
    /* Convert physical mm height to CSS px using the actual rendered width ratio */
    var naturalW = sheet.offsetWidth;
    var pxPerMm = naturalW ? (naturalW / dims.w) : (96 / 25.4);
    var pageHPx = dims.h * pxPerMm;
    var contentH = sheet.scrollHeight;
    var pages = Math.max(1, Math.ceil((contentH - 2) / pageHPx));
    sheet.style.minHeight = (pages * dims.h) + "mm";
    sheet.style.zoom = prevZoom;
    return pages;
  }
  function paperBadgeText(sheet, lang) {
    if (!sheet) return "";
    var isLetter = sheet.classList.contains("letter");
    var isLand = sheet.classList.contains("landscape");
    var orient = lang === "ja" ? (isLand ? "横" : "縦") :
                 lang === "en" ? (isLand ? "Landscape" : "Portrait") :
                                 (isLand ? "横版" : "竖版");
    var size = isLetter ? (isLand ? "279×216 mm" : "216×279 mm") :
                          (isLand ? "297×210 mm" : "210×297 mm");
    var pages = sheet.__ptPageCount || 1;
    var pgLabel = pages > 1 ? (" · " + pages + (lang === "en" ? " pages" : lang === "ja" ? "ページ" : " 页")) : "";
    return (isLetter ? "Letter " : "A4 ") + orient + " · " + size + pgLabel;
  }
  function refreshZoomBtn(wrap, lang) {
    var ctrl = wrap.__ptZoomCtrl;
    if (!ctrl) return;
    var actual = wrap.getAttribute("data-zoom-mode") === "actual";
    ctrl.fit.textContent = (DICT[lang] || DICT.en).zoomFit;
    ctrl.fit.classList.toggle("active", !actual);
    ctrl.fit.setAttribute("aria-pressed", !actual ? "true" : "false");
    ctrl.actual.classList.toggle("active", actual);
    ctrl.actual.setAttribute("aria-pressed", actual ? "true" : "false");
    if (ctrl.badge) ctrl.badge.textContent = paperBadgeText(wrap.querySelector(".sheet"), lang);
  }
  function fitSheets() {
    var wraps = document.querySelectorAll(".sheet-wrap");
    for (var i = 0; i < wraps.length; i++) {
      var wrap = wraps[i], sheet = wrap.querySelector(".sheet");
      if (!sheet) continue;
      if (wrap.getAttribute("data-zoom-mode") === "actual") {
        sheet.style.zoom = "1"; /* actual size: allow horizontal scroll */
        sheet.__ptPageCount = snapSheetPages(sheet);
        if (wrap.__ptZoomCtrl && wrap.__ptZoomCtrl.badge) {
          wrap.__ptZoomCtrl.badge.textContent = paperBadgeText(sheet, currentLang());
        }
        continue;
      }
      sheet.style.marginLeft = "";
      sheet.style.zoom = "1";
      sheet.__ptPageCount = snapSheetPages(sheet);
      var cs = window.getComputedStyle(wrap);
      var padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      /* bottom padding may be a large scroll spacer (calendar), so only
         count top padding + a small bottom inset for height fitting */
      var padY = parseFloat(cs.paddingTop) + 14;
      var naturalW = sheet.offsetWidth;
      if (!naturalW) continue;
      var scale = Math.min(1, (wrap.clientWidth - padX) / naturalW);
      var firstMonth = sheet.querySelector(".cal-month");
      if (firstMonth && wrap.clientHeight > 240) {
        var scs = window.getComputedStyle(sheet);
        var sheetPadY = parseFloat(scs.paddingTop) + parseFloat(scs.paddingBottom);
        var monthH = firstMonth.offsetHeight + sheetPadY;
        if (monthH > 0) {
          scale = Math.min(scale, (wrap.clientHeight - padY) / monthH);
          /* Also fit the whole first month in the viewport space left
             below the preview top (header/title/lede/month-nav above),
             so the last week row is not below the fold on load. */
          var top = wrap.getBoundingClientRect().top;
          var availH = window.innerHeight - Math.max(top, 0) - 12;
          if (top > 0 && availH > 240) {
            scale = Math.min(scale, (availH - padY) / monthH);
          }
        }
      }
      sheet.style.zoom = String(Math.max(0.2, scale));
      if (wrap.__ptZoomCtrl && wrap.__ptZoomCtrl.badge) {
        wrap.__ptZoomCtrl.badge.textContent = paperBadgeText(sheet, currentLang());
      }
    }
  }
  function initFitSheets() {
    var wraps = document.querySelectorAll(".sheet-wrap");
    if (!wraps.length) return;
    for (var i = 0; i < wraps.length; i++) {
      (function (wrap) {
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute("role", "region");
        wrap.setAttribute("aria-label", PT.t("previewLabel"));
        if (wrap.__ptZoomCtrl || !wrap.parentNode) return;
        var bar = document.createElement("div");
        bar.className = "sheet-tools no-print";
        var badge = document.createElement("span");
        badge.className = "sheet-paper-badge";
        bar.appendChild(badge);
        var grp = document.createElement("div");
        grp.className = "sheet-zoom-group";
        grp.setAttribute("role", "group");
        grp.setAttribute("aria-label", PT.t("previewLabel"));
        var fitBtn = document.createElement("button");
        fitBtn.type = "button";
        fitBtn.className = "active";
        var actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.textContent = "100%";
        grp.appendChild(fitBtn);
        grp.appendChild(actBtn);
        bar.appendChild(grp);
        wrap.parentNode.insertBefore(bar, wrap);
        wrap.__ptZoomCtrl = { fit: fitBtn, actual: actBtn, badge: badge };
        refreshZoomBtn(wrap, currentLang());
        function setZoomMode(actual) {
          wrap.setAttribute("data-zoom-mode", actual ? "actual" : "fit");
          var sheet = wrap.querySelector(".sheet");
          if (sheet) {
            sheet.style.zoom = "1";
            sheet.style.marginLeft = actual ? "0" : "";
          }
          refreshZoomBtn(wrap, currentLang());
          if (actual) wrap.scrollLeft = 0; else fitSheets();
        }
        fitBtn.addEventListener("click", function () { setZoomMode(false); });
        actBtn.addEventListener("click", function () { setZoomMode(true); });
      })(wraps[i]);
    }
    fitSheets();
    var t = null;
    window.addEventListener("resize", function () {
      clearTimeout(t); t = setTimeout(fitSheets, 120);
    });
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () {
        if (isPaginating) return;
        clearTimeout(t); t = setTimeout(fitSheets, 30);
      });
      var sheets = document.querySelectorAll(".sheet-wrap .sheet");
      for (var i = 0; i < sheets.length; i++) {
        mo.observe(sheets[i], { childList: true, attributes: true, attributeFilter: ["class"] });
      }
    }
    window.addEventListener("beforeprint", function () {
      var sheets = document.querySelectorAll(".sheet-wrap .sheet");
      for (var i = 0; i < sheets.length; i++) {
        sheets[i].style.zoom = "1";
        sheets[i].style.minHeight = "";
      }
    });
    window.addEventListener("afterprint", fitSheets);
  }


  /* Practice-font picker (writing pages marked data-font-picker).
     Presets are platform font-family stacks (no webfonts, no CDN).
     "Load all local fonts" uses the Local Font Access API
     (window.queryLocalFonts, Chrome/Edge, user-gesture + permission);
     other browsers get a disabled button + hint, and manual name entry
     always works. Choice persists in localStorage pt-font and applies
     via --practice-font / --practice-weight on <html>, so preview and
     print use the same font. */
  var FONT_PRESETS = [
    { label: "楷体 Kaiti", css: '"Kaiti SC","STKaiti","KaiTi","DFKai-SB","BiauKai",serif' },
    { label: "宋体 Songti", css: '"Songti SC","STSong","SimSun","PMingLiU",serif' },
    { label: "黑体 / ゴシック Heiti", css: '"PingFang SC","Microsoft YaHei","Hiragino Kaku Gothic ProN","Noto Sans CJK SC",sans-serif' },
    { label: "圆体 / 丸ゴシック Rounded", css: '"Yuanti SC","YouYuan","Hiragino Maru Gothic ProN","M PLUS Rounded 1c",sans-serif' },
    { label: "Hiragino 角ゴ", css: '"Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
    { label: "游ゴシック Yu Gothic", css: '"Yu Gothic","YuGothic","Hiragino Kaku Gothic ProN",sans-serif' },
    { label: "游明朝 Yu Mincho", css: '"Yu Mincho","YuMincho","Hiragino Mincho ProN",serif' },
    { label: "Georgia", css: 'Georgia,"Times New Roman",serif' },
    { label: "Comic Sans", css: '"Comic Sans MS","Segoe Print","Bradley Hand",cursive,sans-serif' },
    { label: "手書き Handwriting", css: '"Segoe Print","Bradley Hand","Comic Sans MS",cursive,sans-serif' }
  ];
  function validWeight(w) {
    w = parseInt(w, 10);
    return (w === 300 || w === 400 || w === 700) ? w : 400;
  }
  function savedFont() {
    try {
      var s = JSON.parse(localStorage.getItem("pt-font") || "null");
      if (s && typeof s.css === "string") { s.css = s.css.replace(/\\/g, ""); return s; }
    } catch (e) {}
    return null;
  }
  function applyFontChoice(choice) {
    if (choice && choice.weight) {
      choice = { css: choice.css || "", weight: validWeight(choice.weight) };
    }
    var rootEl = document.documentElement;
    if (choice && choice.css) rootEl.style.setProperty("--practice-font", choice.css);
    else rootEl.style.removeProperty("--practice-font");
    if (choice && choice.weight) rootEl.style.setProperty("--practice-weight", String(choice.weight));
    else rootEl.style.removeProperty("--practice-weight");
    try {
      if (choice && (choice.css || choice.weight)) localStorage.setItem("pt-font", JSON.stringify(choice));
      else localStorage.removeItem("pt-font");
    } catch (e) {}
  }
  function initFontPicker() {
    applyFontChoice(savedFont());
    var panel = document.querySelector("[data-font-picker] .controls");
    if (!panel) return;
    var printBtn = panel.querySelector("#printBtn");
    var wrap = document.createElement("div");
    wrap.className = "font-picker";
    wrap.innerHTML =
      '<label class="field"><span data-fp="label"></span>' +
      '<select class="fp-select"></select></label>' +
      '<label class="field"><span data-fp="weightLabel"></span>' +
      '<select class="fp-weight">' +
      '<option value="300" data-fp="light"></option>' +
      '<option value="400" data-fp="normal"></option>' +
      '<option value="700" data-fp="bold"></option></select></label>' +
      '<label class="field"><span data-fp="manualLabel"></span>' +
      '<input type="text" class="fp-manual" autocomplete="off"></label>' +
      '<button type="button" class="btn ghost fp-load"></button>' +
      '<p class="fp-hint" role="status"></p>';
    if (printBtn) panel.insertBefore(wrap, printBtn); else panel.appendChild(wrap);
    var sel = wrap.querySelector(".fp-select");
    var weightSel = wrap.querySelector(".fp-weight");
    var manual = wrap.querySelector(".fp-manual");
    var loadBtn = wrap.querySelector(".fp-load");
    var hint = wrap.querySelector(".fp-hint");
    var localFamilies = null;
    var defOpt = null, presetGroup = null, localGroup = null, customOpt = null;
    var hintKey = ("queryLocalFonts" in window) ? "" : "fontUnsupported";

    function currentChoice() {
      var s = savedFont();
      return { css: s ? s.css : "", weight: validWeight(s && s.weight) };
    }
    function ensureCustomOption(css) {
      if (!css) return;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i] !== customOpt && sel.options[i].value === css) {
          if (customOpt) { customOpt.remove(); customOpt = null; }
          return;
        }
      }
      if (!customOpt) {
        customOpt = document.createElement("option");
        sel.appendChild(customOpt);
      }
      customOpt.value = css;
      customOpt.textContent = css.replace(/["]/g, "").split(",")[0];
      customOpt.style.fontFamily = css;
    }
    function buildLocalOptions() {
      if (localGroup || !localFamilies || !localFamilies.length) return;
      localGroup = document.createElement("optgroup");
      localGroup.label = PT.t("fontLocalGroup") + " (" + localFamilies.length + ")";
      localFamilies.forEach(function (fam) {
        var o = document.createElement("option");
        o.value = '"' + fam.replace(/["\\]/g, "") + '",sans-serif';
        o.textContent = fam; o.style.fontFamily = o.value;
        localGroup.appendChild(o);
      });
      sel.appendChild(localGroup);
      if (customOpt) { /* local list now covers a previously custom value */
        for (var i = 0; i < localGroup.children.length; i++) {
          if (localGroup.children[i].value === customOpt.value) {
            var v = customOpt.value;
            customOpt.remove(); customOpt = null; sel.value = v;
            break;
          }
        }
      }
    }
    function buildOptions() {
      var choice = currentChoice();
      sel.innerHTML = "";
      defOpt = document.createElement("option");
      defOpt.value = ""; defOpt.textContent = PT.t("fontDefault");
      sel.appendChild(defOpt);
      presetGroup = document.createElement("optgroup");
      presetGroup.label = PT.t("fontPresetGroup");
      FONT_PRESETS.forEach(function (p) {
        var o = document.createElement("option");
        o.value = p.css; o.textContent = p.label; o.style.fontFamily = p.css;
        presetGroup.appendChild(o);
      });
      sel.appendChild(presetGroup);
      buildLocalOptions();
      ensureCustomOption(choice.css);
      sel.value = choice.css || "";
      weightSel.value = String(validWeight(choice.weight));
    }
    function refreshLabels() {
      wrap.querySelector('[data-fp="label"]').textContent = PT.t("fontLabel");
      wrap.querySelector('[data-fp="weightLabel"]').textContent = PT.t("fontWeight");
      wrap.querySelector('[data-fp="manualLabel"]').textContent = PT.t("fontManual");
      wrap.querySelector('[data-fp="light"]').textContent = PT.t("fontLight");
      wrap.querySelector('[data-fp="normal"]').textContent = PT.t("fontNormal");
      wrap.querySelector('[data-fp="bold"]').textContent = PT.t("fontBold");
      loadBtn.textContent = PT.t("fontLoadLocal");
      manual.placeholder = PT.t("fontManual");
      hint.textContent = hintKey ? PT.t(hintKey) : "";
      if (defOpt) defOpt.textContent = PT.t("fontDefault");
      if (presetGroup) presetGroup.label = PT.t("fontPresetGroup");
      if (localGroup) {
        localGroup.label = PT.t("fontLocalGroup") + " (" + localFamilies.length + ")";
      }
    }
    sel.addEventListener("change", function () {
      applyFontChoice({ css: sel.value, weight: validWeight(weightSel.value) });
    });
    weightSel.addEventListener("change", function () {
      applyFontChoice({ css: sel.value, weight: validWeight(weightSel.value) });
    });
    function applyManual() {
      var name = manual.value.trim().replace(/[";{}\\]/g, "");
      if (!name) {
        applyFontChoice({ css: "", weight: validWeight(weightSel.value) });
        sel.value = "";
        return;
      }
      var css = '"' + name + '","Kaiti SC","Hiragino Kaku Gothic ProN",sans-serif';
      applyFontChoice({ css: css, weight: validWeight(weightSel.value) });
      ensureCustomOption(css);
      sel.value = css;
    }
    var applyManualDebounced = PT.debounce(applyManual, 300);
    manual.addEventListener("input", applyManualDebounced);
    manual.addEventListener("change", function () {
      applyManualDebounced.cancel();
      applyManual();
    });
    if (!("queryLocalFonts" in window)) {
      loadBtn.disabled = true;
    } else {
      loadBtn.addEventListener("click", function () {
        loadBtn.disabled = true;
        loadBtn.textContent = PT.t("fontLoading");
        window.queryLocalFonts().then(function (fonts) {
          var seen = {}, fams = [];
          fonts.forEach(function (f) {
            if (f.family && !seen[f.family]) { seen[f.family] = 1; fams.push(f.family); }
          });
          fams.sort(function (a, b) { return a.localeCompare(b); });
          localFamilies = fams;
          hintKey = "fontLoaded";
          buildLocalOptions();
          refreshLabels();
        }).catch(function () {
          hintKey = "fontDenied";
          hint.textContent = PT.t(hintKey);
        }).then(function () {
          loadBtn.disabled = false;
          loadBtn.textContent = PT.t("fontLoadLocal");
        });
      });
    }
    document.addEventListener("pt-lang-change", refreshLabels);
    buildOptions();
    refreshLabels();
  }

  function initLedeToggles() {
    var ledes = document.querySelectorAll("main.tool .lede");
    for (var i = 0; i < ledes.length; i++) {
      (function (el) {
        if (el.__ptToggle || !el.parentNode) return;
        var box = document.createElement("div");
        box.className = "lede-box no-print";
        el.parentNode.insertBefore(box, el);
        box.appendChild(el);
        el.classList.add("clamp");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lede-toggle";
        btn.setAttribute("aria-expanded", "false");
        function checkOverflow() {
          if (el.classList.contains("expanded")) { btn.hidden = false; return; }
          btn.hidden = el.scrollHeight <= el.clientHeight + 2;
        }
        function sync() {
          var expanded = el.classList.contains("expanded");
          btn.textContent = PT.t(expanded ? "ledeLess" : "ledeMore");
          btn.setAttribute("aria-expanded", expanded ? "true" : "false");
          checkOverflow();
        }
        btn.addEventListener("click", function () {
          el.classList.toggle("expanded");
          sync();
        });
        box.appendChild(btn);
        el.__ptToggle = btn;
        sync();
        window.addEventListener("resize", checkOverflow);
        document.addEventListener("pt-lang-change", function () {
          setTimeout(sync, 0);
        });
      })(ledes[i]);
    }
  }

  /* Keep select title = full selected text so narrow-screen ellipsis stays readable */
  function initSelectTitles() {
    var sels = document.querySelectorAll("select");
    function sync(sel) {
      var o = sel.options[sel.selectedIndex];
      if (o) sel.title = o.textContent.trim();
    }
    for (var i = 0; i < sels.length; i++) {
      (function (sel) {
        sync(sel);
        sel.addEventListener("change", function () { sync(sel); });
        document.addEventListener("pt-lang-change", function () {
          setTimeout(function () { sync(sel); }, 0);
        });
      })(sels[i]);
    }
  }

  /* ---------- generic tool defaults: state sync + ink saver ----------
     Auto-applies to every tool page with .panel + .sheet; no per-page code.
     - Panel controls (input/select/textarea with id) persist to
       localStorage key "pt-state:<pathname>" on change, local only.
     - On load, URL query params (control id = param name, ink=0|1) win
       over saved state per control; saved state fills the rest. Legacy
       short-key share params likewise win for their mapped control only.
       Unknown params (nocache, tracking) never disable restore.
     - Restore is deferred one tick so page onReady defaults (language
       presets, fill-if-empty text, short-key share params) run first and
       restored values win over them.
     - Values are validated before applying (select/radio option exists,
       number/range clamped to min/max, checkbox boolean, text capped);
       invalid values are ignored, never throw.
     - "Copy settings link" encodes only values that differ from the page
       defaults, caps each value and the total URL length, and reports
       when long values (e.g. class lists) had to be left out. Pages that
       already ship their own #shareBtn keep it; no duplicate is injected.
     - Ink saver toggles html.pt-ink (CSS grayscales .sheet on screen and
       in print). The class lives on <html>, not .sheet, because several
       pages reset sheet.className on every render. */
  var STATE_MAX_VALUE = 500;   /* per-value cap for share-link params */
  var STATE_MAX_URL = 1800;    /* total share-link length cap */
  var STATE_MAX_TEXT = 20000;  /* per-value cap for local restore */

  function validateStateValue(spec, raw) {
    if (!spec || raw === undefined || raw === null) return undefined;
    if (spec.kind === "checkbox") {
      if (raw === true || raw === "1" || raw === "true") return true;
      if (raw === false || raw === "0" || raw === "false") return false;
      return undefined;
    }
    if (spec.kind === "select" || spec.kind === "radio") {
      var v = String(raw);
      return (spec.options || []).indexOf(v) >= 0 ? v : undefined;
    }
    if (spec.kind === "number" || spec.kind === "range") {
      var n = parseFloat(raw);
      if (!isFinite(n)) return undefined;
      if (isFinite(spec.min)) n = Math.max(spec.min, n);
      if (isFinite(spec.max)) n = Math.min(spec.max, n);
      return String(Math.round(n * 1000) / 1000);
    }
    if (typeof raw !== "string" && typeof raw !== "number") return undefined;
    var cap = spec.maxlength > 0 ? spec.maxlength : STATE_MAX_TEXT;
    return String(raw).replace(/\0/g, "").slice(0, cap);
  }
  function mergeState(saved, url) {
    var out = {}, k;
    if (saved) for (k in saved) if (Object.prototype.hasOwnProperty.call(saved, k)) out[k] = saved[k];
    if (url) for (k in url) if (Object.prototype.hasOwnProperty.call(url, k)) out[k] = url[k];
    return out;
  }
  /* entries/defaults: {key: stringValue}. Returns {params, truncated}. */
  function buildShareParams(entries, defaults, ink, baseLength) {
    var params = {}, truncated = false;
    var len = (baseLength || 0) + 1; /* "?" */
    Object.keys(entries || {}).forEach(function (k) {
      var v = String(entries[k]);
      if (defaults && String(defaults[k]) === v) return;
      if (v.length > STATE_MAX_VALUE) { truncated = true; return; }
      var add = encodeURIComponent(k).length + 1 + encodeURIComponent(v).length + 1;
      if (len + add > STATE_MAX_URL) { truncated = true; return; }
      params[k] = v;
      len += add;
    });
    params.ink = ink ? "1" : "0";
    return { params: params, truncated: truncated };
  }
  PT.stateTools = {
    validate: validateStateValue,
    merge: mergeState,
    buildShareParams: buildShareParams,
    maxValue: STATE_MAX_VALUE,
    maxUrl: STATE_MAX_URL
  };

  function initToolDefaults() {
    var panel = document.querySelector(".panel");
    var sheet = document.querySelector(".sheet");
    if (!panel || !sheet || panel.__ptDefaults) return;
    panel.__ptDefaults = true;

    var SKIP_TYPES = { file: 1, password: 1, hidden: 1, button: 1, submit: 1, reset: 1, image: 1 };
    var controls = []; /* {key, kind, els:[...], spec} */
    var byKey = {};
    Array.prototype.forEach.call(
      panel.querySelectorAll("input[id], select[id], textarea[id]"),
      function (el) {
        if (el.hasAttribute("data-no-state")) return;
        var tag = el.tagName.toLowerCase();
        var type = tag === "input" ? (el.getAttribute("type") || "text").toLowerCase() : tag;
        if (SKIP_TYPES[type]) return;
        var kind = type === "checkbox" ? "checkbox"
          : type === "radio" ? "radio"
          : type === "range" ? "range"
          : type === "number" ? "number"
          : tag === "select" ? "select"
          : tag === "textarea" ? "textarea" : "text";
        var key = kind === "radio" ? (el.getAttribute("name") || el.id) : el.id;
        if (byKey[key]) { byKey[key].els.push(el); return; }
        var entry = { key: key, kind: kind, els: [el], spec: { kind: kind } };
        byKey[key] = entry;
        controls.push(entry);
      });
    controls.forEach(function (c) {
      var el = c.els[0];
      if (c.kind === "select") {
        c.spec.options = Array.prototype.map.call(el.options, function (o) { return o.value; });
      } else if (c.kind === "radio") {
        c.spec.options = c.els.map(function (r) { return r.value; });
      } else if (c.kind === "number" || c.kind === "range") {
        c.spec.min = parseFloat(el.getAttribute("min"));
        c.spec.max = parseFloat(el.getAttribute("max"));
      } else if (c.kind === "text" || c.kind === "textarea") {
        c.spec.maxlength = parseInt(el.getAttribute("maxlength"), 10) || 0;
      }
    });

    function readValue(c) { /* storage form: boolean for checkbox, string else */
      if (c.kind === "checkbox") return !!c.els[0].checked;
      if (c.kind === "radio") {
        for (var i = 0; i < c.els.length; i++) if (c.els[i].checked) return c.els[i].value;
        return "";
      }
      return c.els[0].value;
    }
    function stringValue(c) {
      var v = readValue(c);
      return c.kind === "checkbox" ? (v ? "1" : "0") : String(v);
    }
    function snapshotStrings() {
      var out = {};
      controls.forEach(function (c) { out[c.key] = stringValue(c); });
      return out;
    }
    var defaults = snapshotStrings();

    var storageKey = "pt-state:" + window.location.pathname;
    function loadSaved() {
      try {
        var s = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (s && typeof s === "object" && s.values && typeof s.values === "object") return s;
      } catch (e) {}
      return null;
    }
    var inkOn = false;
    /* suppressed until restore runs, so a pagehide/early change before
       the deferred restore cannot overwrite saved state with defaults */
    var suppressSave = true;
    function applyInk(on) {
      inkOn = !!on;
      document.documentElement.classList.toggle("pt-ink", inkOn);
      if (inkInput) inkInput.checked = inkOn;
    }
    function save() {
      if (suppressSave) return;
      var values = {};
      controls.forEach(function (c) { values[c.key] = readValue(c); });
      try {
        var json = JSON.stringify({ v: 1, values: values, ink: inkOn });
        if (json.length <= 120000) localStorage.setItem(storageKey, json);
      } catch (e) {}
    }
    var saveDebounced = debounce(save, 150);
    panel.addEventListener("input", saveDebounced);
    /* change saves immediately, and pagehide flushes any pending
       debounced save, so edit-then-refresh never loses the last value */
    panel.addEventListener("change", save);
    window.addEventListener("pagehide", save);

    /* injected controls: ink toggle (+ settings link unless page has one) */
    var box = document.createElement("div");
    box.className = "pt-defaults no-print";
    var inkLabel = document.createElement("label");
    inkLabel.className = "field check pt-ink-toggle";
    var inkInput = document.createElement("input");
    inkInput.type = "checkbox";
    inkInput.setAttribute("data-no-state", "");
    var inkText = document.createElement("span");
    inkText.setAttribute("data-i18n", "inkSaver");
    inkText.textContent = PT.t("inkSaver");
    inkLabel.appendChild(inkInput);
    inkLabel.appendChild(inkText);
    box.appendChild(inkLabel);
    inkInput.addEventListener("change", function () {
      applyInk(inkInput.checked);
      save();
    });

    var statusEl = null;
    if (!panel.querySelector("#shareBtn")) {
      var shareBtn = document.createElement("button");
      shareBtn.type = "button";
      shareBtn.className = "btn secondary share-btn pt-config-btn";
      shareBtn.setAttribute("data-i18n", "configLink");
      shareBtn.textContent = PT.t("configLink");
      statusEl = document.createElement("p");
      statusEl.className = "share-status pt-config-status";
      statusEl.setAttribute("role", "status");
      box.appendChild(shareBtn);
      box.appendChild(statusEl);
      var statusTimer = null;
      function setStatus(text) {
        statusEl.textContent = text;
        statusEl.style.display = text ? "block" : "none";
        clearTimeout(statusTimer);
        if (text) statusTimer = setTimeout(function () { statusEl.style.display = "none"; }, 4000);
      }
      shareBtn.addEventListener("click", function () {
        var base = window.location.href.split("?")[0].split("#")[0];
        var built = buildShareParams(snapshotStrings(), defaults, inkOn, base.length);
        var sp = new URLSearchParams();
        Object.keys(built.params).forEach(function (k) { sp.set(k, built.params[k]); });
        var url = base + "?" + sp.toString();
        try {
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", url);
          }
        } catch (e) {}
        function done(ok) {
          setStatus(PT.t(!ok ? "shareFailed" : built.truncated ? "shareTooLong" : "shareCopied"));
        }
        function fallbackCopy() {
          try {
            var ta = document.createElement("textarea");
            ta.value = url;
            ta.setAttribute("readonly", "");
            ta.style.cssText = "position:fixed;left:-9999px;top:0";
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(ta);
            done(ok);
          } catch (err) { done(false); }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { done(true); }, fallbackCopy);
        } else {
          fallbackCopy();
        }
      });
    }
    var cta = panel.querySelector(".panel-cta");
    var privacy = panel.querySelector(".privacy");
    if (cta) cta.appendChild(box);
    else if (privacy) panel.insertBefore(box, privacy);
    else panel.appendChild(box);

    /* restore (deferred: page onReady defaults/share run first) */
    setTimeout(function () {
      /* defaults stays the initial HTML snapshot: re-snapshotting here
         would bake shared-link values into "defaults" and a re-copied
         link would silently drop them. Language-preset fills therefore
         appear in copied links, which keeps them exact for recipients. */
      var saved = loadSaved();
      var urlValues = {};
      var urlInk = null;
      /* Legacy short-key share params (four pages' own #shareBtn) map to
         control ids; a present short key wins over saved state for that
         control only. Unknown params (nocache, tracking, ...) must NOT
         disable saved-state restore — that was the refresh-resets bug:
         any non-tracking param used to skip localStorage entirely. */
      var SHORT_KEYS = {
        y: "year", sm: "startMonth", m: "months", r: "region", r2: "region2",
        ws: "weekStart", p: "paper", o: "orientation", sn: "showNames",
        sw: "shadeWeekend", wn: "showWeekNum", nt: "showNotes", ev: "events",
        t: "text", g: "gridType", sz: "size", op: "opacity", rp: "repeats",
        bl: "blanks", th: "gridTheme", fd: "fadeOut", hd: "showHead",
        h: "height", cp: "copies", red: "redBase", n: "nameInput",
        rd: "reading", lc: "lineColor"
      };
      var shortKeyWins = {};
      try {
        var sp = new URLSearchParams(window.location.search || "");
        sp.forEach(function (v, k) {
          if (k === "ink") urlInk = validateStateValue({ kind: "checkbox" }, v);
          else if (byKey[k]) urlValues[k] = v;
          else if (SHORT_KEYS[k] && byKey[SHORT_KEYS[k]]) shortKeyWins[SHORT_KEYS[k]] = true;
          else if (k === "rp" && byKey.repeatAcross) shortKeyWins.repeatAcross = true;
        });
      } catch (e) {}
      applyInk(urlInk !== null && urlInk !== undefined ? urlInk
        : !!(saved && saved.ink === true));
      /* URL wins per control; saved state fills everything else */
      var savedValues = {};
      if (saved && saved.values) {
        Object.keys(saved.values).forEach(function (k) {
          if (!shortKeyWins[k]) savedValues[k] = saved.values[k];
        });
      }
      var merged = mergeState(savedValues, urlValues);
      var changed = [];
      suppressSave = true;
      try {
        controls.forEach(function (c) {
          if (!Object.prototype.hasOwnProperty.call(merged, c.key)) return;
          var v = validateStateValue(c.spec, merged[c.key]);
          if (v === undefined) return;
          var before = stringValue(c);
          if (c.kind === "checkbox") c.els[0].checked = v;
          else if (c.kind === "radio") {
            c.els.forEach(function (r) { r.checked = r.value === v; });
          } else c.els[0].value = v;
          if (stringValue(c) !== before) changed.push(c);
        });
        if (changed.length) {
          /* change on every changed control (select titles etc.), then
             input on each changed non-select control (some handlers
             regenerate data, e.g. math range/count, so one render event
             is not always enough). Select input is dispatched only when
             no text/textarea changed: preset selects (habit/oshitaku)
             confirm + overwrite their list textarea on input, and when
             the list itself was restored, any other control's render
             already reads the select's restored value. */
          changed.forEach(function (c) {
            c.els.forEach(function (el) {
              if (c.kind !== "radio" || el.checked) {
                el.dispatchEvent(new Event("change", { bubbles: true }));
              }
            });
          });
          var hasText = changed.some(function (c) {
            return c.kind === "text" || c.kind === "textarea";
          });
          changed.forEach(function (c) {
            if (c.kind === "select" && hasText) return;
            var el = c.kind === "radio"
              ? (c.els.filter(function (r) { return r.checked; })[0] || c.els[0])
              : c.els[0];
            el.dispatchEvent(new Event("input", { bubbles: true }));
          });
        }
      } catch (e) {}
      suppressSave = false;
    }, 0);
  }


  /* ---------- guide strip: plain-language intro + preset cards + next step ----------
     External UI/UX review (2026-12-20): a tool page must not open as a cold
     parameter form. Core pages get one human sentence, scene tags, and 2-3
     one-tap preset cards (CSS thumbnails, no external images) above the
     workbench, plus a "next step" recommendation after the preview so one
     print leads to a connected task. All copy is trilingual here; preset
     values only touch existing controls and dispatch the same events a user
     edit would, so state persistence / share links keep working. */
  var GUIDE_TAGS = {
    zh: ["A4 / Letter", "免注册 · 无水印", "便利店也能打"],
    ja: ["A4 / Letter", "登録不要・透かしなし", "コンビニ印刷OK"],
    en: ["A4 / Letter", "No sign-up, no watermark", "Convenience-store friendly"]
  };
  var GUIDE_UI = {
    zh: { presets: "一键套用，先看成品再微调", next: "打印完，接着做这个", apply: "套用",
          canvas: "白纸里的内容才会打印出来", print: "打印 / 存 PDF" },
    ja: { presets: "ワンタップで完成形を見てから調整", next: "印刷のあとは、こちらも", apply: "適用",
          canvas: "白い紙の中だけが印刷されます", print: "印刷 / PDF保存" },
    en: { presets: "One tap to a finished sheet, then tweak", next: "After printing, try this next", apply: "Apply",
          canvas: "Only what's on the white paper prints", print: "Print / Save PDF" }
  };
  function G(zh, ja, en) { return { zh: zh, ja: ja, en: en }; }
  var PAGE_GUIDE = {
    "calendar.html": {
      line: G("选好地区，一整年的假日、连休和调休就排好了，贴墙上全家都能看。",
              "国を選ぶだけで、祝日・連休・振替出勤入りの1年カレンダーが完成。壁に貼って家族で共有。",
              "Pick a country and get a full year with holidays and long weekends, ready to pin on the wall."),
      presets: [
        { thumb: "cal", name: G("2027 日本祝日全年", "2027 日本の祝日・1年分", "Japan 2027, full year"),
          desc: G("横版月历 · 每月一页", "横向き・月ごとに1ページ", "Landscape, one month per page"),
          values: { year: "2027", months: "12", region: "JP", region2: "NONE", orientation: "landscape", paper: "A4", showNames: true, shadeWeekend: true } },
        { thumb: "cal", name: G("全年一页总览", "1年を1ページで一覧", "Whole year on one page"),
          desc: G("贴冰箱门看连休", "冷蔵庫に貼って連休チェック", "For the fridge door"),
          values: { year: "2027", months: "year", orientation: "landscape", paper: "A4", showNames: true } },
        { thumb: "mono", name: G("极简省墨版", "省インク・モノクロ版", "Ink-saver B&W"),
          desc: G("黑白打印也清楚", "白黒印刷でも見やすい", "Clear in black & white"),
          values: { months: "12", orientation: "landscape", shadeWeekend: false }, ink: true }
      ],
      next: [
        { href: "oshitaku.html", name: G("配一张晨间流程板", "朝の支度ボードも作る", "Add a morning routine board"),
          desc: G("日历看日期，流程板管每天早上", "日付はカレンダー、朝は支度ボードで", "Calendar for dates, routine board for mornings") },
        { href: "habit-chart.html", name: G("再做一张习惯打卡表", "ごほうびチェック表も", "Make a habit chart too"),
          desc: G("刷牙、读书，集满星星换奖励", "歯みがき・読書、星を集めてごほうび", "Brush, read, earn stars") }
      ]
    },
    "name-tracing.html": {
      line: G("输入孩子的名字，就有一整页描红：先看范字，再描浅字，最后自己写。",
              "名前を入れるだけで1ページ完成。お手本→なぞり→自分で書く、の順で練習できます。",
              "Type a name, get a full page: model first, then tracing, then writing solo."),
      presets: [
        { thumb: "lines", name: G("入园准备版", "入園準備版", "Kindergarten-ready"),
          desc: G("大格子 · 描红多、空白少", "大きなマス・なぞり多め", "Big cells, more tracing"),
          values: { size: "24", copies: "4", blanks: "1", fadeOut: false, batchMode: false } },
        { thumb: "lines", name: G("整周计划（5页）", "1週間分（5ページ）", "Whole week (5 pages)"),
          desc: G("同一名字周一到周五各一页", "同じ名前を月〜金で1枚ずつ", "Same name, Mon-Fri pages"),
          weekPlan: true },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("黑白格线，家里打印机友好", "モノクロ罫線で家庭印刷向け", "Mono lines for home printers"),
          values: { gridTheme: "mono", fadeOut: true }, ink: true }
      ],
      next: [
        { href: "kindergarten.html", name: G("入园准备包整套打", "入園準備パック一式", "Print the readiness pack"),
          desc: G("清单、数字、自我介绍卡共6页", "持ち物・数字・自己紹介カード全6ページ", "Checklist, numbers, intro card — 6 pages") },
        { href: "habit-chart.html", name: G("配一张奖励打卡表", "ごほうび表とセットで", "Pair with a reward chart"),
          desc: G("写完名字，贴一颗星", "書けたら星を1つ", "Finish a page, earn a star") }
      ]
    },
    "tianzige.html": {
      line: G("把要练的字打进去，范字、描红、空格临写自动排好，格子大小按毫米调。",
              "練習したい漢字を入力すると、お手本・なぞり・空白マスが自動で並びます。",
              "Type the characters to practise; model, tracing and blank cells are laid out for you."),
      presets: [
        { thumb: "grid", name: G("一年级大格子", "小学1年生・大マス", "Grade-1 big cells"),
          desc: G("20mm 田字格，描红4遍", "20mm田字格・なぞり4回", "20mm cells, trace x4"),
          values: { gridType: "tian", size: "20", repeats: "4", blanks: "4", fadeOut: false } },
        { thumb: "grid", name: G("米字格进阶", "米字格でバランス練習", "Mizige for balance"),
          desc: G("对角辅助线看结构", "対角線で字のバランス確認", "Diagonals show structure"),
          values: { gridType: "mi", size: "18", repeats: "3", blanks: "6", fadeOut: true } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("黑白格线批量打", "モノクロでまとめて印刷", "Mono grid, print a stack"),
          values: { gridTheme: "mono" }, ink: true }
      ],
      next: [
        { href: "pinyin-tianzige.html", name: G("带拼音一起练", "ピンイン付きで練習", "Add pinyin practice"),
          desc: G("一年级生字带拼音预设", "1年生の漢字にピンイン付き", "Grade-1 characters with pinyin") },
        { href: "name-tracing.html", name: G("先练自己的名字", "まずは自分の名前から", "Start with their name"),
          desc: G("孩子最愿意写的是自己名字", "一番書きたいのは自分の名前", "Kids love writing their own name") }
      ]
    },
    "habit-chart.html": {
      line: G("把刷牙、早睡、读书写进去，贴在冰箱上，做到一天涂一颗星。",
              "歯みがき・早寝・読書を書いて冷蔵庫へ。できたら星を塗る、それだけです。",
              "List brush-teeth, bedtime, reading — stick it on the fridge, colour a star a day."),
      presets: [
        { thumb: "stars", name: G("一周星星版", "1週間・星バージョン", "One week, stars"),
          desc: G("刚开始先试一周", "まずは1週間から", "Start with a single week"),
          values: { period: "week", mark: "star" } },
        { thumb: "stars", name: G("一月打卡版", "1ヶ月チェック版", "Full month chart"),
          desc: G("长期习惯看整月进度", "長期の習慣は1ヶ月で", "See a whole month of progress"),
          values: { period: "month", mark: "check" } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("方框打勾，黑白也行", "四角にチェック、白黒OK", "Tick boxes, B&W friendly"),
          values: { period: "week", mark: "check" }, ink: true }
      ],
      next: [
        { href: "oshitaku.html", name: G("早上总拖拉？做流程板", "朝がバタバタなら支度ボード", "Chaotic mornings? Routine board"),
          desc: G("起床到出门，图片顺序卡", "起床から出発まで絵カードで", "Picture steps from wake-up to door") },
        { href: "calendar.html", name: G("配一张2027日历", "2027カレンダーとセット", "Pair with a 2027 calendar"),
          desc: G("连休和打卡一起规划", "連休と習慣を一緒に計画", "Plan holidays and habits together") }
      ]
    },
    "oshitaku.html": {
      line: G("起床、洗脸、换衣、刷牙——把早上要做的事变成图片顺序卡，孩子自己照着做。",
              "起きる・顔を洗う・着替える・歯を磨く。朝の支度を絵の順番カードにして、自分で進められます。",
              "Wake up, wash, dress, brush — morning steps as picture cards kids can follow alone."),
      presets: [
        { thumb: "steps", name: G("朝の支度ボード", "朝の支度ボード", "Morning board"),
          desc: G("起床到出门全流程", "起床から出発まで", "Wake-up to out the door"),
          values: { mode: "morning", mark: "circle" } },
        { thumb: "steps", name: G("夜の支度ボード", "夜の支度ボード", "Evening board"),
          desc: G("洗澡、刷牙、睡觉前", "お風呂・歯みがき・就寝前", "Bath, brush, bedtime"),
          values: { mode: "evening", mark: "star" } },
        { thumb: "stars", name: G("1週間チェック表", "1週間チェック表", "Weekly check sheet"),
          desc: G("做到了就贴贴纸", "できたらシールを貼る", "Sticker for every done step"),
          values: { mode: "week", mark: "circle" } }
      ],
      next: [
        { href: "habit-chart.html", name: G("再加一张奖励表", "ごほうび表も追加", "Add a reward chart"),
          desc: G("流程做完，星星集满换奖励", "できたら星、集まったらごほうび", "Stars add up to a reward") },
        { href: "kindergarten.html", name: G("入园准备包", "入園準備パック", "Kindergarten pack"),
          desc: G("清单、名字、数字一整套", "持ち物・名前・数字のセット", "Checklist, name, numbers in one set") }
      ]
    },
    "name-labels.html": {
      line: G("输入名字，整页姓名贴就排好了——水杯、文具盒、铅笔，剪下来贴上就行。",
              "名前を入れるだけで、お名前シールが1枚まるごと完成。水筒も文具箱もえんぴつも、切って貼るだけ。",
              "Type a name and get a full page of name labels — bottles, pencil cases, pencils: cut and stick."),
      presets: [
        { thumb: "labels", name: G("入园入学套装", "入園・入学セット", "Starting-school set"),
          desc: G("中号・樱花色・圆角", "中サイズ・さくら色・角丸", "Medium, sakura pink, rounded"),
          values: { mode: "single", labelSize: "medium", icon: "🌸", shape: "round", bgColor: "sakura" } },
        { thumb: "labels", name: G("铅笔蜡笔小号", "えんぴつ・クレヨン用", "Pencils & crayons"),
          desc: G("小号一页95枚", "小サイズ・1ページ95枚", "Small size, 95 per page"),
          values: { mode: "single", labelSize: "small", icon: "⭐", shape: "round", bgColor: "white" } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("白底方角，黑白也清楚", "白地・四角で白黒印刷向け", "White, square, B&W friendly"),
          values: { mode: "single", labelSize: "medium", icon: "", shape: "square", bgColor: "white" }, ink: true }
      ],
      next: [
        { href: "kindergarten.html", name: G("入园准备包整套打", "入園準備パック一式", "Print the readiness pack"),
          desc: G("清单、数字、自我介绍卡共6页", "持ち物・数字・自己紹介カード全6ページ", "Checklist, numbers, intro card — 6 pages") },
        { href: "name-tracing.html", name: G("练写自己的名字", "名前を書く練習も", "Practise writing the name"),
          desc: G("贴完标签，再描一页名字", "シールのあとは、なぞり書き", "Labels on, then trace the name") }
      ]
    },
    "timetable.html": {
      line: G("选好预设，点格子改成自己学校的科目，贴在玄关——明天上什么课、带什么，孩子自己看。",
              "プリセットを選んでマスを書き換え、玄関に貼るだけ。明日の授業と持ち物を子ども自身で確認できます。",
              "Pick a preset, click cells to match your school, pin it by the door — kids check classes and what to bring."),
      presets: [
        { thumb: "tt", name: G("日本小学6限", "日本の小学校・6限", "Japanese elementary, 6 periods"),
          desc: G("月〜金・带持ち物行", "月〜金・持ち物欄つき", "Mon-Fri with Bring row"),
          values: { preset: "jp", days: "5", periods: "6", showLunch: true, showCarry: true, colorMode: "color" } },
        { thumb: "tt", name: G("中国小学7节", "中国の小学校・7時間", "Chinese elementary, 7 periods"),
          desc: G("上午4节＋午休＋下午3节", "午前4時間＋昼休み＋午後3時間", "4 morning + lunch + 3 afternoon"),
          values: { preset: "cn", days: "5", periods: "7", showLunch: true, showCarry: true, colorMode: "color" } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("全白底，黑白打印也清楚", "白地で白黒印刷向け", "All white, B&W friendly"),
          values: { colorMode: "mono" }, ink: true }
      ],
      next: [
        { href: "name-labels.html", name: G("给用品贴姓名贴", "持ち物にお名前シール", "Label the school supplies"),
          desc: G("水杯、文具盒、铅笔整页打", "水筒・文具箱・えんぴつ分を一気に", "Bottles, cases and pencils in one sheet") },
        { href: "oshitaku.html", name: G("配一张晨间流程板", "朝の支度ボードも作る", "Add a morning routine board"),
          desc: G("课程表看课，流程板管出门前", "時間割は授業、支度ボードは朝の流れ", "Timetable for classes, board for mornings") }
      ]
    },
    "labels.html": {
      line: G("选好场景，列表改成自己家的盒子、文件夹或纸箱，剪下来贴上——找东西不用再翻箱倒柜。",
              "場面を選んで一覧をご自宅の箱・ファイル・段ボールに書き換え、切って貼るだけ。探し物がぐっと楽になります。",
              "Pick a scene, edit the list to match your boxes, folders or cartons, cut and stick — no more rummaging."),
      presets: [
        { thumb: "tags", name: G("搬家纸箱大标签", "引っ越し段ボール・大", "Moving boxes, large"),
          desc: G("房间・编号・易碎标记", "部屋・番号・われもの表示", "Room, number, fragile marks"),
          values: { preset: "moving", labelSize: "large", colorMode: "color" } },
        { thumb: "tags", name: G("厨房调料小标签", "キッチン調味料・小", "Kitchen spices, small"),
          desc: G("调料瓶一页36枚", "調味料びん用・1ページ36枚", "Spice jars, 36 per page"),
          values: { preset: "kitchen", labelSize: "small", colorMode: "color" } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("全白底，黑白打印也清楚", "白地で白黒印刷向け", "All white, B&W friendly"),
          values: { colorMode: "mono" }, ink: true }
      ],
      next: [
        { href: "name-labels.html", name: G("给孩子用品贴姓名贴", "持ち物にお名前シール", "Name labels for kids' supplies"),
          desc: G("水杯、文具盒、铅笔整页打", "水筒・文具箱・えんぴつ分を一気に", "Bottles, cases and pencils in one sheet") },
        { href: "timetable.html", name: G("新学期贴课程表", "新学期に時間割を貼る", "Pin up the school timetable"),
          desc: G("点格子改科目，带携带物品行", "マスを書き換え、持ち物欄つき", "Editable cells with a Bring row") }
      ]
    },
    "checklist.html": {
      line: G("选好场景，删掉不需要的、补上自己家的，打印出来一项项勾——不再漏带东西。",
              "場面を選んで不要な項目を消し、自宅用に足して印刷。チェックしながら進めれば忘れ物なし。",
              "Pick a scene, delete what you do not need, add your own, print and tick items off."),
      presets: [
        { thumb: "check", name: G("旅行打包一人一份", "旅行持ち物・人数分", "Packing, one per person"),
          desc: G("每人完整清单带姓名线", "名前欄つきを人数分", "Full list with name line each"),
          values: { preset: "travel", copies: "2", columns: "2" } },
        { thumb: "check", name: G("每日携带大字版", "毎日の持ち物・大きな文字", "Daily carry, large print"),
          desc: G("贴玄关，孩子自己勾", "玄関に貼って子どもがチェック", "By the door, kids tick themselves"),
          values: { preset: "daily", columns: "1", rowSize: "large" } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("全黑白，黑白打印也清楚", "白黒で印刷向け", "All B&W, printer friendly"),
          values: { colorMode: "mono" }, ink: true }
      ],
      next: [
        { href: "labels.html", name: G("打包好的箱子贴标签", "荷造り箱にラベル", "Label the packed boxes"),
          desc: G("收纳/搬家标签虚线裁切", "収納・引っ越しラベル", "Storage & moving labels, cut lines") },
        { href: "timetable.html", name: G("配一张课程表", "時間割表も作る", "Add a school timetable"),
          desc: G("携带物品行和清单接上", "持ち物欄とチェックがつながる", "Bring row meets the checklist") }
      ]
    },
    "english-lines.html": {
      line: G("输入单词或句子，生成四线三格描红纸，字母该占哪一格一眼看清。",
              "単語や文を入力すると4線のなぞり書きプリントに。文字の高さが一目でわかります。",
              "Type words or sentences; four-line guides show exactly where each letter sits."),
      presets: [
        { thumb: "lines", name: G("字母入门版", "アルファベット入門", "Alphabet starter"),
          desc: G("Aa Bb Cc 大行高", "Aa Bb Cc・大きな行", "Aa Bb Cc, tall rows"),
          values: { text: "Aa Bb Cc Dd Ee Ff Gg", height: "18", copies: "3", blanks: "1", redBase: true } },
        { thumb: "lines", name: G("单词描红版", "単語なぞり版", "Word tracing"),
          desc: G("常用词整行重复", "よく使う単語を繰り返し", "Common words, repeated rows"),
          values: { text: "apple banana cat dog sun moon", height: "15", copies: "2", blanks: "2", fadeOut: true } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("黑白四线，批量打印", "モノクロ4線でまとめ印刷", "Mono lines, print a stack"),
          values: { gridTheme: "mono", redBase: false }, ink: true }
      ],
      next: [
        { href: "name-tracing.html", name: G("写自己的英文名", "英語の名前を書く", "Write their English name"),
          desc: G("名字描红整页练习", "名前のなぞり書き1ページ", "A full page of their name") },
        { href: "weekly.html", name: G("本周主题包", "今週のテーマパック", "Weekly theme pack"),
          desc: G("英中日三语一周五张", "英・中・日で1週間分", "EN/ZH/JA, five sheets a week") }
      ]
    },
    "japanese.html": {
      line: G("ひらがな・カタカナ五十音，或输入想练的字，お手本→なぞり→空白一步步来。",
              "五十音表から選ぶか、練習したい文字を自由入力。お手本→なぞり→空白の順で進めます。",
              "Pick from the kana chart or type your own — model, tracing, then blank cells."),
      presets: [
        { thumb: "grid", name: G("ひらがな五十音", "ひらがな五十音", "Hiragana chart"),
          desc: G("清音全表大格子", "清音すべて・大マス", "Full basic chart, big cells"),
          values: { preset: "hira-basic", size: "24", traces: "2", blanks: "3", vertical: false } },
        { thumb: "grid", name: G("カタカナ五十音", "カタカナ五十音", "Katakana chart"),
          desc: G("外来语入门必备", "外来語の前にまずこれ", "Before loanwords, start here"),
          values: { preset: "kata-basic", size: "24", traces: "2", blanks: "3", vertical: false } },
        { thumb: "mono", name: G("竖版省墨版", "縦書き・省インク", "Vertical B&W"),
          desc: G("竖排+黑白，接近学校作业", "縦書き白黒で学校プリント風", "Vertical, mono, school-style"),
          values: { preset: "hira-basic", vertical: true }, ink: true }
      ],
      next: [
        { href: "name-tracing.html", name: G("写自己的名字（日语）", "名前をひらがなで", "Their name in kana"),
          desc: G("ふりがな付きも可能", "ふりがな付きも可能", "Furigana option included") },
        { href: "oshitaku.html", name: G("お支度ボード", "お支度ボード", "Morning routine board"),
          desc: G("入园入学的生活准备", "入園・入学の生活準備に", "Daily-life prep for school") }
      ]
    }
  };

  function guideThumb(kind) {
    var inner = "";
    if (kind === "cal") inner = '<i class="gt-cal"></i>';
    else if (kind === "grid") inner = '<i class="gt-grid"></i>';
    else if (kind === "lines") inner = '<i class="gt-lines"></i>';
    else if (kind === "stars") inner = '<i class="gt-stars">★ ★ ★</i>';
    else if (kind === "steps") inner = '<i class="gt-steps"></i>';
    else if (kind === "labels") inner = '<i class="gt-labels"></i>';
    else if (kind === "tt") inner = '<i class="gt-tt"></i>';
    else if (kind === "tags") inner = '<i class="gt-tags"></i>';
    else if (kind === "check") inner = '<i class="gt-check"></i>';
    else inner = '<i class="gt-mono"></i>';
    return '<span class="preset-thumb" aria-hidden="true">' + inner + "</span>";
  }

  function applyPreset(p) {
    var values = {};
    Object.keys(p.values || {}).forEach(function (k) { values[k] = p.values[k]; });
    if (p.weekPlan) {
      var nameEl = document.getElementById("nameInput");
      var nm = (nameEl && nameEl.value.trim()) || "Emma";
      values.batchMode = true;
      values.classNames = [nm, nm, nm, nm, nm].join("\n");
    }
    /* Selects first (preset selects overwrite their list textarea on input),
       then the rest, so explicit preset text always wins. */
    var selects = [], rest = [];
    Object.keys(values).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      (el.tagName === "SELECT" ? selects : rest).push([el, values[id]]);
    });
    function setOne(pair) {
      var el = pair[0], v = pair[1];
      if (el.type === "checkbox") el.checked = !!v;
      else el.value = v;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    selects.forEach(setOne);
    rest.forEach(setOne);
    if (typeof p.ink === "boolean") {
      document.documentElement.classList.toggle("pt-ink", p.ink);
      var inkBox = document.querySelector(".pt-ink-toggle input[type=checkbox]");
      if (inkBox && inkBox.checked !== p.ink) {
        inkBox.checked = p.ink;
        inkBox.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    var preview = document.querySelector(".tool-preview,.cal-preview");
    if (preview && window.innerWidth < 1024) {
      preview.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initPageGuide() {
    var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var cfg = PAGE_GUIDE[file];
    var main = document.querySelector("main.tool");
    if (!cfg || !main) return;
    var strip = document.createElement("section");
    strip.className = "guide-strip no-print";
    var next = document.createElement("section");
    next.className = "next-step no-print";
    var bar = document.createElement("div");
    bar.className = "mobile-print-bar no-print";
    function render() {
      var lang = currentLang();
      var ui = GUIDE_UI[lang] || GUIDE_UI.en;
      var tags = (GUIDE_TAGS[lang] || GUIDE_TAGS.en).map(function (t) {
        return '<span class="guide-tag">' + PT.esc(t) + "</span>";
      }).join("");
      strip.innerHTML =
        '<p class="guide-line">' + PT.esc(cfg.line[lang] || cfg.line.en) + "</p>" +
        '<div class="guide-tags">' + tags + "</div>" +
        '<p class="guide-presets-label">' + PT.esc(ui.presets) + "</p>" +
        '<div class="preset-row">' + cfg.presets.map(function (p, i) {
          return '<button type="button" class="preset-card" data-preset="' + i + '">' +
            guideThumb(p.thumb) +
            '<span class="preset-name">' + PT.esc(p.name[lang] || p.name.en) + "</span>" +
            '<span class="preset-desc">' + PT.esc(p.desc[lang] || p.desc.en) + "</span>" +
            '<span class="preset-apply">' + PT.esc(ui.apply) + " →</span></button>";
        }).join("") + "</div>";
      Array.prototype.forEach.call(strip.querySelectorAll(".preset-card"), function (btn) {
        btn.addEventListener("click", function () {
          applyPreset(cfg.presets[Number(btn.getAttribute("data-preset"))]);
        });
      });
      next.innerHTML = "<h2>" + PT.esc(ui.next) + '</h2><div class="next-row">' +
        cfg.next.map(function (n) {
          return '<a class="next-card" href="' + n.href + '"><span class="next-name">' +
            PT.esc(n.name[lang] || n.name.en) + ' →</span><span class="next-desc">' +
            PT.esc(n.desc[lang] || n.desc.en) + "</span></a>";
        }).join("") + "</div>";
      bar.innerHTML = '<button type="button" class="btn mobile-print-btn">' + PT.esc(ui.print) + "</button>";
      bar.querySelector("button").addEventListener("click", function () {
        var pb = document.getElementById("printBtn");
        if (pb) pb.click();
      });
    }
    var ledeBox = main.querySelector(".lede-box") || main.querySelector(".lede");
    /* Human sentence first: guide sits directly under the title, before
       the long SEO lede (which stays clamped below it). */
    if (ledeBox && ledeBox.parentNode === main) main.insertBefore(strip, ledeBox);
    else main.insertBefore(strip, main.firstChild);
    var preview = main.querySelector(".tool-preview,.cal-preview");
    if (preview && preview.parentNode === main) main.insertBefore(next, preview.nextSibling);
    else main.appendChild(next);
    /* Canvas note: tell the user only the white paper prints. */
    var wrap = main.querySelector(".sheet-wrap");
    if (wrap && wrap.parentNode) {
      var note = document.createElement("p");
      note.className = "canvas-note no-print";
      var setNote = function () {
        note.textContent = (GUIDE_UI[currentLang()] || GUIDE_UI.en).canvas;
      };
      setNote();
      document.addEventListener("pt-lang-change", setNote);
      wrap.parentNode.insertBefore(note, wrap);
    }
    document.body.appendChild(bar);
    render();
    document.addEventListener("pt-lang-change", render);
    /* Guide/next/canvas-note insertion pushes the preview down after the
       initial fitSheets pass; refit so the calendar first month still
       fits the viewport (and after language switches change heights). */
    if (window.requestAnimationFrame) requestAnimationFrame(fitSheets);
    document.addEventListener("pt-lang-change", function () {
      if (window.requestAnimationFrame) requestAnimationFrame(fitSheets);
    });
  }

  PT.onReady(function () {
    initNav();
    initSelectTitles();
    initLedeToggles();
    initFontPicker();
    initFitSheets();
    var btns = document.querySelectorAll(".lang-toggle button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () { applyLang(this.getAttribute("data-lang")); });
    }
    var langLinks = document.querySelectorAll(".lang-toggle a[href]");
    if (langLinks.length && window.location.search) {
      for (var l = 0; l < langLinks.length; l++) {
        var base = langLinks[l].getAttribute("href").split("?")[0].split("#")[0];
        langLinks[l].setAttribute("href", base + window.location.search + window.location.hash);
      }
    }
    applyLang(currentLang());
    initToolDefaults();
    initPageGuide();
  });
})();
