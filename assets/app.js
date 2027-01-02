/* Little Paper Print — shared UI: i18n dictionary, language toggle, print helper.
   All generation happens in the browser; user input is never uploaded. */
(function () {
  "use strict";

  var DICT = {
    zh: {
      siteName: "Little Paper Print",
      navCalendar: "日历", navTianzige: "田字格", navPinyin: "拼音田字格", navPinyinLines: "拼音四线三格", navEnglish: "四线三格",
      navJapanese: "日语练习", navNameTracing: "姓名描红", navGenkouyoushi: "原稿纸", navMath: "数学练习", navHabit: "习惯打卡", navOshitaku: "早晚流程卡", navNameLabels: "姓名贴", navTimetable: "课程表", navLabels: "收纳标签", navChecklist: "清单生成器", navMealPlan: "一周餐单", navPacking: "旅行打包清单", navSchoolSupplies: "开学物品清单", navMoving: "搬家清单", navEmergency: "紧急联络卡", navColoring: "涂色画", navFlashcards: "闪卡",
      navKindergarten: "入园准备包", navWeekly: "每周练习包", navPassport: "多语言护照",
      grpWrite: "写字练习", grpCalendar: "日历假日", grpLife: "生活习惯", grpPacks: "主题包",
      navCalChina: "2027放假调休", navCalJapan: "2027日本祝日", navCalTaiwan: "2027台湾行事曆", navCalUS: "2027美国假日", navJan2027: "2027年1月日历", navFeb2027: "2027年2月日历",
      seasonKicker: "季节主推 · 2027", seasonTitle: "一月先打这几张",
      seasonDesc: "2027年1月、2月月历先贴上墙，新年目标打卡表立起来，再看中日台美四地假日安排——点开就能打印。",
      secWrite: "练字，从自己的名字开始", secLife: "数学与每天的小习惯", secPacks: "入园与主题包", secMore: "更多小工具",
      navAbout: "关于", navContact: "联系", navPrivacy: "隐私政策", relatedTitle: "相关工具", navRequest: "留言许愿", reqHomeTitle: "没找到想要的打印模板？", reqHomeDesc: "留言告诉我们想要什么，做好后（可选）邮件通知你。", reqHomeBtn: "去留言 →", reqH1: "想要什么打印模板？留言告诉我们", reqLede: "奖状、注音格、家庭周计划、某种练习纸……把想要的打印工具或模板写下来，我们按需求排期制作。做好后想被通知的话，可以留邮箱（非强制，不留也能留言）。", reqMsgLabel: "想要什么？（必填）", reqMsgPh: "例如：想要一张可以填姓名和奖项的奖状模板，A4 横版，中文界面……", reqEmailLabel: "邮箱（可选）", reqEmailNote: "仅在做好后发一封通知邮件，不用于其他用途，非强制。", reqNameLabel: "称呼（可选）", reqSubmit: "提交留言", reqSending: "提交中…", reqOk: "收到啦，谢谢！我们会按需求排期制作。", reqOkEmail: "收到啦，谢谢！做好后会邮件通知你。", reqErrEmpty: "请先写下想要什么模板。", reqErrEmail: "邮箱格式好像不对，请检查或留空。", reqErrRate: "今天留言次数已达上限，请明天再来。", reqErrFail: "提交失败，请稍后再试；也可以到联系页通过 GitHub 反馈。", reqPrivacyNote: "留言只用于排期制作，不会公开显示；邮箱仅用于做好后的一次通知。详见隐私政策。",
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
      navCalendar: "カレンダー", navTianzige: "田字格（漢字）", navPinyin: "ピンイン田字格", navPinyinLines: "ピンイン4線", navEnglish: "英語4線",
      navJapanese: "ひらがな練習", navNameTracing: "名前なぞり書き", navGenkouyoushi: "原稿用紙", navMath: "算数プリント", navHabit: "習慣チェック表", navOshitaku: "お支度ボード", navNameLabels: "お名前シール", navTimetable: "時間割", navLabels: "収納ラベル", navChecklist: "チェックリスト", navMealPlan: "週間献立表", navPacking: "旅行持ち物リスト", navSchoolSupplies: "入学・入園準備リスト", navMoving: "引っ越しリスト", navEmergency: "緊急連絡カード", navColoring: "塗り絵", navFlashcards: "フラッシュカード",
      navKindergarten: "入園準備パック", navWeekly: "週間プリント", navPassport: "ことばのパスポート",
      grpWrite: "書く練習", grpCalendar: "カレンダー・祝日", grpLife: "生活・習慣", grpPacks: "テーマパック",
      navCalChina: "2027中国祝日・調休", navCalJapan: "2027祝日カレンダー", navCalTaiwan: "2027台湾祝日", navCalUS: "2027米国祝日", navJan2027: "2027年1月カレンダー", navFeb2027: "2027年2月カレンダー",
      seasonKicker: "季節のおすすめ · 2027", seasonTitle: "1月にまず印刷したいもの",
      seasonDesc: "2027年1月・2月のカレンダー、新年の目標チェック表、そして日本・中国・台湾・アメリカの祝日をまとめて印刷できます。",
      secWrite: "書く練習は、自分の名前から", secLife: "算数と毎日の小さな習慣", secPacks: "入園準備とテーマパック", secMore: "その他のツール",
      navAbout: "このサイトについて", navContact: "お問い合わせ", navPrivacy: "プライバシー", relatedTitle: "関連ツール", navRequest: "リクエスト", reqHomeTitle: "欲しいプリントが見つからない？", reqHomeDesc: "作ってほしいものを教えてください。完成したら（任意で）メールでお知らせします。", reqHomeBtn: "リクエストする →", reqH1: "作ってほしいプリントを教えてください", reqLede: "表彰状、週間計画表、こんな練習プリントが欲しい……リクエストを書いてください。需要の多いものから作ります。完成の連絡が欲しい場合はメールアドレスをどうぞ（任意・未入力でも送信できます）。", reqMsgLabel: "何が欲しいですか？（必須）", reqMsgPh: "例：名前と賞名を入れられる表彰状テンプレート、A4横向き、日本語で……", reqEmailLabel: "メールアドレス（任意）", reqEmailNote: "完成時に1通だけお知らせします。他の用途には使いません。", reqNameLabel: "お名前（任意）", reqSubmit: "リクエストを送る", reqSending: "送信中…", reqOk: "ありがとうございます！需要を見ながら順番に作ります。", reqOkEmail: "ありがとうございます！完成したらメールでお知らせします。", reqErrEmpty: "作ってほしいものを書いてください。", reqErrEmail: "メールアドレスの形式を確認してください（空欄でもOK）。", reqErrRate: "本日の送信上限に達しました。明日またどうぞ。", reqErrFail: "送信に失敗しました。時間をおいて再度お試しください。", reqPrivacyNote: "リクエストは制作の参考のみに使い、公開されません。メールは完成通知1回のみ。詳しくはプライバシーポリシーへ。",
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
      navCalendar: "Calendar", navTianzige: "Hanzi Grid", navPinyin: "Pinyin Grid", navPinyinLines: "Pinyin Lines", navEnglish: "English Lines",
      navJapanese: "Japanese Kana", navNameTracing: "Name Tracing", navGenkouyoushi: "Manuscript Paper", navMath: "Math Worksheets", navHabit: "Habit Chart", navOshitaku: "Routine Board", navNameLabels: "Name Labels", navTimetable: "Timetable", navLabels: "Labels", navChecklist: "Checklists", navMealPlan: "Meal Planner", navPacking: "Packing List", navSchoolSupplies: "School Supplies Checklist", navMoving: "Moving Checklist", navEmergency: "Emergency Card", navColoring: "Coloring", navFlashcards: "Flashcards",
      navKindergarten: "Kindergarten Pack", navWeekly: "Weekly Print Club", navPassport: "Language Passport",
      grpWrite: "Writing", grpCalendar: "Calendars", grpLife: "Daily Life", grpPacks: "Print Packs",
      navCalChina: "China Holidays 2027", navCalJapan: "Japan Holidays 2027", navCalTaiwan: "Taiwan Holidays 2027", navCalUS: "US Holidays 2027", navJan2027: "January 2027 Calendar", navFeb2027: "February 2027 Calendar",
      seasonKicker: "In season · 2027", seasonTitle: "Print these first in January",
      seasonDesc: "January and February 2027 calendars, a New Year goals habit chart, and 2027 holidays for Japan, China, Taiwan and the US — ready to print.",
      secWrite: "Writing practice, starting with their name", secLife: "Math & everyday habits", secPacks: "Starting school & print packs", secMore: "More little tools",
      navAbout: "About", navContact: "Contact", navPrivacy: "Privacy", relatedTitle: "Related tools", navRequest: "Request a printable", reqHomeTitle: "Can’t find the printable you need?", reqHomeDesc: "Tell us what to make next — leave an email (optional) and we’ll notify you when it’s ready.", reqHomeBtn: "Leave a request →", reqH1: "What printable should we make next?", reqLede: "Award certificates, a weekly family planner, a practice sheet you can’t find anywhere — tell us what you need and we’ll build the most-requested ones first. Want a heads-up when it’s ready? Leave an email (optional — you can submit without one).", reqMsgLabel: "What do you need? (required)", reqMsgPh: "e.g. An award certificate template with name and award fields, A4 landscape, in English…", reqEmailLabel: "Email (optional)", reqEmailNote: "Only used for one “it’s ready” email. Nothing else, ever.", reqNameLabel: "Your name (optional)", reqSubmit: "Send request", reqSending: "Sending…", reqOk: "Got it, thank you! We’ll build the most-requested printables first.", reqOkEmail: "Got it, thank you! We’ll email you when it’s ready.", reqErrEmpty: "Please describe the printable you need first.", reqErrEmail: "That email looks off — please check it or leave it blank.", reqErrRate: "Daily request limit reached. Please try again tomorrow.", reqErrFail: "Sending failed. Please try again later, or reach us via the contact page.", reqPrivacyNote: "Requests are only used to plan what to build and are never shown publicly; email is only for the one ready-notification. See the privacy policy.",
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

  function normFile(p) {
    var f = (String(p || "").split("/").pop() || "index.html").toLowerCase();
    if (f && f.indexOf(".") === -1) f += ".html";
    return f || "index.html";
  }

  function trackEvent(name, params) {
    if (typeof window.gtag === "function") {
      try { window.gtag("event", name, params || {}); } catch (e) {}
    }
  }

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
  var TEXT_I18N = window.PT_TEXT_I18N || {};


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
    var titled = document.querySelectorAll("[title]");
    for (var ti = 0; ti < titled.length; ti++) {
      if (titled[ti].tagName === "SELECT" || (titled[ti].closest && titled[ti].closest("header,footer"))) continue;
      if (titled[ti].__ptOrigTitle === undefined) titled[ti].__ptOrigTitle = titled[ti].getAttribute("title");
      var et = TEXT_I18N[titled[ti].__ptOrigTitle];
      if (et && et[lang]) titled[ti].setAttribute("title", et[lang]);
    }
    var arias = document.querySelectorAll("[aria-label]");
    for (var ai = 0; ai < arias.length; ai++) {
      if (arias[ai].closest && arias[ai].closest("header,footer")) continue;
      if (arias[ai].__ptOrigAria === undefined) arias[ai].__ptOrigAria = arias[ai].getAttribute("aria-label");
      var ea = TEXT_I18N[arias[ai].__ptOrigAria];
      if (ea && ea[lang]) arias[ai].setAttribute("aria-label", ea[lang]);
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
    var here = normFile(window.location.pathname);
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
    track: trackEvent,
    printSheet: function (paper, orientation) {
      var p = setPage(paper, orientation);
      trackEvent("print_sheet", {
        tool: normFile(window.location.pathname).replace(/\.html$/, ""),
        paper: p.paper,
        orientation: p.orientation,
        lang: currentLang(),
        ink_saver: document.documentElement.classList.contains("pt-ink")
      });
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

    var rawPath = window.location.pathname || "/";
    var normPath = rawPath === "/" ? "/" : rawPath.replace(/\.html$/i, "");
    var storageKey = "pt-state:" + normPath;
    var legacyKeys = rawPath !== normPath ? [rawPath] : [normPath + ".html"];
    function loadSaved() {
      var keys = [storageKey].concat(legacyKeys.map(function (p) { return "pt-state:" + p; }));
      for (var i = 0; i < keys.length; i++) {
        try {
          var s = JSON.parse(localStorage.getItem(keys[i]) || "null");
          if (s && typeof s === "object" && s.values && typeof s.values === "object") return s;
        } catch (e) {}
      }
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
      trackEvent("ink_saver_toggle", {
        tool: normFile(window.location.pathname).replace(/\.html$/, ""),
        enabled: !!inkInput.checked,
        lang: currentLang()
      });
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
          if (ok) {
            trackEvent("share_link_copy", {
              tool: normFile(window.location.pathname).replace(/\.html$/, ""),
              lang: currentLang()
            });
          }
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
        { thumb: "steps", name: G("晨间流程板", "朝の支度ボード", "Morning board"),
          desc: G("起床到出门全流程", "起床から出発まで", "Wake-up to out the door"),
          values: { mode: "morning", mark: "circle" } },
        { thumb: "steps", name: G("晚间流程板", "夜の支度ボード", "Evening board"),
          desc: G("洗澡、刷牙、睡觉前", "お風呂・歯みがき・就寝前", "Bath, brush, bedtime"),
          values: { mode: "evening", mark: "star" } },
        { thumb: "stars", name: G("一周打卡表", "1週間チェック表", "Weekly check sheet"),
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
    "emergency-card.html": {
      line: G("过敏、监护人电话、幼儿园电话印在一张卡上：冰箱大卡贴家里，书包卡放书包，个人信息不保存。",
              "アレルギー・保護者の電話・園の電話を1枚に。冷蔵庫用とバッグ用、個人情報は保存されません。",
              "Allergies, guardian phones and the school number on one card — fridge or backpack, nothing saved."),
      presets: [
        { thumb: "emergency", name: G("冰箱大卡・日文卡面", "冷蔵庫用・日本語カード", "Fridge card, Japanese face"),
          desc: G("中文界面填，日文卡给幼儿园", "画面はそのまま、カードは日本語", "Fill in your language, print Japanese"),
          values: { layout: "fridge", cardLang: "ja", colorMode: "color" } },
        { thumb: "emergency", name: G("书包卡一页8张", "バッグ用・1ページ8枚", "Backpack cards, 8 per page"),
          desc: G("85×55mm 虚线裁切", "85×55mm・点線で切る", "85×55mm, dashed cut lines"),
          values: { layout: "bag", cardLang: "auto", colorMode: "color" } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("黑白标题条，黑白打印也清楚", "白黒でも見やすい", "Clear in black & white"),
          values: { layout: "fridge", colorMode: "mono" }, ink: true }
      ],
      next: [
        { href: "name-labels.html", name: G("给用品贴姓名贴", "持ち物にお名前シール", "Name labels for supplies"),
          desc: G("水杯、文具盒、铅笔整页打", "水筒・文具箱・えんぴつ分を一気に", "Bottles, cases and pencils in one sheet") },
        { href: "checklist.html", name: G("开学物品清单", "入学準備チェックリスト", "School supplies checklist"),
          desc: G("入园入学要带什么，一项项勾", "持ち物をチェックしながら準備", "Tick off everything to bring") }
      ]
    },
    "pinyin-lines.html": {
      line: G("声母、韵母、整体认读、四声调，一年级拼音就写在四线三格里，数字调自动标调。",
              "声母・韻母・全体認読・四声を4線マスで練習。数字の声調は自動変換されます。",
              "Initials, finals, whole syllables and the four tones on four-line paper — type ma1, get mā."),
      presets: [
        { thumb: "lines", name: G("声母表入门", "声母表入門", "Initials chart"),
          desc: G("23个声母大行高", "23の声母・大きな行", "23 initials, tall rows"),
          values: { preset: "initials", height: "18", copies: "1", blanks: "1", redBase: true } },
        { thumb: "lines", name: G("四声调描红", "四声なぞり", "Four tones"),
          desc: G("ā á ǎ à 标调位置", "声調符号の位置を練習", "Where tone marks sit"),
          values: { preset: "tones", height: "15", copies: "2", blanks: "1", fadeOut: true } },
        { thumb: "mono", name: G("极简省墨版", "省インク版", "Ink-saver B&W"),
          desc: G("黑白四线，批量打印", "モノクロ4線でまとめ印刷", "Mono lines, print a stack"),
          values: { gridTheme: "mono", redBase: false }, ink: true }
      ],
      next: [
        { href: "pinyin-tianzige.html", name: G("带汉字一起练", "漢字とセットで", "Add hanzi practice"),
          desc: G("拼音田字格生字描红", "ピンイン付き田字格", "Characters with pinyin on top") },
        { href: "english-lines.html", name: G("英文也用四线三格", "英語も4線で", "English four-line paper"),
          desc: G("字母单词描红纸", "アルファベットなぞり", "Letter and word tracing") }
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
    else if (kind === "emergency") inner = '<i class="gt-emergency"></i>';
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
    trackEvent("preset_apply", {
      tool: normFile(window.location.pathname).replace(/\.html$/, ""),
      lang: currentLang()
    });
    var preview = document.querySelector(".tool-preview,.cal-preview");
    if (preview && window.innerWidth < 1024) {
      preview.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initPageGuide() {
    var file = normFile(location.pathname);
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


  /* ---------- opt-in Cloudflare Workers AI helper (free tier, ZDR) ----------
     Collapsed by default inside .panel so first-screen editing stays clean.
     Only sends the prompt text typed in this box when the user clicks Generate. */
  var AI_API_URL = "https://littlepaperprint.com/api/ai-suggest";
  var AI_UI = {
    zh: {
      summary: "✨ AI 帮我想内容",
      btn: "生成并填入",
      busy: "正在生成...",
      ok: "已填入，可继续修改或直接打印。",
      okCached: "已填入（命中缓存），可继续修改或直接打印。",
      empty: "请输入想生成的主题（至少 2 个字）。",
      rateLimit: "今日免费次数已用完，请明天再试或手动编辑。",
      err: "AI 服务暂时不可用，请手动编辑内容。",
      fileErr: "本地文件模式无法调用 AI，请在 littlepaperprint.com 使用。",
      privacy: "仅点击生成时发送此框主题至 Cloudflare Workers AI（零数据留存），请勿输入姓名等隐私。"
    },
    ja: {
      summary: "✨ AIで内容を自動作成",
      btn: "作成して反映",
      busy: "作成中...",
      ok: "反映しました。このまま編集・印刷できます。",
      okCached: "反映しました（キャッシュ利用）。編集・印刷できます。",
      empty: "テーマを入力してください（2文字以上）。",
      rateLimit: "本日の無料回数上限に達しました。明日お試しいただくか手入力で編集してください。",
      err: "AIサービスが一時的に利用できません。手入力で編集してください。",
      fileErr: "ローカルファイルではAIを利用できません。littlepaperprint.com でお試しください。",
      privacy: "作成を押した時のみ入力テーマをCloudflare Workers AIへ送信（データ保存なし）。名前等の個人情報は入力しないでください。"
    },
    en: {
      summary: "✨ Generate with AI",
      btn: "Generate & fill",
      busy: "Generating...",
      ok: "Filled — edit freely or print right away.",
      okCached: "Filled (cached) — edit freely or print right away.",
      empty: "Enter a topic first (at least 2 characters).",
      rateLimit: "Daily free limit reached. Try again tomorrow or edit manually.",
      err: "AI helper is temporarily unavailable. Please edit manually.",
      fileErr: "AI helper requires opening littlepaperprint.com online.",
      privacy: "Only this prompt is sent to Cloudflare Workers AI when you click Generate (Zero Data Retention). Don't enter names or personal info."
    }
  };
  var AI_TOOLS = {
    "checklist.html": {
      tool: "checklist", target: "itemList", titleTarget: "listTitle",
      ph: G("例：带5岁孩子去北海道滑雪3天", "例：5歳児と沖縄2泊3日旅行", "e.g. 3-day camping trip with kids")
    },
    "labels.html": {
      tool: "labels", target: "labelList",
      ph: G("例：婴儿房衣柜收纳", "例：キッチンの調味料収納", "e.g. Home office cables & drawers")
    },
    "flashcards.html": {
      tool: "flashcards", target: "customText", presetId: "preset", presetVal: "custom",
      ph: G("例：4岁恐龙英文单词", "例：JLPT N5 レストランの単語", "e.g. Animals for 4-year-olds")
    },
    "english-lines.html": {
      tool: "english-lines", target: "text",
      ph: G("例：小学三年级水果单词", "例：小学生向け天気の英単語", "e.g. Grade 2 sight words about nature")
    },
    "tianzige.html": {
      tool: "tianzige", target: "text",
      ph: G("例：小学二年级春天古诗生字", "例：小学2年生の自然の漢字", "e.g. 12 Chinese characters for seasons")
    },
    "habit-chart.html": {
      tool: "habit-chart", target: "habits",
      ph: G("例：5岁男孩睡前好习惯", "例：6歳・入学前の生活習慣", "e.g. Evening habits for a 5-year-old")
    },
    "oshitaku.html": {
      tool: "oshitaku", target: "steps",
      ph: G("例：4岁幼儿园早起出门流程", "例：年長さんの朝の支度", "e.g. School morning routine for age 6")
    }
  };

  function initAiHelper() {
    var file = normFile(window.location.pathname);
    var cfg = AI_TOOLS[file];
    var panel = document.querySelector(".panel");
    if (!cfg || !panel || !document.getElementById(cfg.target)) return;

    var box = document.createElement("details");
    box.className = "ai-box no-print";
    var summary = document.createElement("summary");
    var body = document.createElement("div");
    body.className = "ai-body";
    var row = document.createElement("div");
    row.className = "ai-row";
    var input = document.createElement("input");
    input.type = "text";
    input.maxLength = 180;
    input.setAttribute("data-no-state", "");
    input.className = "ai-input";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn secondary ai-btn";
    var status = document.createElement("p");
    status.className = "ai-status";
    status.setAttribute("role", "status");
    var note = document.createElement("p");
    note.className = "ai-privacy";

    row.appendChild(input);
    row.appendChild(btn);
    body.appendChild(row);
    body.appendChild(status);
    body.appendChild(note);
    box.appendChild(summary);
    box.appendChild(body);

    function syncText() {
      var lang = currentLang();
      var ui = AI_UI[lang] || AI_UI.en;
      summary.textContent = ui.summary;
      input.placeholder = cfg.ph[lang] || cfg.ph.en;
      input.setAttribute("aria-label", ui.summary);
      if (!btn.disabled) btn.textContent = ui.btn;
      note.textContent = ui.privacy;
    }
    syncText();
    document.addEventListener("pt-lang-change", syncText);

    function setMsg(text, kind) {
      status.textContent = text;
      status.className = "ai-status" + (kind ? " " + kind : "");
      status.style.display = text ? "block" : "none";
    }

    function runAi() {
      var lang = currentLang();
      var ui = AI_UI[lang] || AI_UI.en;
      var prompt = input.value.trim();
      if (prompt.length < 2) { setMsg(ui.empty, "is-err"); return; }
      if (window.location.protocol === "file:") { setMsg(ui.fileErr, "is-err"); return; }

      btn.disabled = true;
      btn.textContent = ui.busy;
      setMsg(ui.busy, "");

      fetch(AI_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: cfg.tool, lang: lang, prompt: prompt })
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          return { status: res.status, data: data };
        });
      }).then(function (r) {
        if (r.status === 429) { setMsg(ui.rateLimit, "is-err"); return; }
        if (r.status !== 200 || !r.data || !r.data.ok || !r.data.result) {
          setMsg(ui.err, "is-err");
          return;
        }
        if (cfg.presetId) {
          var sel = document.getElementById(cfg.presetId);
          if (sel && sel.value !== cfg.presetVal) {
            sel.value = cfg.presetVal;
            sel.dispatchEvent(new Event("input", { bubbles: true }));
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }
        var target = document.getElementById(cfg.target);
        if (target) {
          target.value = r.data.result;
          target.dispatchEvent(new Event("input", { bubbles: true }));
          target.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (cfg.titleTarget) {
          var titleEl = document.getElementById(cfg.titleTarget);
          if (titleEl) {
            var maxLen = parseInt(titleEl.getAttribute("maxlength"), 10) || 30;
            titleEl.value = prompt.slice(0, maxLen);
            titleEl.dispatchEvent(new Event("input", { bubbles: true }));
            titleEl.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }
        setMsg(r.data.cached ? ui.okCached : ui.ok, "is-ok");
        trackEvent("ai_suggest", {
          tool: cfg.tool,
          lang: lang,
          cached: !!r.data.cached
        });
      }).catch(function () {
        setMsg(ui.err, "is-err");
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = (AI_UI[currentLang()] || AI_UI.en).btn;
      });
    }

    btn.addEventListener("click", runAi);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); runAi(); }
    });

    var cta = panel.querySelector(".panel-cta");
    var privacy = panel.querySelector(".privacy");
    if (cta) panel.insertBefore(box, cta);
    else if (privacy) panel.insertBefore(box, privacy);
    else panel.appendChild(box);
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
    initAiHelper();
    initPageGuide();
  });
})();
