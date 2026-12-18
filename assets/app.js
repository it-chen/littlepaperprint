/* Little Paper World — shared UI: i18n dictionary, language toggle, print helper.
   All generation happens in the browser; user input is never uploaded. */
(function () {
  "use strict";

  var DICT = {
    zh: {
      siteName: "Little Paper World",
      tagline: "田字格・姓名描红・节假日日历，免费定制打印",
      navHome: "首页", navCalendar: "日历", navTianzige: "田字格", navPinyin: "拼音田字格", navEnglish: "四线三格",
      navJapanese: "日语练习", navNameTracing: "姓名描红", navGenkouyoushi: "原稿用紙", navMath: "数学练习", navHabit: "习惯打卡", navOshitaku: "お支度ボード", navColoring: "涂色画", navFlashcards: "闪卡",
      navKindergarten: "入园准备包", navWeekly: "每周练习包", navPassport: "多语言护照",
      featSectionTitle: "和孩子一起完成的纸上小事", featWeeklyTitle: "本周主题打印包",
      featWeeklyDesc: "每周一个主题：姓名描红、田字格、假名、数字、观察任务，一周五张纸，打印出来就能陪孩子做。",
      featKinderTitle: "入园准备包", featKinderDesc: "入园入学前要练的都在一包里：我的名字、数字、生活自理清单、物品配对、自我介绍卡。",
      featPassportTitle: "多语言护照", featPassportDesc: "孩子自己的语言探索护照：我认识的汉字、会写的假名、学会的英文单词，盖章记录每一步成长。",
      grpWrite: "写字练习", grpCalendar: "日历假日", grpLife: "生活习惯", grpPacks: "主题包",
      navCalChina: "2027放假调休", navCalJapan: "2027日本祝日", navCalTaiwan: "2027台湾行事曆",
      seasonKicker: "季节主推 · 2027", seasonTitle: "新一年的日历，先贴上墙",
      seasonDesc: "放假、调休、連休、拼假——三地 2027 安排都整理好了，点开就能打印。",
      secWrite: "练字，从自己的名字开始", secLife: "数学与每天的小习惯", secPacks: "入园与主题包",
      navAbout: "关于", navContact: "联系", navPrivacy: "隐私政策", relatedTitle: "相关工具",
      print: "打印 / 保存 PDF",
      privacy: "所有内容都在你的浏览器里生成，不上传服务器。打印时请选「实际大小 / 100%」，不要选「适合页面」，格子尺寸才准确。",
      name: "姓名", date: "日期", className: "班级",
      footerNote: "免费 · 免注册 · 无水印。节假日数据请以各国官方公布为准。"
    },
    ja: {
      siteName: "Little Paper World",
      tagline: "名前なぞり書き・ひらがな練習・祝日カレンダーを無料で印刷",
      navHome: "ホーム", navCalendar: "カレンダー", navTianzige: "田字格（漢字）", navPinyin: "ピンイン田字格", navEnglish: "英語4線",
      navJapanese: "ひらがな練習", navNameTracing: "名前なぞり書き", navGenkouyoushi: "原稿用紙", navMath: "算数プリント", navHabit: "お支度チェック", navOshitaku: "お支度ボード", navColoring: "塗り絵", navFlashcards: "フラッシュカード",
      navKindergarten: "入園準備パック", navWeekly: "週間プリント", navPassport: "ことばのパスポート",
      featSectionTitle: "お子さんと一緒に作る、紙の小さな冒険", featWeeklyTitle: "今週のテーマプリント",
      featWeeklyDesc: "毎週テーマが変わります。名前なぞり書き・漢字・ひらがな・数字・観察ミッション、1週間分を印刷してすぐ遊べます。",
      featKinderTitle: "入園準備パック", featKinderDesc: "入園・入学前に練習したいことが全部入り。名前・数字・身の回りのチェックリスト・持ち物マッチング・自己紹介カード。",
      featPassportTitle: "ことばのパスポート", featPassportDesc: "お子さん専用の言語探検パスポート。覚えた漢字、書けるひらがな、英語の単語にスタンプを押して成長を記録。",
      grpWrite: "書く練習", grpCalendar: "カレンダー・祝日", grpLife: "生活・習慣", grpPacks: "テーマパック",
      navCalChina: "2027中国祝日・調休", navCalJapan: "2027祝日カレンダー", navCalTaiwan: "2027台湾祝日",
      seasonKicker: "季節のおすすめ · 2027", seasonTitle: "新しい年のカレンダーを、壁に",
      seasonDesc: "祝日・連休・有給攻略まで、2027年の予定をまとめて印刷できます。",
      secWrite: "書く練習は、自分の名前から", secLife: "算数と毎日の小さな習慣", secPacks: "入園準備とテーマパック",
      navAbout: "このサイトについて", navContact: "お問い合わせ", navPrivacy: "プライバシー", relatedTitle: "関連ツール",
      print: "印刷 / PDF保存",
      privacy: "すべてブラウザ内で生成され、サーバーに送信されません。印刷時は「実際のサイズ / 100%」を選んでください（「用紙に合わせる」だとマスの大きさが変わります）。",
      name: "名前", date: "日付", className: "クラス",
      footerNote: "無料・登録不要・透かしなし。祝日は各国の公式発表をご確認ください。"
    },
    en: {
      siteName: "Little Paper World",
      tagline: "Name tracing, handwriting grids & holiday calendars — free to customize and print",
      navHome: "Home", navCalendar: "Calendar", navTianzige: "Hanzi Grid", navPinyin: "Pinyin Grid", navEnglish: "English Lines",
      navJapanese: "Japanese Kana", navNameTracing: "Name Tracing", navGenkouyoushi: "Manuscript Paper", navMath: "Math Worksheets", navHabit: "Habit Chart", navOshitaku: "Routine Board", navColoring: "Coloring", navFlashcards: "Flashcards",
      navKindergarten: "Kindergarten Pack", navWeekly: "Weekly Print Club", navPassport: "Language Passport",
      featSectionTitle: "Little paper projects to do together", featWeeklyTitle: "Weekly Print Club",
      featWeeklyDesc: "One theme a week: name tracing, character grids, kana, numbers and a look-and-find mission — five sheets, ready to print.",
      featKinderTitle: "Kindergarten Readiness Pack", featKinderDesc: "Everything to practise before starting school: my name, numbers, self-care checklist, matching cards and an all-about-me page.",
      featPassportTitle: "Multilingual Passport", featPassportDesc: "Your child's own language explorer passport: characters they know, kana they can write, English words they've learned — stamped as they grow.",
      grpWrite: "Writing", grpCalendar: "Calendars", grpLife: "Daily Life", grpPacks: "Print Packs",
      navCalChina: "China Holidays 2027", navCalJapan: "Japan Holidays 2027", navCalTaiwan: "Taiwan Holidays 2027",
      seasonKicker: "In season · 2027", seasonTitle: "Pin the new year on the wall",
      seasonDesc: "Holidays, make-up workdays and long-weekend hacks for 2027 — ready to print.",
      secWrite: "Writing practice, starting with their name", secLife: "Math & everyday habits", secPacks: "Starting school & print packs",
      navAbout: "About", navContact: "Contact", navPrivacy: "Privacy", relatedTitle: "Related tools",
      print: "Print / Save PDF",
      privacy: "Everything is generated in your browser and never uploaded. Print at “Actual size / 100%”, not “Fit to page”, so grid sizes stay exact.",
      name: "Name", date: "Date", className: "Class",
      footerNote: "Free · No sign-up · No watermark. Always confirm holidays against official announcements."
    }
  };

  function currentLang() {
    try {
      var saved = localStorage.getItem("pt-lang");
      if (saved && DICT[saved]) return saved;
    } catch (e) { /* file:// may restrict storage in some browsers */ }
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("ja") === 0) return "ja";
    if (nav.indexOf("zh") === 0) return "zh";
    return "en";
  }

  function applyLang(lang) {
    if (!DICT[lang]) lang = "en";
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (DICT[lang][key]) nodes[i].textContent = DICT[lang][key];
    }
    var btns = document.querySelectorAll(".lang-toggle button");
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle("active", btns[j].getAttribute("data-lang") === lang);
    }
    try { localStorage.setItem("pt-lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("pt-lang-change", { detail: { lang: lang } }));
  }

  window.PT = {
    dict: DICT,
    lang: currentLang,
    applyLang: applyLang,
    t: function (key) { return (DICT[currentLang()] || DICT.en)[key] || key; },
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    /* Set @page size/orientation for the next print, then open print dialog. */
    printSheet: function (paper, orientation) {
      var size = paper === "Letter" ? "letter" : "A4";
      var style = document.getElementById("pt-page-rule");
      if (!style) {
        style = document.createElement("style");
        style.id = "pt-page-rule";
        document.head.appendChild(style);
      }
      style.textContent = "@media print{@page{size:" + size + " " + (orientation || "portrait") + ";margin:10mm}}";
      window.print();
    },
    /* SVG guide lines for a square practice cell.
       type: tian （田字格） | mi （米字格） | hui （回宫格） | fang （方格） | cross （十字） */
    cellSVG: function (type) {
      var s = '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' +
        '<rect x="1" y="1" width="98" height="98" fill="none" stroke="#8a94a6" stroke-width="1.6"/>';
      var dash = 'stroke="#c3cad6" stroke-width="1" stroke-dasharray="4 3"';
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
    var groups = Array.prototype.slice.call(document.querySelectorAll(".nav-group"));
    var canHover = !!(window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    var openGroupEl = null;

    function labelOf(g) { return g.querySelector(".nav-group-label"); }
    function setOpen(g, open) {
      g.classList.toggle("open", open);
      var label = labelOf(g);
      if (label) label.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) openGroupEl = g;
      else if (openGroupEl === g) openGroupEl = null;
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
        g.addEventListener("mouseenter", function () { open(g); });
        g.addEventListener("mouseleave", function () { close(g); });
      }
      label.addEventListener("click", function () {
        if (g.classList.contains("open")) close(g); else open(g);
      });
      g.addEventListener("focusout", function (e) {
        if (!e.relatedTarget || !g.contains(e.relatedTarget)) close(g);
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".nav-group")) closeAll(null);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !openGroupEl) return;
      var g = openGroupEl;
      close(g);
      var label = labelOf(g);
      if (label && document.activeElement && g.contains(document.activeElement)) label.focus();
    });
    window.addEventListener("scroll", function () { closeAll(null); }, { passive: true });
  }

  PT.onReady(function () {
    initNav();
    var btns = document.querySelectorAll(".lang-toggle button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () { applyLang(this.getAttribute("data-lang")); });
    }
    applyLang(currentLang());
  });
})();
