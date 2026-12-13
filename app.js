/* Black Lotus site: language switch, news list, game news. */
(function () {
  "use strict";

  var S = window.SITE || {};
  var NAME = S.name || "Black Lotus";

  var DICT = {
    en: {
      brand: "Black Lotus",
      nav_home: "Home",
      nav_news: "News",
      lang_switch: "العربية",
      eyebrow: "Android client",
      lead: "Explore the world of Black Lotus, from its towns and guilds to the Facet Rift trials.",
      fact1: "<b>Android</b> client",
      fact2: "<b>Guilds</b> &amp; trials",
      fact3: "<b>AR / EN</b> site",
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
      final_h: "Black Lotus news",
      final_p: "Find game updates here. We’ll publish the Android client once it connects to the public server.",
      alt_splash: "The client's splash art: a blade-drawn wanderer on the sand road",
      alt_world: "In-world view: a town on the starting map",
      alt_start: "The client start screen",
      alt_trials: "The Trials panel: Facet Rift bosses and their drops",
      access_h: "Game access",
      access_p: "Account signup is closed. We’ll publish the Android client once it connects to the public server.",
      title_home: "Home",
      title_news: "News and updates",
      title_download: "Game access",
      title_account: "Game access",
      download: "Download",
      install_h: "Install the game",
      install_p: "The Android client. Two taps and it is on your phone.",
      install_soon: "The Android client is coming. We will publish it here the day it connects to the public server.",
      install_1_h: "Download the file",
      install_1_p: "Use the button above, on the phone you want to play on.",
      install_2_h: "Allow the install",
      install_2_p: "Open the file and let Android install it. If it asks about installing from this app, allow it, then tap Install.",
      install_3_h: "Open the game",
      install_3_p: "Open the game.",
      install_3_p_server: "It connects to {s}.",
      install_android: "Android",
      install_version: "version",
      signup_h: "Create your account",
      signup_p: "One name, one account. It is the name other players will see.",
      f_name: "Player name",
      f_mail: "Email",
      f_pass: "Password",
      f_pass2: "Repeat the password",
      f_hint: "Eight characters or more. Your name is 3 to 16 letters, numbers or underscore.",
      f_send: "Create the account",
      f_sending: "Creating it…",
      su_ok: "Account created.",
      su_next: "Keep the name and password: they are what you sign in with in the game.",
      err_name: "The player name needs 3 to 16 letters, numbers or underscore.",
      err_mail: "That email does not look right.",
      err_pass: "The password needs at least eight characters.",
      err_pass2: "The two passwords do not match.",
      err_taken: "That name is taken. Try another.",
      err_failed: "The account was not created. Try again.",
      install_3_h_sw: "Point it at the server",
      install_3_p_sw: "Open the IP Switcher, type the address your server operator gave you, and let it rebuild the game. Then open the game.",
      switcher_label: "Also install the IP Switcher",
    },
    ar: {
      brand: "بلاك لوتس",
      nav_home: "الرئيسية",
      nav_news: "الأخبار",
      lang_switch: "EN",
      eyebrow: "لعبة أندرويد",
      lead: "اكتشف عالم بلاك لوتس، من البلدات والنقابات لتحديات فاسيت ريفت.",
      fact1: "<b>أندرويد</b> اللعبة",
      fact2: "<b>نقابات</b> وتحديات",
      fact3: "<b>عربي / إنجليزي</b> الموقع",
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
      final_h: "أخبار بلاك لوتس",
      final_p: "تابع تحديثات اللعبة هنا. هننشر نسخة الأندرويد لما تتصل بالسيرفر العام.",
      alt_splash: "صورة اللعبة: محارب بالسيف على طريق الرمل",
      alt_world: "منظر داخل اللعبة: بلدة على أول خريطة",
      alt_start: "شاشة بداية اللعبة",
      alt_trials: "صفحة التحديات: زعماء فاسيت ريفت واللي بيسقط منهم",
      access_h: "الدخول للعبة",
      access_p: "إنشاء الحسابات مقفول. هننشر نسخة الأندرويد لما تتصل بالسيرفر العام.",
      title_home: "الرئيسية",
      title_news: "الأخبار والتحديثات",
      title_download: "الدخول للعبة",
      title_account: "الدخول للعبة",
      download: "تحميل",
      install_h: "تثبيت اللعبة",
      install_p: "نسخة الأندرويد. تثبيت على موبايلك في خطوتين.",
      install_soon: "نسخة الأندرويد جاية. هننشرها هنا أول ما تتصل بالسيرفر العام.",
      install_1_h: "نزّل الملف",
      install_1_p: "من الزرار اللي فوق، على الموبايل اللي هتلعب عليه.",
      install_2_h: "اسمح بالتثبيت",
      install_2_p: "افتح الملف وخلي أندرويد يثبته. لو سألك عن التثبيت من التطبيق ده، اسمح وبعدين اضغط تثبيت.",
      install_3_h: "افتح اللعبة",
      install_3_p: "افتح اللعبة.",
      install_3_p_server: "بتتصل بالسيرفر {s}.",
      install_android: "أندرويد",
      install_version: "إصدار",
      signup_h: "اعمل حسابك",
      signup_p: "اسم واحد وحساب واحد. ده الاسم اللي اللاعبين هيشوفوه.",
      f_name: "اسم اللاعب",
      f_mail: "الإيميل",
      f_pass: "كلمة السر",
      f_pass2: "كرر كلمة السر",
      f_hint: "٨ حروف أو أكتر. الاسم من ٣ لـ ١٦ حرف أو رقم أو شرطة سفلية.",
      f_send: "اعمل الحساب",
      f_sending: "بنجهزه…",
      su_ok: "الحساب اتعمل.",
      su_next: "احفظ الاسم وكلمة السر، بيهم هتدخل اللعبة.",
      err_name: "الاسم لازم من ٣ لـ ١٦ حرف أو رقم أو شرطة سفلية.",
      err_mail: "الإيميل ده مش مظبوط.",
      err_pass: "كلمة السر لازم ٨ حروف على الأقل.",
      err_pass2: "كلمتين السر مش زي بعض.",
      err_taken: "الاسم ده محجوز. جرّب غيره.",
      err_failed: "الحساب ماتعملش. جرّب تاني.",
      install_3_h_sw: "وجّهها على السيرفر",
      install_3_p_sw: "افتح الـIP Switcher، اكتب العنوان اللي مسؤول السيرفر باعته لك، وسيبه يعيد بناء اللعبة. بعدين افتح اللعبة.",
      switcher_label: "نزّل كمان الـIP Switcher",
    }
  };

  var lang = "en";
  var news = null;

  function dict(l) { return DICT[l] || DICT.en; }
  function t(k) {
    var v = dict(lang)[k];
    if (v == null) v = DICT.en[k];
    return v == null ? "" : v;
  }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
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


  // The download switch. Everything below is inert until S.client.url is set.
  function applyClient() {
    var c = S.client || {};
    var url = c.url || "";
    if (!url) {
      // No release yet: the section says the client is coming and offers no control.
      all("[data-soon-only]").forEach(function (el) { el.hidden = false; });
      return;
    }
    all("[data-soon-only]").forEach(function (el) { el.hidden = true; });
    all("[data-dl-only]").forEach(function (el) { el.hidden = false; });
    all("[data-dl-link]").forEach(function (el) {
      el.setAttribute("href", url);
      el.setAttribute("rel", "noopener");
    });
    var meta = document.getElementById("install-meta");
    if (meta) {
      var bits = [t("install_android")];
      if (c.size) bits.push(c.size);
      if (c.version) bits.push(t("install_version") + " " + c.version);
      meta.textContent = bits.join(" \u00b7 ");
    }
    var sha = document.getElementById("install-sha");
    if (sha) {
      sha.textContent = c.sha256 ? "SHA-256 " + c.sha256 : "";
      sha.hidden = !c.sha256;
    }
    var news = document.getElementById("hero-news");
    if (news) news.classList.add("ghost");

    // Step 3 never claims the client finds a server unless the config names one:
    // "direct" builds carry the address, "switcher" builds take it from the player.
    var h3 = document.getElementById("step3-h");
    var pp = document.getElementById("step3-p");
    var sw = (c.mode === "switcher") && c.switcher && c.switcher.url;
    if (sw) {
      if (h3) h3.textContent = t("install_3_h_sw");
      if (pp) pp.textContent = t("install_3_p_sw");
      all("[data-sw-only]").forEach(function (el) { el.hidden = false; });
      all("[data-sw-link]").forEach(function (el) {
        el.setAttribute("href", c.switcher.url);
        el.setAttribute("rel", "noopener");
      });
    } else if (pp) {
      pp.textContent = t("install_3_p") + (c.server ? " " + t("install_3_p_server").replace("{s}", c.server) : "");
    }
  }

  // The signup switch. The form posts JSON to S.signupUrl; while that is empty the
  // page says signup is closed and the form never appears, so nothing here can
  // promise an account the site cannot create.
  var suState = { errKey: null, done: null };

  function suPaint() {
    var form = document.getElementById("signup");
    if (!form) return;
    var done = document.getElementById("su-done");
    var err = document.getElementById("su-err");
    var closed = document.getElementById("su-closed");
    var url = S.signupUrl || "";
    if (!url) {
      form.hidden = true;
      if (done) done.hidden = true;
      if (err) err.hidden = true;
      if (closed) closed.hidden = false;
      all("[data-su-form]").forEach(function (el) { el.hidden = true; });
      return;
    }
    if (closed) closed.hidden = true;
    all("[data-su-form]").forEach(function (el) { el.hidden = false; });
    var showing = suState.done ? "done" : "form";
    form.hidden = showing === "done";
    if (done) done.hidden = showing !== "done";
    var who = document.getElementById("su-who");
    if (who) who.textContent = suState.done || "";
    if (err) {
      err.textContent = suState.errKey ? t(suState.errKey) : "";
      err.hidden = !suState.errKey || showing === "done";
    }
  }

  function suFail(key) {
    suState.errKey = key;
    suState.done = null;
    suPaint();
    var err = document.getElementById("su-err");
    if (err) err.scrollIntoView({ block: "center" });
  }

  function suBind() {
    var form = document.getElementById("signup");
    if (!form || form.getAttribute("data-bound")) return;
    form.setAttribute("data-bound", "1");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("su-name").value || "").trim();
      var mail = (document.getElementById("su-mail").value || "").trim();
      var p1 = document.getElementById("su-pass").value || "";
      var p2 = document.getElementById("su-pass2").value || "";
      if (!/^[A-Za-z0-9_\u0600-\u06FF]{3,16}$/.test(name)) return suFail("err_name");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return suFail("err_mail");
      if (p1.length < 8) return suFail("err_pass");
      if (p1 !== p2) return suFail("err_pass2");
      var btn = document.getElementById("su-send");
      var label = btn ? btn.querySelector("span") : null;
      if (btn) btn.disabled = true;
      if (label) label.textContent = t("f_sending");
      suState.errKey = null;
      suPaint();
      fetch(S.signupUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: mail, password: p1 })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { r: r, j: j }; });
      }).then(function (res) {
        if (res.r.ok && res.j && res.j.ok !== false) {
          suState.done = name;
          suState.errKey = null;
          suPaint();
          return;
        }
        suFail(res.r.status === 409 || (res.j && res.j.error === "taken") ? "err_taken" : "err_failed");
      }).catch(function () {
        suFail("err_failed");
      }).then(function () {
        if (btn) btn.disabled = false;
        if (label) label.textContent = t("f_send");
      });
    });
  }

  function applySignup() {
    suBind();
    suPaint();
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
    applyClient();
    applySignup();

    try { localStorage.setItem("bl-lang", lang); } catch (e) {}
  }

  function loadNews() {
    if (!document.getElementById("news")) return;
    fetch(S.newsUrl || "news.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("news " + r.status); return r.json(); })
      .then(function (j) { news = Array.isArray(j) ? j : []; renderNews(); })
      .catch(function () { news = []; renderNews(); });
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

  });
})();
