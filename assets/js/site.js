/* Pulimoodu Residents Association (pulimood.in) – shared behaviour.
   1. Builds the header (with PRA logo) and footer from data/site.js.
   2. Theme toggle (light default, choice remembered under "pra-theme").
   3. Renders data-driven blocks: any element with data-render="<name>" is filled by RENDERERS[name].
   4. Click-to-enlarge map and photos (native <dialog>).
   All data-driven text goes through esc() and all URLs through safe(). */
(function () {
  "use strict";
  var SITE = window.PRA_SITE || {}, DATA = window.PRA_CONTENT || {};
  var doc = document, root = doc.documentElement;
  /* 404.html can be served at any depth, so it sets <meta name="site-root" content="/">. */
  var rm = doc.querySelector('meta[name="site-root"]'), R = rm ? rm.content : "";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Allow only http(s), mailto, tel and relative URLs in data-driven links. Anything else becomes "#". */
  function safe(url) {
    var u = String(url == null ? "" : url).trim();
    return /^(https?:|mailto:|tel:)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : "#";
  }
  function page() { var p = location.pathname.split("/").pop(); return p || "index.html"; }
  function en(t) { return t ? '<span class="en-sub">' + esc(t) + "</span>" : ""; }

  var C = SITE.contact || {};
  function waUrl() {
    return "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(SITE.whatsappText || "");
  }
  function telClean(t) { return String(t == null ? "" : t).replace(/[^\d+\-]/g, ""); }
  function actions(extra) {
    return '<div class="btn-row">' +
      '<a class="btn" href="tel:' + esc(telClean(C.phoneTel)) + '"><span lang="ml">വിളിക്കുക</span> <span class="btn-en">' + esc(C.phoneDisplay) + "</span></a>" +
      (C.whatsapp ? '<a class="btn wa" href="' + esc(waUrl()) + '" target="_blank" rel="noopener noreferrer"><span lang="ml">വാട്സ്ആപ്പ്</span> <span class="btn-en">WhatsApp</span></a>' : "") +
      (C.email ? '<a class="btn alt" href="mailto:' + esc(C.email) + '"><span lang="ml">ഇമെയിൽ</span> <span class="btn-en">Email</span></a>' : "") +
      (extra || "") + "</div>";
  }

  /* ---------- Header and footer ---------- */
  function buildHeader() {
    var el = doc.getElementById("site-header");
    if (!el) return;
    var cur = page();
    var links = (SITE.nav || []).map(function (n) {
      return '<a href="' + R + esc(safe(n.href)) + '"' + (n.href === cur ? ' aria-current="page"' : "") +
        (n.title ? ' title="' + esc(n.title) + '"' : "") + ">" + esc(n.label) + "</a>";
    }).join("");
    el.innerHTML =
      '<header class="site"><div class="wrap bar">' +
      '<a class="brand" href="' + R + 'index.html" aria-label="' + esc(SITE.name) + ', home">' +
      (SITE.logo ? '<img class="brand-logo" src="' + R + esc(safe(SITE.logo)) + '" width="56" height="56" alt="' + esc(SITE.logoAlt || SITE.name) + '">' : "") +
      '<span class="brand-text"><span class="wm-ml" lang="ml">' + esc(SITE.nameMl || SITE.name) + '</span>' +
      '<span class="wm-sub">' + esc(SITE.name) + " · " + esc(SITE.regNo || "") + "</span></span></a>" +
      '<button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav">മെനു / Menu</button>' +
      '<nav class="main" id="main-nav" aria-label="Main">' + links +
      '<button class="theme" id="theme" type="button" aria-label="Switch to dark theme"><span aria-hidden="true" id="ticon">☾</span><span id="tlabel">Dark</span></button>' +
      "</nav></div></header>";
    var btn = doc.getElementById("menu-btn"), nav = doc.getElementById("main-nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
    initTheme();
  }

  function buildFooter() {
    var el = doc.getElementById("site-footer");
    if (!el) return;
    var nav = (SITE.nav || []).map(function (n) {
      return '<li><a href="' + R + esc(safe(n.href)) + '">' + esc(n.label) + (n.title ? ' <small>(' + esc(n.title) + ")</small>" : "") + "</a></li>";
    }).join("");
    el.innerHTML =
      '<footer class="site"><div class="wrap foot">' +
      '<div><h3 lang="ml">' + esc(SITE.nameMl || SITE.name) + "</h3>" +
      "<p>" + (C.addressLines || []).map(esc).join("<br>") + "</p></div>" +
      '<div><h3>ബന്ധപ്പെടാം <small>Contact</small></h3><ul>' +
      '<li>ഫോൺ: <a href="tel:' + esc(telClean(C.phoneTel)) + '">' + esc(C.phoneDisplay) + "</a></li>" +
      (C.whatsapp ? '<li><a href="' + esc(waUrl()) + '" target="_blank" rel="noopener noreferrer">വാട്സ്ആപ്പ് (WhatsApp)</a></li>' : "") +
      (C.email ? '<li>ഇമെയിൽ: <a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></li>" : "") +
      (C.officeHours ? "<li>സമയം: " + esc(C.officeHours) + "</li>" : "") +
      '<li><a href="' + esc(safe(C.mapUrl)) + '" target="_blank" rel="noopener noreferrer">Google Maps-ൽ കാണുക</a></li></ul></div>' +
      '<div><h3>പേജുകൾ <small>Explore</small></h3><ul>' + nav + "</ul></div>" +
      '<div><h3>സ്ഥലം / വാടക</h3><p lang="ml">ബ്രോക്കർമാർ വേണ്ട. ദയവായി നേരിട്ട് ബന്ധപ്പെടുക.' +
      '<span class="en-sub">No brokers, please. Contact us directly.</span></p></div></div>' +
      '<div class="wrap legal">© ' + new Date().getFullYear() + " " + esc(SITE.name) +
      " (" + esc(SITE.regNo || "") + '). അംഗങ്ങളുടെ ലേഖനങ്ങളുടെ പകർപ്പവകാശം അസോസിയേഷനിൽ നിക്ഷിപ്തമാണ്. · <a href="' + R + 'privacy.html">സ്വകാര്യതയും പകർപ്പവകാശവും (Privacy)</a></div></footer>';
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    var btn = doc.getElementById("theme");
    if (!btn) return;
    function paint() {
      var d = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-label", d ? "Switch to light theme" : "Switch to dark theme");
      doc.getElementById("ticon").textContent = d ? "☀" : "☾";
      doc.getElementById("tlabel").textContent = d ? "Light" : "Dark";
    }
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("pra-theme", next); } catch (e) { /* ignore */ }
      paint();
    });
    paint();
  }

  /* ---------- Click-to-enlarge images (native <dialog>) ---------- */
  function initLightbox() {
    var dlg = null, img, cap, last = null;
    function build() {
      dlg = doc.createElement("dialog");
      dlg.className = "lightbox";
      dlg.setAttribute("aria-label", "Enlarged view");
      dlg.innerHTML = '<button type="button" class="lb-close" aria-label="Close enlarged view">×</button><img class="lb-img" alt=""><p class="lb-cap"></p>';
      doc.body.appendChild(dlg);
      img = dlg.querySelector(".lb-img");
      cap = dlg.querySelector(".lb-cap");
      dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("close", function () { if (last) last.focus(); });
    }
    doc.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-zoom]") : null;
      if (!b) return;
      var full = safe(b.getAttribute("data-full"));
      var thumb = b.querySelector("img");
      var caption = b.getAttribute("data-caption") || (thumb ? thumb.alt : "");
      if (!doc.createElement("dialog").showModal) { window.open(full, "_blank", "noopener,noreferrer"); return; }
      if (!dlg) build();
      last = b;
      img.src = full;
      img.alt = thumb ? thumb.alt : "";
      cap.textContent = caption;
      dlg.showModal();
    });
  }

  /* ---------- Responsive image helper for future gallery photos ---------- */
  function picHtml(it, sizes) {
    if (it.widths && it.widths.length) {
      var ws = it.widths.map(function (x) { return parseInt(x, 10); }).filter(function (n) { return n > 0; });
      if (!ws.length) ws = [800];
      var set = function (fmt) {
        return ws.map(function (x) { return esc(safe(it.image)) + "-" + x + "." + fmt + " " + x + "w"; }).join(", ");
      };
      var mid = ws[ws.length - 1];
      return '<picture><source type="image/avif" srcset="' + set("avif") + '" sizes="' + esc(sizes) + '">' +
        '<source type="image/webp" srcset="' + set("webp") + '" sizes="' + esc(sizes) + '">' +
        '<img src="' + esc(safe(it.image)) + "-" + mid + '.webp" width="' + esc(it.w || 800) + '" height="' + esc(it.h || 600) + '" alt="' + esc(it.alt || "") + '" loading="lazy" decoding="async"></picture>';
    }
    return '<img src="' + esc(safe(it.image)) + '" width="' + esc(it.w || 800) + '" height="' + esc(it.h || 600) + '" alt="' + esc(it.alt || "") + '" loading="lazy" decoding="async">';
  }

  /* ---------- Data-driven blocks ---------- */
  var RENDERERS = {
    facts: function (el) {
      el.className = "stats";
      el.innerHTML = (DATA.facts || []).map(function (f) {
        return "<li><b>" + esc(f.value) + '</b><span lang="ml">' + esc(f.labelMl) + "</span>" + en(f.labelEn) + "</li>";
      }).join("");
    },
    strengths: function (el) {
      el.className = "grid fit";
      el.innerHTML = (DATA.strengths || []).map(function (s) {
        return '<article class="card"><h3>' + esc(s.title) + "</h3>" + en(s.en) + "<p>" + esc(s.text) + "</p></article>";
      }).join("");
    },
    nearby: function (el) {
      el.innerHTML = '<ul class="checks">' + (DATA.nearby || []).map(function (n) {
        return "<li><span><strong>" + esc(n.place) + "</strong>" + (n.en ? " <small>(" + esc(n.en) + ")</small>" : "") +
          (n.note ? "<small>" + esc(n.note) + "</small>" : "") + "</span></li>";
      }).join("") + "</ul>";
    },
    community: function (el) {
      el.className = "grid fit";
      el.innerHTML = (DATA.community || []).map(function (c) {
        return '<article class="card"><h3>' + esc(c.title) + "</h3>" + en(c.en) + "<p>" + esc(c.text) + "</p></article>";
      }).join("");
    },
    "area-map": function (el) {
      var m = DATA.areaMap;
      if (!m || !m.image) return;
      el.innerHTML = '<figure class="figure map-frame">' +
        '<button type="button" class="zoom" data-zoom data-full="' + R + esc(safe(m.image)) + '" data-caption="' + esc(m.caption || m.alt) + '" aria-label="Enlarge area layout map">' +
        '<img src="' + R + esc(safe(m.image)) + '" width="' + esc(m.w || 768) + '" height="' + esc(m.h || 1024) + '" alt="' + esc(m.alt || "") + '" loading="lazy" decoding="async"></button>' +
        "<figcaption>" + esc(m.caption || "") +
        ' <a href="' + esc(safe(C.mapUrl)) + '" target="_blank" rel="noopener noreferrer">Google Maps-ൽ തുറക്കുക ↗</a></figcaption></figure>';
    },
    gallery: function (el) {
      var items = DATA.gallery || [];
      if (!items.length) {
        el.innerHTML = '<div class="card"><h3>ചിത്രങ്ങൾ ഉടൻ ചേർക്കും ' + en("Official photos coming soon") + "</h3>" +
          "<p>പകർപ്പവകാശ നിയമങ്ങൾ പാലിക്കുന്നതിനായി Google Maps-ലെ ചിത്രങ്ങൾ ഇവിടെ പകർത്തിയിട്ടില്ല. അസോസിയേഷന്റെ സ്വന്തം ചിത്രങ്ങൾ ഇവിടെ ഉടൻ ചേർക്കും. ഇപ്പോൾ പ്രദേശത്തിന്റെ ദൃശ്യങ്ങൾ Google Maps-ൽ കാണാം.</p>" +
          '<p class="mt-12"><a class="btn alt" href="' + esc(safe(C.mapUrl)) + '" target="_blank" rel="noopener noreferrer">Google Maps-ൽ പ്രദേശം കാണുക ↗</a></p></div>';
        return;
      }
      var n = parseInt(el.getAttribute("data-limit"), 10) || 99;
      el.innerHTML = '<ul class="gallery">' + items.slice(0, n).map(function (g) {
        var ws = (g.widths || []).map(function (x) { return parseInt(x, 10); }).filter(function (w) { return w > 0; });
        var full = ws.length ? g.image + "-" + ws[ws.length - 1] + ".webp" : g.image;
        return '<li><figure><button type="button" class="zoom" data-zoom data-full="' + R + esc(safe(full)) + '" data-caption="' + esc(g.caption || g.alt) + '" aria-label="Enlarge photo: ' + esc(g.caption || "") + '">' +
          picHtml(g, "(min-width: 700px) 300px, 92vw") + "</button><figcaption>" + esc(g.caption || "") + "</figcaption></figure></li>";
      }).join("") + "</ul>";
    },
    listings: function (el) {
      var v = DATA.listings || {}, items = v.items || [];
      if (!items.length) {
        el.innerHTML = '<div class="card"><h3>നിലവിൽ വിൽപ്പന/വാടക ലിസ്റ്റിംഗുകൾ ഒന്നും ചേർത്തിട്ടില്ല ' + en("No current listings posted") + "</h3>" +
          "<p>സ്ഥലമോ വാടക വീടോ ലഭ്യമാണോയെന്ന് അറിയാൻ അസോസിയേഷനുമായി നേരിട്ട് ഫോൺ, വാട്സ്ആപ്പ് അല്ലെങ്കിൽ ഇമെയിൽ വഴി ബന്ധപ്പെടുക. ബ്രോക്കർമാർ വേണ്ട.</p>" +
          "<p class=\"en-sub\">Availability changes often. Call or WhatsApp directly between 9:00 AM and 6:00 PM IST. No brokers, please.</p>" +
          actions() + "</div>";
        return;
      }
      el.innerHTML = (v.asOf ? '<p class="lead">വിവരങ്ങൾ പുതുക്കിയ തീയതി / As of ' + esc(v.asOf) + "</p>" : "") +
        '<div class="grid fit">' + items.map(function (i) {
          var badge = i.type === "sale" ? "വിൽപ്പനയ്ക്ക് / Sale" : "വാടകയ്ക്ക് / Rent";
          return '<article class="card"><span class="pill">' + esc(badge) + "</span><h3>" + esc(i.title || "Property") + "</h3>" +
            '<ul class="checks mt-12">' +
            (i.area ? "<li>വിസ്തീർണ്ണം / Area: " + esc(i.area) + "</li>" : "") +
            (i.details ? "<li>" + esc(i.details) + "</li>" : "") +
            (i.price ? "<li>" + esc(i.price) + "</li>" : "") +
            (i.note ? "<li>" + esc(i.note) + "</li>" : "") +
            "</ul></article>";
        }).join("") + "</div>" + actions();
    },
    articles: function (el) {
      var list = DATA.articles || [];
      if (!list.length) {
        el.innerHTML = '<div class="card"><h3>ലേഖനങ്ങളും സാഹിത്യസൃഷ്ടികളും ഉടൻ ' + en("Member articles coming soon") + "</h3>" +
          "<p>പുളിമൂട് റസിഡന്‍സ് അസോസിയേഷനിലെ അംഗങ്ങൾ എഴുതുന്ന ലേഖനങ്ങൾ, കഥകൾ, കവിതകൾ, ഓർമ്മക്കുറിപ്പുകൾ എന്നിവ ഇവിടെ പ്രസിദ്ധീകരിക്കുന്നതാണ്. പ്രസിദ്ധീകരിക്കുന്ന എല്ലാ സൃഷ്ടികളുടെയും പകർപ്പവകാശം അസോസിയേഷനിൽ നിക്ഷിപ്തമായിരിക്കും.</p>" +
          '<p class="en-sub">Contributions from members will appear here soon. Copyright rests with Pulimoodu Residents Association.</p>' +
          '<p class="mt-12"><a class="btn alt" href="mailto:' + esc(C.email) + '">രചനകൾ അയക്കാൻ / Submit via email</a></p></div>';
        return;
      }
      el.innerHTML = '<div class="stack">' + list.map(function (a) {
        return '<article class="card prose"><div class="pills">' +
          (a.category ? '<span class="pill">' + esc(a.category) + "</span>" : "") +
          (a.date ? '<span class="pill">' + esc(a.date) + "</span>" : "") +
          "</div><h3>" + esc(a.title) + "</h3>" +
          (a.author ? '<p class="byline">എഴുത്തുകാരൻ / Author: ' + esc(a.author) + "</p>" : "") +
          (a.summary ? "<p>" + esc(a.summary) + "</p>" : "") +
          (a.body ? "<p class=\"mt-12\">" + esc(a.body) + "</p>" : "") +
          '<p class="copyright-line">© ' + esc(SITE.name) + "</p></article>";
      }).join("") + "</div>";
    },
    "office-bearers": function (el) {
      var list = DATA.officeBearers || [];
      if (!list.length) {
        el.innerHTML = '<div class="card"><h3>ഭാരവാഹികളുടെ പട്ടിക ഉടൻ ചേർക്കും ' + en("Office bearers — placeholder") + "</h3>" +
          "<p>അസോസിയേഷന്റെ അംഗീകാരത്തിന് ശേഷം പ്രസിഡന്റ്, സെക്രട്ടറി, ട്രഷറർ തുടങ്ങിയ ഭാരവാഹികളുടെ വിവരങ്ങൾ ഇവിടെ പ്രസിദ്ധീകരിക്കുന്നതാണ്.</p></div>";
        return;
      }
      el.innerHTML = '<ul class="list">' + list.map(function (p) {
        return "<li><span><b>" + esc(p.role) + "</b>" + (p.roleEn ? " <small>(" + esc(p.roleEn) + ")</small>" : "") + "</span><span>" + esc(p.name) + "</span></li>";
      }).join("") + "</ul>";
    },
    notices: function (el) {
      var list = DATA.notices || [];
      var limit = parseInt(el.getAttribute("data-limit"), 10) || 99;
      if (!list.length && el.hasAttribute("data-hide-empty")) {
        var sec = el.closest("section");
        if (sec) sec.parentNode.removeChild(sec);
        return;
      }
      if (!list.length) {
        el.innerHTML = '<div class="card"><h3>നിലവിൽ അറിയിപ്പുകൾ ഇല്ല ' + en("No current notices") + "</h3>" +
          "<p>താമസക്കാർക്കും സന്ദർശകർക്കുമുള്ള അറിയിപ്പുകളും പരിപാടി വിവരങ്ങളും ഇവിടെ പ്രസിദ്ധീകരിക്കും.</p></div>";
        return;
      }
      el.innerHTML = '<ul class="list">' + list.slice(0, limit).map(function (n) {
        var url = n.link ? safe(n.link) : "";
        var linkHtml = url && url !== "#" ? ' <small>(<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(n.linkLabel || n.link) + "</a>)</small>" : "";
        var bodyHtml = n.text ? "<br><small>" + esc(n.text).replace(/\n/g, "<br>") + "</small>" : "";
        return "<li><span><b>" + esc(n.title) + "</b>" + linkHtml + bodyHtml + "</span><small>" + esc(n.date) + "</small></li>";
      }).join("") + "</ul>";
    },
    faq: function (el) {
      el.className = "faq";
      el.innerHTML = (DATA.faq || []).map(function (f) {
        return "<details><summary>" + esc(f.q) + (f.qEn ? '<span class="en-sub">' + esc(f.qEn) + "</span>" : "") +
          '</summary><div class="ans"><p>' + esc(f.a) + "</p>" + (f.aEn ? '<p class="en-sub">' + esc(f.aEn) + "</p>" : "") + "</div></details>";
      }).join("");
    },
    "call-actions": function (el) { el.innerHTML = actions(); },
    "map-link": function (el) {
      el.innerHTML = '<p class="mt-16"><a class="btn alt" href="' + esc(safe(C.mapUrl)) + '" target="_blank" rel="noopener noreferrer">Google Maps-ൽ തുറക്കുക ↗</a></p>';
    },
    "call-strip": function (el) {
      el.innerHTML = '<div class="callstrip"><div><h2>സ്ഥലം വാങ്ങാനോ വീട് വാടകയ്ക്കെടുക്കാനോ?' +
        '<span class="en-strip">Looking to buy land or rent a house in Pulimoodu?</span></h2>' +
        "<p>ദയവായി നേരിട്ട് വിളിക്കുകയോ വാട്സ്ആപ്പ് ചെയ്യുകയോ ചെയ്യുക. ബ്രോക്കർമാർ വേണ്ട. (" + esc(C.officeHours) + ")</p></div>" + actions() + "</div>";
    },
    contact: function (el) {
      el.className = "grid fit";
      el.innerHTML =
        '<div class="card"><h3>വിലാസം ' + en("Address") + "</h3><p>" + (C.addressLines || []).map(esc).join("<br>") + "</p>" +
        '<p class="mt-12"><a href="' + esc(safe(C.mapUrl)) + '" target="_blank" rel="noopener noreferrer">Google Maps-ൽ കാണുക ↗</a></p></div>' +
        '<div class="card"><h3>ഫോണും വാട്സ്ആപ്പും ' + en("Call or WhatsApp") + '</h3><p>ഫോൺ: <a href="tel:' + esc(telClean(C.phoneTel)) + '">' + esc(C.phoneDisplay) + "</a></p>" +
        "<p>സമയം: " + esc(C.officeHoursMl || C.officeHours) + "</p>" +
        '<p class="en-sub">Overseas callers: dial +91 94000 40101 (IST, UTC+5:30).</p>' + actions() + "</div>" +
        '<div class="card"><h3>ഇമെയിൽ ' + en("Email") + '</h3><p><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></p>" +
        "<p>പൊതു അന്വേഷണങ്ങൾക്കും അംഗങ്ങളുടെ ലേഖനങ്ങൾ അയക്കുന്നതിനും ഇമെയിൽ ഉപയോഗിക്കാം.</p>" +
        '<p class="en-sub">For general enquiries and member article submissions.</p></div>';
    }
  };

  function renderAll() {
    var nodes = doc.querySelectorAll("[data-render]");
    for (var i = 0; i < nodes.length; i++) {
      var fn = RENDERERS[nodes[i].getAttribute("data-render")];
      if (fn) fn(nodes[i]);
    }
  }

  buildHeader();
  buildFooter();
  renderAll();
  initLightbox();
})();
