/* Holiday data & rules.
 *
 * JP / US: computed from statutory rules (valid for any year; JP equinox
 * days use the standard astronomical approximation, officially confirmed
 * each February for the following year).
 * CN / TW: curated per year from official announcements because 调休/補班
 * arrangements are decided annually. Years without curated data return an
 * empty map and hasCurated() === false so the UI can warn the user.
 * See AGENTS.md "Holiday data maintenance" before editing.
 *
 * get(region, year) -> { "YYYY-MM-DD": {name, type} }
 *   type: "holiday" | "off" (CN 休) | "work" (CN 班) | "makeup" (TW 補假)
 *         | "observed" (US observed day)
 */
(function () {
  "use strict";

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function key(y, m, d) { return y + "-" + pad(m) + "-" + pad(d); }
  function dow(y, m, d) { return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); }
  /* nth weekday of month: weekday 0=Sun..6=Sat, n=1..5, n=-1 = last */
  function nthWeekday(y, m, weekday, n) {
    if (n > 0) {
      var first = dow(y, m, 1);
      return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
    }
    var lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    var lastDow = dow(y, m, lastDay);
    return lastDay - ((lastDow - weekday + 7) % 7);
  }
  function addDays(y, m, d, delta) {
    var t = new Date(Date.UTC(y, m - 1, d + delta));
    return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
  }

  /* ---------------- Japan ---------------- */
  function jpHolidays(year) {
    var map = {};
    function add(m, d, name) { map[key(year, m, d)] = { name: name, type: "holiday" }; }
    /* Equinox approximation (valid ~1980-2099) */
    var vernal = Math.floor(20.8431 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    var autumnal = Math.floor(23.2488 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    add(1, 1, "元日");
    add(1, nthWeekday(year, 1, 1, 2), "成人の日");
    add(2, 11, "建国記念の日");
    add(2, 23, "天皇誕生日");
    add(3, vernal, "春分の日");
    add(4, 29, "昭和の日");
    add(5, 3, "憲法記念日");
    add(5, 4, "みどりの日");
    add(5, 5, "こどもの日");
    add(7, nthWeekday(year, 7, 1, 3), "海の日");
    add(8, 11, "山の日");
    add(9, nthWeekday(year, 9, 1, 3), "敬老の日");
    add(9, autumnal, "秋分の日");
    add(10, nthWeekday(year, 10, 1, 2), "スポーツの日");
    add(11, 3, "文化の日");
    add(11, 23, "勤労感謝の日");

    /* 国民の休日: a weekday sandwiched between two holidays */
    var dates = Object.keys(map).sort();
    dates.forEach(function (k) {
      var p = k.split("-").map(Number);
      var mid = addDays(p[0], p[1], p[2], 1);
      var after = addDays(p[0], p[1], p[2], 2);
      var midKey = key(mid[0], mid[1], mid[2]);
      var afterKey = key(after[0], after[1], after[2]);
      if (map[afterKey] && !map[midKey] && dow(mid[0], mid[1], mid[2]) !== 0) {
        map[midKey] = { name: "国民の休日", type: "holiday" };
      }
    });

    /* 振替休日: holiday on Sunday -> next non-holiday day */
    Object.keys(map).sort().forEach(function (k) {
      var p = k.split("-").map(Number);
      if (dow(p[0], p[1], p[2]) !== 0) return;
      var cur = addDays(p[0], p[1], p[2], 1);
      while (map[key(cur[0], cur[1], cur[2])]) cur = addDays(cur[0], cur[1], cur[2], 1);
      map[key(cur[0], cur[1], cur[2])] = { name: "振替休日", type: "holiday" };
    });
    return map;
  }

  /* ---------------- United States (federal) ---------------- */
  function usHolidays(year) {
    var map = {};
    function add(m, d, name, fixed) {
      map[key(year, m, d)] = { name: name, type: "holiday" };
      if (fixed) {
        var w = dow(year, m, d);
        /* observed day belongs to its own calendar year (next Jan 1 on a
           Saturday is handled below as this year's Dec 31) */
        if (w === 6) { var f = addDays(year, m, d, -1); if (f[0] === year) map[key(f[0], f[1], f[2])] = { name: name + " (observed)", type: "observed" }; }
        if (w === 0) { var mo = addDays(year, m, d, 1); if (mo[0] === year) map[key(mo[0], mo[1], mo[2])] = { name: name + " (observed)", type: "observed" }; }
      }
    }
    add(1, 1, "New Year's Day", true);
    add(1, nthWeekday(year, 1, 1, 3), "Martin Luther King Jr. Day");
    add(2, nthWeekday(year, 2, 1, 3), "Presidents' Day");
    add(5, nthWeekday(year, 5, 1, -1), "Memorial Day");
    add(6, 19, "Juneteenth", true);
    add(7, 4, "Independence Day", true);
    add(9, nthWeekday(year, 9, 1, 1), "Labor Day");
    add(10, nthWeekday(year, 10, 1, 2), "Columbus Day");
    add(11, 11, "Veterans Day", true);
    add(11, nthWeekday(year, 11, 4, 4), "Thanksgiving");
    add(12, 25, "Christmas Day", true);
    /* Next New Year's Day on Saturday -> observed Fri Dec 31 this year */
    if (dow(year + 1, 1, 1) === 6) {
      map[key(year, 12, 31)] = { name: "New Year's Day (observed)", type: "observed" };
    }
    return map;
  }

  /* ---------------- China (curated) ----------------
   * Source: 国务院办公厅节假日安排通知.
   * 2026: 国办发明电〔2025〕7号 (2025-11-04)
   * 2027: 国办发明电〔2026〕10号 (2026-11-05)
   * off: [start, end, name] inclusive; work: 调休上班 dates. */
  var CN = {
    2026: {
      off: [
        ["2026-01-01", "2026-01-03", "元旦"],
        ["2026-02-15", "2026-02-23", "春节"],
        ["2026-04-04", "2026-04-06", "清明节"],
        ["2026-05-01", "2026-05-05", "劳动节"],
        ["2026-06-19", "2026-06-21", "端午节"],
        ["2026-09-25", "2026-09-27", "中秋节"],
        ["2026-10-01", "2026-10-07", "国庆节"]
      ],
      work: ["2026-01-04", "2026-02-14", "2026-02-28", "2026-05-09", "2026-09-20", "2026-10-10"]
    },
    2027: {
      off: [
        ["2027-01-01", "2027-01-03", "元旦"],
        ["2027-02-05", "2027-02-13", "春节"],
        ["2027-04-03", "2027-04-05", "清明节"],
        ["2027-05-01", "2027-05-05", "劳动节"],
        ["2027-06-09", "2027-06-09", "端午节"],
        ["2027-09-15", "2027-09-15", "中秋节"],
        ["2027-10-01", "2027-10-07", "国庆节"]
      ],
      work: ["2027-01-31", "2027-02-14", "2027-05-08", "2027-09-26", "2027-10-09"]
    }
  };
  function cnHolidays(year) {
    var map = {};
    var data = CN[year];
    if (!data) return map;
    data.off.forEach(function (range) {
      var cur = range[0].split("-").map(Number);
      var end = range[1];
      var guard = 0;
      while (key(cur[0], cur[1], cur[2]) <= end && guard++ < 40) {
        map[key(cur[0], cur[1], cur[2])] = { name: range[2], type: "off" };
        cur = addDays(cur[0], cur[1], cur[2], 1);
      }
    });
    data.work.forEach(function (d) { map[d] = { name: "调休上班", type: "work" }; });
    return map;
  }

  /* ---------------- Taiwan (curated) ----------------
   * Source: 行政院人事行政總處「政府行政機關辦公日曆表」
   * (民國115年=2026, 116年=2027). Entries: [date, name, type]
   * type "makeup" = 補假. 2026/2027 have no 補班 days. */
  var TW = {
    2026: [
      ["2026-01-01", "開國紀念日", "holiday"],
      ["2026-02-15", "小年夜", "holiday"],
      ["2026-02-16", "農曆除夕", "holiday"],
      ["2026-02-17", "春節", "holiday"],
      ["2026-02-18", "春節", "holiday"],
      ["2026-02-19", "春節", "holiday"],
      ["2026-02-20", "補假", "makeup"],
      ["2026-02-27", "補假", "makeup"],
      ["2026-02-28", "和平紀念日", "holiday"],
      ["2026-04-03", "補假", "makeup"],
      ["2026-04-04", "兒童節", "holiday"],
      ["2026-04-05", "清明節", "holiday"],
      ["2026-04-06", "補假", "makeup"],
      ["2026-05-01", "勞動節", "holiday"],
      ["2026-06-19", "端午節", "holiday"],
      ["2026-09-25", "中秋節", "holiday"],
      ["2026-09-28", "孔子誕辰紀念日/教師節", "holiday"],
      ["2026-10-09", "補假", "makeup"],
      ["2026-10-10", "國慶日", "holiday"],
      ["2026-10-25", "臺灣光復暨金門古寧頭大捷紀念日", "holiday"],
      ["2026-10-26", "補假", "makeup"],
      ["2026-12-25", "行憲紀念日", "holiday"]
    ],
    2027: [
      ["2027-01-01", "開國紀念日", "holiday"],
      ["2027-02-04", "小年夜", "holiday"],
      ["2027-02-05", "農曆除夕", "holiday"],
      ["2027-02-06", "春節", "holiday"],
      ["2027-02-07", "春節", "holiday"],
      ["2027-02-08", "春節", "holiday"],
      ["2027-02-09", "補假", "makeup"],
      ["2027-02-10", "補假", "makeup"],
      ["2027-02-28", "和平紀念日", "holiday"],
      ["2027-03-01", "補假", "makeup"],
      ["2027-04-04", "兒童節", "holiday"],
      ["2027-04-05", "清明節", "holiday"],
      ["2027-04-06", "補假", "makeup"],
      ["2027-04-30", "補假", "makeup"],
      ["2027-05-01", "勞動節", "holiday"],
      ["2027-06-09", "端午節", "holiday"],
      ["2027-09-15", "中秋節", "holiday"],
      ["2027-09-28", "孔子誕辰紀念日/教師節", "holiday"],
      ["2027-10-10", "國慶日", "holiday"],
      ["2027-10-11", "補假", "makeup"],
      ["2027-10-25", "臺灣光復暨金門古寧頭大捷紀念日", "holiday"],
      ["2027-12-24", "補假", "makeup"],
      ["2027-12-25", "行憲紀念日", "holiday"],
      ["2027-12-31", "補假", "makeup"]
    ]
  };
  function twHolidays(year) {
    var map = {};
    (TW[year] || []).forEach(function (e) { map[e[0]] = { name: e[1], type: e[2] }; });
    return map;
  }

  window.Holidays = {
    regions: ["JP", "CN", "TW", "US"],
    hasCurated: function (region, year) {
      if (region === "CN") return !!CN[year];
      if (region === "TW") return !!TW[year];
      return true; /* rule-based regions work for any year */
    },
    get: function (region, year) {
      if (region === "JP") return jpHolidays(year);
      if (region === "US") return usHolidays(year);
      if (region === "CN") return cnHolidays(year);
      if (region === "TW") return twHolidays(year);
      return {};
    }
  };
})();
