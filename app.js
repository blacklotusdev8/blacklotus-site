/* Black Lotus site: language switch, news list, client download resolution, account state. */
(function () {
  "use strict";

  var S = window.SITE || {};
  var NAME = S.name || "Black Lotus";

  var DICT = {
    en: {
      brand: "Black Lotus",
      nav_home: "Home",
      nav_news: "News",
      nav_download: "Download",
      cta_account: "Create account",
      cta_download: "Download client",
      cta_signin: "Sign in",
      lang_switch: "العربية",
      eyebrow: "Android client",
      lead: "Install the client, create your account, and sign in with the same name and password. Your character, your guild, your gear live on our own server.",
      fact1: "<b>Android</b> client",
      fact2: "<b>Free</b> account",
      fact3: "<b>AR / EN</b> site",
      how_h: "How to start",
      how_kicker: "The client is ready to download now. Account creation opens when the public server address is live, and it is announced in the news.",
      step1_n: "Step one", step1_h: "Install the client",
      step1_p: "Download the Android build and allow installs from your browser when Android asks.",
      step2_n: "Step two", step2_h: "Create your account",
      step2_p: "Pick a name and a password, and confirm your e-mail from the message we send you.",
      step3_n: "Step three", step3_h: "Sign in and play",
      step3_p: "Open the game, type the same name and password, and the world is yours.",
      inside_h: "Inside the client",
      cap_world: "In the world",
      cap_start: "The start screen",
      cap_trials: "Trials &middot; Facet Rift",
      news_h: "News",
      news_all: "All news",
      news_page_h: "News and updates",
      news_stamp: "News",
      news_empty_h: "No news yet",
      news_empty_p: "Updates of the server appear here.",
      final_h: "The road is open",
      final_p: "Create an account, install the client, and walk in.",
      foot_builds: "All builds",
      dl_h1: "Download",
      dl_all: "All builds",
      dl_meta_wait: "Looking up the newest build&hellip;",
      dl_meta: "Newest build: <bdi><b>{asset}</b></bdi> &middot; {date} &middot; <bdi>{size}</bdi>",
      dl_meta_fail: "The build list could not be read just now. Open All builds.",
      dl_note: "Android only. Allow installs from your browser when Android asks. The build is signed outside Google Play, so Android may warn about an unknown app before it installs.",
      acc_h: "One account, two doors",
      acc_p1: "Your account is made on the game server. The name and password you choose are the same ones you type into the client's login screen, so there is no second sign-in to remember.",
      acc_pending: "The public server address is not published yet, so account creation is not open. The client download is ready now; the launch will be announced in the news.",
      acc_need_h: "What you will need",
      acc_need1: "An account name: 4 to 16 letters, digits or _.",
      acc_need2: "An e-mail address you can open, for the confirmation message.",
      acc_need3: "A password of 8 to 64 characters.",
      alt_splash: "The client's splash art: a blade-drawn wanderer on the sand road",
      alt_world: "In-world view: a town on the starting map",
      alt_start: "The client start screen",
      alt_trials: "The Trials panel: Facet Rift bosses and their drops",
      title_home: "Home",
      title_news: "News and updates",
      title_download: "Download",
      title_account: "Create account"
    },
    ar: {
      brand: "بلاك لوتس",
      nav_home: "الرئيسية",
      nav_news: "الأخبار",
      nav_download: "تحميل اللعبة",
      cta_account: "إنشاء حساب",
      cta_download: "تحميل اللعبة",
      cta_signin: "تسجيل الدخول",
      lang_switch: "EN",
      eyebrow: "لعبة أندرويد",
      lead: "ثبّت اللعبة، وأنشئ حسابك هنا، وسجّل الدخول بنفس الاسم والباسورد. شخصيتك ونقابتك ومعداتك على سيرفرنا.",
      fact1: "<b>أندرويد</b> اللعبة",
      fact2: "<b>مجانا</b> الحساب",
      fact3: "<b>عربي / إنجليزي</b> الموقع",
      how_h: "إزاي تبدأ",
      how_kicker: "اللعبة جاهزة للتحميل دلوقتي. إنشاء الحسابات بيفتح لما عنوان السيرفر العام يشتغل، وهيتعلن في الأخبار.",
      step1_n: "الخطوة الأولى", step1_h: "ثبّت اللعبة",
      step1_p: "حمّل نسخة الأندرويد واسمح بالتثبيت من المتصفح لما الأندرويد يسأل.",
      step2_n: "الخطوة التانية", step2_h: "أنشئ حسابك",
      step2_p: "اختار اسم وباسورد، وأكد إيميلك من الرسالة اللي بنبعتها.",
      step3_n: "الخطوة التالتة", step3_h: "سجّل دخول والعب",
      step3_p: "افتح اللعبة، اكتب نفس الاسم والباسورد، والعالم يبقى لك.",
      inside_h: "من داخل اللعبة",
      cap_world: "داخل العالم",
      cap_start: "شاشة البداية",
      cap_trials: "التحديات &middot; فاسيت ريفت",
      news_h: "الأخبار",
      news_all: "كل الأخبار",
      news_page_h: "الأخبار والتحديثات",
      news_stamp: "خبر",
      news_empty_h: "لا يوجد أخبار بعد",
      news_empty_p: "أخبار وتحديثات السيرفر تظهر هنا.",
      final_h: "الطريق مفتوح",
      final_p: "أنشئ حساب، ثبّت اللعبة، وادخل.",
      foot_builds: "كل النسخ",
      dl_h1: "تحميل اللعبة",
      dl_all: "كل النسخ",
      dl_meta_wait: "بندوّر على أحدث نسخة&hellip;",
      dl_meta: "أحدث نسخة: <bdi><b>{asset}</b></bdi> &middot; {date} &middot; <bdi>{size}</bdi>",
      dl_meta_fail: "مش قادرين نقرأ قائمة النسخ دلوقتي. افتح كل النسخ.",
      dl_note: "للأندرويد فقط. اسمح بالتثبيت من المتصفح لما الأندرويد يسأل. النسخة متوقّعة خارج جوجل بلاي، فالأندرويد ممكن يحذّرك من تطبيق غير معروف قبل التثبيت.",
      acc_h: "حساب واحد، بابين",
      acc_p1: "حسابك بيتعمل على سيرفر اللعبة. نفس الاسم والباسورد اللي تختارهم هنا بتكتبهم في شاشة دخول اللعبة، فمفيش دخول تاني تحفظه.",
      acc_pending: "عنوان السيرفر العام لسه مش معلن، فإنشاء الحسابات مش مفتوح. تحميل اللعبة جاهز دلوقتي، والافتتاح هيتعلن في الأخبار.",
      acc_need_h: "اللي هتحتاجه",
      acc_need1: "اسم حساب: من 4 لـ16 حرف أو رقم أو _.",
      acc_need2: "إيميل تقدر تفتحه، عشان رسالة التأكيد.",
      acc_need3: "باسورد من 8 لـ64 حرف.",
      alt_splash: "صورة اللعبة: محارب بالسيف على طريق الرمل",
      alt_world: "منظر داخل اللعبة: بلدة على أول خريطة",
      alt_start: "شاشة بداية اللعبة",
      alt_trials: "صفحة التحديات: زعماء فاسيت ريفت واللي بيسقط منهم",
      title_home: "الرئيسية",
      title_news: "الأخبار والتحديثات",
      title_download: "تحميل اللعبة",
      title_account: "إنشاء حساب"
    }
  };

  var lang = "en";
  var news = null;
  var release = null;

  function dict(l) { return DICT[l] || DICT.en; }
  function t(k) {
    var v = dict(lang)[k];
    if (v == null) v = DICT.en[k];
    return v == null ? "" : v;
  }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(v) {
    if (!v) return "";
    var d = new Date(v.length <= 10 ? v + "T12:00:00Z" : v);
    if (isNaN(d.getTime())) return String(v);
    try {
      return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "short", year: "numeric" }).format(d);
    } catch (e) {
      return String(v).slice(0, 10);
    }
  }
  function mb(n) {
    if (!n) return "";
    var v = n / 1048576;
    return (v >= 100 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")) + " MB";
  }

  function renderNews() {
    var box = document.getElementById("news");
    if (!box) return;
    var items = news || [];
    var limit = parseInt(box.getAttribute("data-limit") || "0", 10);
    if (limit > 0) items = items.slice(0, limit);
    box.textContent = "";
    if (!items.length) {
      var art0 = document.createElement("article");
      var st0 = document.createElement("span");
      st0.className = "stamp";
      st0.textContent = t("news_stamp");
      var d0 = document.createElement("div");
      var h0 = document.createElement("h3");
      h0.textContent = t("news_empty_h");
      var p0 = document.createElement("p");
      p0.textContent = t("news_empty_p");
      d0.appendChild(h0);
      d0.appendChild(p0);
      art0.appendChild(st0);
      art0.appendChild(d0);
      art0.appendChild(document.createElement("span"));
      box.appendChild(art0);
      return;
    }
    items.forEach(function (c) {
      var art = document.createElement("article");
      var st = document.createElement("span");
      st.className = "stamp";
      st.textContent = fmtDate(c.date);
      var d = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.textContent = (lang === "ar" && c.title_ar) ? c.title_ar : (c.title || "");
      var p = document.createElement("p");
      p.textContent = (lang === "ar" && c.body_ar) ? c.body_ar : (c.body || "");
      d.appendChild(h3);
      d.appendChild(p);
      art.appendChild(st);
      art.appendChild(d);
      if (c.link && /^https?:\/\//i.test(c.link)) {
        var a = document.createElement("a");
        a.className = "more";
        a.href = c.link;
        a.rel = "noopener noreferrer";
        a.textContent = (lang === "ar" && c.link_text_ar) ? c.link_text_ar : (c.link_text || "Open");
        art.appendChild(a);
      } else {
        art.appendChild(document.createElement("span"));
      }
      box.appendChild(art);
    });
  }

  function renderRelease() {
    if (!release) return;
    all("[data-dl-link]").forEach(function (a) {
      a.href = release.url;
      a.setAttribute("rel", "noopener noreferrer");
    });
    all("[data-dl-meta]").forEach(function (el) {
      el.innerHTML = t("dl_meta")
        .replace("{asset}", esc(release.asset))
        .replace("{date}", esc(fmtDate(release.date)))
        .replace("{size}", esc(mb(release.size)));
    });
  }

  function accountState() {
    var pending = document.getElementById("acc-pending");
    var live = document.getElementById("acc-live");
    if (!pending || !live) return;
    var base = (S.serverBase || "").replace(/\/+$/, "");
    if (base) {
      pending.hidden = true;
      live.hidden = false;
      var c = document.getElementById("acc-create");
      var s = document.getElementById("acc-signin");
      if (c) c.href = base + "/register";
      if (s) s.href = base + "/login";
    } else {
      pending.hidden = false;
      live.hidden = true;
    }
  }

  function applyLang(l) {
    lang = (l === "ar") ? "ar" : "en";
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    all("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = dict(lang)[k];
      if (v == null) v = DICT.en[k];
      if (v != null) el.innerHTML = v;
    });
    all("[data-i18n-alt]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-alt");
      var v = dict(lang)[k] || DICT.en[k];
      if (v) el.setAttribute("alt", v);
    });
    var page = document.body.getAttribute("data-page");
    if (page) document.title = t("title_" + page) + " - " + NAME;
    var tog = document.getElementById("lang-toggle");
    if (tog) {
      tog.textContent = lang === "ar" ? "EN" : "العربية";
      tog.setAttribute("lang", lang === "ar" ? "en" : "ar");
    }
    renderNews();
    renderRelease();
    accountState();
    try { localStorage.setItem("bl-lang", lang); } catch (e) {}
  }

  function loadNews() {
    if (!document.getElementById("news")) return;
    fetch(S.newsUrl || "news.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("news " + r.status); return r.json(); })
      .then(function (j) { news = Array.isArray(j) ? j : []; renderNews(); })
      .catch(function () { news = []; renderNews(); });
  }

  function isApk(a) { return /\.apk$/i.test(a.name || ""); }

  function loadRelease() {
    if (!all("[data-dl-link]").length) return;
    var repo = S.releasesRepo;
    if (!repo) return;
    var key = "bl-release:" + repo + ":" + (S.preferredTag || "");
    try {
      var cached = JSON.parse(localStorage.getItem(key) || "null");
      if (cached && cached.rel && cached.rel.asset && Date.now() - cached.at < 3600000) {
        release = cached.rel;
        renderRelease();
        return;
      }
    } catch (e) {}
    fetch("https://api.github.com/repos/" + repo + "/releases?per_page=30", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (r) { if (!r.ok) throw new Error("releases " + r.status); return r.json(); })
      .then(function (list) {
        if (!Array.isArray(list)) throw new Error("bad list");
        var pick = null;
        if (S.preferredTag) {
          pick = list.filter(function (x) { return !x.draft && x.tag_name === S.preferredTag; })[0] || null;
        }
        if (!pick) {
          pick = list.filter(function (x) {
            return !x.draft && (x.assets || []).some(isApk);
          })[0] || null;
        }
        if (!pick) throw new Error("no apk release");
        var asset = pick.assets.filter(isApk)[0];
        release = {
          tag: pick.tag_name,
          name: pick.name || pick.tag_name,
          date: pick.published_at,
          url: asset.browser_download_url,
          size: asset.size,
          asset: asset.name
        };
        try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), rel: release })); } catch (e) {}
        renderRelease();
      })
      .catch(function () {
        all("[data-dl-meta]").forEach(function (el) { el.textContent = t("dl_meta_fail"); });
      });
  }

  function initialLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (q === "ar" || q === "en") return q;
    try {
      var s = localStorage.getItem("bl-lang");
      if (s === "ar" || s === "en") return s;
    } catch (e) {}
    var n = (navigator.language || "en").toLowerCase();
    return n.indexOf("ar") === 0 ? "ar" : "en";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var tog = document.getElementById("lang-toggle");
    if (tog) {
      tog.addEventListener("click", function (e) {
        e.preventDefault();
        applyLang(lang === "ar" ? "en" : "ar");
      });
    }
    applyLang(initialLang());
    loadNews();
    loadRelease();
  });
})();
