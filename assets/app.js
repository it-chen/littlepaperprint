/* Printable Tools — shared UI: i18n dictionary, language toggle, print helper.
   All generation happens in the browser; user input is never uploaded. */
(function () {
  "use strict";

  var DICT = {
    zh: {
      siteName: "打印工具箱",
      tagline: "田字格・姓名描红・节假日日历，免费定制打印",
      navHome: "首页", navCalendar: "日历", navTianzige: "田字格", navEnglish: "四线三格",
      navJapanese: "日语练习", navNameTracing: "姓名描红", navGenkouyoushi: "原稿用紙", navMath: "数学练习", navHabit: "习惯打卡", navColoring: "涂色画", navFlashcards: "闪卡",
      navAbout: "关于", navContact: "联系", navPrivacy: "隐私政策", relatedTitle: "相关工具",
      print: "打印 / 保存 PDF",
      privacy: "所有内容都在你的浏览器里生成，不上传服务器。打印时请选「实际大小 / 100%」，不要选「适合页面」，格子尺寸才准确。",
      name: "姓名", date: "日期", className: "班级",
      footerNote: "免费 · 免注册 · 无水印。节假日数据请以各国官方公布为准。"
    },
    ja: {
      siteName: "プリント工房",
      tagline: "名前なぞり書き・ひらがな練習・祝日カレンダーを無料で印刷",
      navHome: "ホーム", navCalendar: "カレンダー", navTianzige: "田字格（漢字）", navEnglish: "英語4線",
      navJapanese: "ひらがな練習", navNameTracing: "名前なぞり書き", navGenkouyoushi: "原稿用紙", navMath: "算数プリント", navHabit: "お支度チェック", navColoring: "塗り絵", navFlashcards: "フラッシュカード",
      navAbout: "このサイトについて", navContact: "お問い合わせ", navPrivacy: "プライバシー", relatedTitle: "関連ツール",
      print: "印刷 / PDF保存",
      privacy: "すべてブラウザ内で生成され、サーバーに送信されません。印刷時は「実際のサイズ / 100%」を選んでください（「用紙に合わせる」だとマスの大きさが変わります）。",
      name: "名前", date: "日付", className: "クラス",
      footerNote: "無料・登録不要・透かしなし。祝日は各国の公式発表をご確認ください。"
    },
    en: {
      siteName: "Printable Tools",
      tagline: "Name tracing, handwriting grids & holiday calendars — free to customize and print",
      navHome: "Home", navCalendar: "Calendar", navTianzige: "Hanzi Grid", navEnglish: "English Lines",
      navJapanese: "Japanese Kana", navNameTracing: "Name Tracing", navGenkouyoushi: "Manuscript Paper", navMath: "Math Worksheets", navHabit: "Habit Chart", navColoring: "Coloring", navFlashcards: "Flashcards",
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

  PT.onReady(function () {
    var btns = document.querySelectorAll(".lang-toggle button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () { applyLang(this.getAttribute("data-lang")); });
    }
    applyLang(currentLang());
  });
})();
