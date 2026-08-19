/* =============================================================================
   Sunday School — page renderer
   -----------------------------------------------------------------------------
   You should not need to edit this file. Every word, date, link and color on
   the site lives in content.js.

   This file just takes what's in content.js and draws the pages with it.
   ============================================================================= */

(function () {
  "use strict";

  var C = (typeof CONTENT !== "undefined") ? CONTENT : null;

  /* If content.js has a typo, show a plain-English message instead of a blank
     page. This is the single most likely thing to go wrong when editing. */
  if (!C) {
    document.body.innerHTML =
      '<div style="font-family:system-ui,sans-serif;max-width:640px;margin:60px auto;' +
      'padding:28px;border:2px solid #e74c3c;border-radius:14px;background:#ffeaea;' +
      'color:#2d3436;line-height:1.65">' +
      '<h1 style="font-size:1.35rem;margin-bottom:12px">content.js could not be read</h1>' +
      '<p>There is almost certainly a small typo in <b>content.js</b> — usually a ' +
      'missing comma, a missing quote mark, or a missing curly brace.</p>' +
      '<p style="margin-top:12px">Press <b>F12</b>, click the <b>Console</b> tab, and ' +
      'reload. It will name the exact line number of the problem.</p></div>';
    return;
  }

  var SITE       = C.site || {};
  var GROUPS     = C.groups || [];
  var CATEGORIES = C.categories || {};
  var POSTS      = C.posts || [];
  var ANNS       = C.announcements || [];

  /* How each post type is labelled and iconed. */
  var TYPES = {
    general:      { label: "General",        icon: "📄", badge: false },
    announcement: { label: "Announcement",   icon: "📢", badge: true  },
    worksheet:    { label: "Worksheet Link", icon: "📄", badge: true  },
    memory_verse: { label: "Memory Verse",   icon: "📘", badge: true  }
  };

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ===========================================================================
     Small helpers
     =========================================================================== */

  /* Make text safe to drop into HTML, so an & or < in a post can't break the page. */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Same, but turns the Enter key into a real line break. */
  function escLines(s) {
    return esc(s).replace(/\r?\n/g, "<br>");
  }

  /* Shorten to n words for the preview cards on the home page. */
  function trim(s, n) {
    var w = String(s == null ? "" : s).trim().split(/\s+/);
    return esc(w.length <= n ? String(s) : w.slice(0, n).join(" ") + "…");
  }

  /* "2026-08-23" -> "Aug 23, 2026". Parsed by hand so time zones can't shift it. */
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso == null ? "" : iso).trim());
    if (!m) return esc(iso);
    return MONTHS[Number(m[2]) - 1] + " " + Number(m[3]) + ", " + m[1];
  }

  /* Newest first. ISO dates sort correctly as plain text. */
  function newestFirst(a, b) {
    return String(b.date || "").localeCompare(String(a.date || ""));
  }

  function typeOf(post) {
    return TYPES[post.type] || TYPES.general;
  }

  function findGroup(slug) {
    for (var i = 0; i < GROUPS.length; i++) {
      if (GROUPS[i].slug === slug) return GROUPS[i];
    }
    return null;
  }

  function groupUrl(g) {
    return g.page || (g.slug + ".html");
  }

  function categoryUrl(key) {
    return (CATEGORIES[key] && CATEGORIES[key].page) || (key + ".html");
  }

  /* Which file are we looking at right now? Used to underline the current tab. */
  var HERE = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  function current(href) {
    return href.toLowerCase() === HERE ? ' aria-current="page"' : "";
  }

  /* ===========================================================================
     Shared pieces: the top bar and the footer
     =========================================================================== */

  function navHTML() {
    var tabs = GROUPS.map(function (g) {
      var href = groupUrl(g);
      return '<a href="' + esc(href) + '" class="nav-link nav-tab"' + current(href) +
             ' style="--tab-color: ' + esc(g.color) + ';">' + esc(g.name) + '</a>';
    });

    Object.keys(CATEGORIES).forEach(function (key) {
      var cat = CATEGORIES[key];
      var href = categoryUrl(key);
      tabs.push('<a href="' + esc(href) + '" class="nav-link nav-tab"' + current(href) +
                ' style="--tab-color: ' + esc(cat.color) + ';">' + esc(cat.label) + '</a>');
    });

    return '' +
      '<nav class="navbar">' +
        '<div class="nav-container">' +
          '<a href="index.html" class="nav-logo">' +
            '<span class="logo-icon">☀</span>' +
            '<span class="logo-text">' + esc(SITE.name || "Sunday School") + '</span>' +
          '</a>' +
          '<button class="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
          '<div class="nav-links">' +
            '<a href="index.html" class="nav-link"' + current("index.html") + '>Home</a>' +
            tabs.join("") +
          '</div>' +
        '</div>' +
      '</nav>';
  }

  function footerHTML(accent) {
    return '' +
      '<div class="wave-divider">' +
        '<svg viewBox="0 0 1200 120" preserveAspectRatio="none">' +
          '<path d="M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60 L1200,120 L0,120 Z" ' +
          'fill="' + esc(accent) + '" opacity="0.15"></path>' +
        '</svg>' +
      '</div>' +
      '<footer class="footer">' +
        '<div class="container">' +
          '<p class="footer-text">' + esc(SITE.footerText || "") + '</p>' +
        '</div>' +
      '</footer>';
  }

  /* ===========================================================================
     Reusable card pieces
     =========================================================================== */

  function badgeHTML(post) {
    var t = typeOf(post);
    if (!t.badge) return "";
    return '<span class="post-badge badge-' + esc(post.type) + '">' +
             t.icon + " " + esc(t.label) +
           '</span>';
  }

  function worksheetButtonHTML(post, color) {
    if (!post.link) return "";
    return '<a href="' + esc(post.link) + '" target="_blank" rel="noopener" ' +
           'class="btn btn-worksheet" style="--btn-color: ' + esc(color) + ';">' +
           '📄 Open Worksheet</a>';
  }

  /* A full-size card in the main column of an age group page. */
  function postCardHTML(post, group) {
    var header = badgeHTML(post);
    return '' +
      '<div class="post-card' + (post.pinned ? " post-pinned" : "") +
        '" style="--card-color: ' + esc(group.color) + ';">' +
        (post.pinned ? '<div class="pin-badge">📌 Pinned</div>' : "") +
        (header ? '<div class="post-card-header">' + header + '</div>' : "") +
        '<h3 class="post-title">' + esc(post.title) + '</h3>' +
        (post.body ? '<p class="post-body">' + escLines(post.body) + '</p>' : "") +
        worksheetButtonHTML(post, group.color) +
        '<div class="post-meta"><span>' + fmtDate(post.date) + '</span></div>' +
      '</div>';
  }

  /* A condensed entry in the Pinned panel on the side. */
  function pinnedItemHTML(post, group) {
    var t = typeOf(post);
    return '' +
      '<div class="pin-item pin-item--' + esc(post.type) + '">' +
        (t.badge ? '<span class="pin-item-type">' + t.icon + " " + esc(t.label) + '</span>' : "") +
        '<h4 class="pin-item-title">' + esc(post.title) + '</h4>' +
        (post.body ? '<p class="pin-item-body">' + trim(post.body, 24) + '</p>' : "") +
        (post.link
          ? '<a href="' + esc(post.link) + '" target="_blank" rel="noopener" ' +
            'class="pin-item-link" style="--btn-color: ' + esc(group.color) + ';">' +
            '📄 Open Worksheet</a>'
          : "") +
        '<div class="pin-item-meta">' + fmtDate(post.date) + '</div>' +
      '</div>';
  }

  function emptyStateHTML(icon, heading, note) {
    return '' +
      '<div class="empty-state">' +
        '<div class="empty-icon">' + icon + '</div>' +
        '<h2>' + esc(heading) + '</h2>' +
        '<p>' + esc(note) + '</p>' +
      '</div>';
  }

  /* ===========================================================================
     Page: home
     =========================================================================== */

  function announcementHalfHTML(key) {
    var cat = CATEGORIES[key] || {};
    var items = ANNS.filter(function (a) { return a.category === key; })
                    .sort(newestFirst)
                    .slice(0, 5);

    var body = items.length
      ? items.map(function (a) {
          return '<div class="announcement-item">' +
                   '<h4>' + esc(a.title) + '</h4>' +
                   (a.body ? '<p>' + trim(a.body, 25) + '</p>' : "") +
                   '<span class="announcement-date">' + fmtDate(a.date) + '</span>' +
                 '</div>';
        }).join("")
      : '<p class="announcement-empty">No ' + esc((cat.label || key).toLowerCase()) +
        ' announcements yet.</p>';

    return '' +
      '<div class="announcement-half">' +
        '<div class="announcement-half-header" style="--half-color: ' + esc(cat.color) + ';">' +
          '<span class="announcement-half-icon">' + (cat.icon || "") + '</span>' +
          '<h3>' + esc(cat.label || key) + '</h3>' +
        '</div>' +
        '<div class="announcement-half-body">' +
          body +
          '<a href="' + esc(categoryUrl(key)) + '" class="btn btn-small btn-primary" ' +
          'style="background: ' + esc(cat.color) + '; margin-top: 12px;">View All</a>' +
        '</div>' +
      '</div>';
  }

  function homeHTML() {
    var heroButtons = GROUPS.map(function (g) {
      return '<a href="' + esc(groupUrl(g)) + '" class="btn btn-hero" ' +
             'style="--btn-color: ' + esc(g.color) + ';">' + esc(g.name) + '</a>';
    }).join("");

    var halves = Object.keys(CATEGORIES).map(announcementHalfHTML).join("");

    /* The five newest posts from any class. */
    var latest = POSTS.slice().sort(newestFirst).slice(0, 5);

    var latestSection = "";
    if (latest.length) {
      latestSection = '' +
        '<section class="latest-section container">' +
          '<h2 class="section-title">Latest Updates</h2>' +
          '<div class="post-list">' +
            latest.map(function (post) {
              var group = findGroup(post.group) || { name: post.group, color: "#FF6B6B" };
              return '' +
                '<div class="post-card" style="--card-color: ' + esc(group.color) + ';">' +
                  '<div class="post-card-header">' +
                    badgeHTML(post) +
                    '<span class="post-group-tag" style="background: ' + esc(group.color) + ';">' +
                      esc(group.name) +
                    '</span>' +
                  '</div>' +
                  '<h3 class="post-title">' + esc(post.title) + '</h3>' +
                  (post.body ? '<p class="post-body">' + trim(post.body, 30) + '</p>' : "") +
                  worksheetButtonHTML(post, group.color) +
                  '<div class="post-meta"><span>' + fmtDate(post.date) + '</span></div>' +
                '</div>';
            }).join("") +
          '</div>' +
        '</section>';
    }

    return '' +
      '<section class="hero">' +
        '<div class="hero-content">' +
          '<h1 class="hero-title">' + esc(SITE.heroTitle || "") + '</h1>' +
          '<p class="hero-subtitle">' + esc(SITE.heroSubtitle || "") + '</p>' +
          '<div class="hero-buttons">' + heroButtons + '</div>' +
        '</div>' +
      '</section>' +
      '<section class="announcements-section container">' +
        '<h2 class="section-title">Announcements</h2>' +
        '<div class="announcements-split">' + halves + '</div>' +
      '</section>' +
      latestSection;
  }

  /* ===========================================================================
     Page: one age group
     =========================================================================== */

  function groupPageHTML(slug) {
    var group = findGroup(slug);
    if (!group) {
      return emptyStateHTML("🤔", "Class not found",
        'No group with the slug "' + slug + '" exists in content.js.');
    }

    var mine = POSTS.filter(function (p) { return p.group === slug; }).sort(newestFirst);

    var pinned = mine.filter(function (p) { return p.pinned; });
    /* Announcements sit at the top of the pinned panel; the rest keep newest-first. */
    pinned.sort(function (a, b) {
      return (a.type === "announcement" ? 0 : 1) - (b.type === "announcement" ? 0 : 1);
    });
    var regular = mine.filter(function (p) { return !p.pinned; });

    var header = '' +
      '<div class="group-header" style="--group-color: ' + esc(group.color) + ';">' +
        '<h1 class="group-title">' + esc(group.name) + '</h1>' +
        (group.description ? '<p class="group-description">' + escLines(group.description) + '</p>' : "") +
      '</div>';

    if (!mine.length) {
      return '<div class="container">' + header +
             emptyStateHTML("📚", "No posts yet!",
               "Check back soon for lessons, worksheets, and announcements.") +
             '</div>';
    }

    var sidebar = pinned.length
      ? '<aside class="pinned-sidebar">' +
          '<div class="pinned-panel" style="--group-color: ' + esc(group.color) + ';">' +
            '<div class="pinned-panel-header"><span class="pinned-panel-icon">📌</span> Pinned</div>' +
            pinned.map(function (p) { return pinnedItemHTML(p, group); }).join("") +
          '</div>' +
        '</aside>'
      : "";

    return '' +
      '<div class="container">' +
        header +
        '<div class="group-layout' + (pinned.length ? " has-pinned" : "") + '">' +
          sidebar +
          '<div class="post-list">' +
            regular.map(function (p) { return postCardHTML(p, group); }).join("") +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ===========================================================================
     Page: Music / General announcements
     =========================================================================== */

  function categoryPageHTML(key) {
    var cat = CATEGORIES[key] || {};
    var items = ANNS.filter(function (a) { return a.category === key; }).sort(newestFirst);

    var list = items.length
      ? items.map(function (a) {
          return '<div class="post-card" style="--card-color: ' + esc(cat.color) + ';">' +
                   '<h3 class="post-title">' + esc(a.title) + '</h3>' +
                   (a.body ? '<p class="post-body">' + escLines(a.body) + '</p>' : "") +
                   '<div class="post-meta"><span>' + fmtDate(a.date) + '</span></div>' +
                 '</div>';
        }).join("")
      : emptyStateHTML(cat.icon || "📣",
          "No " + (cat.label || key).toLowerCase() + " announcements yet",
          "Check back soon!");

    return '' +
      '<section class="group-header">' +
        '<h1 class="group-title" style="--group-color: ' + esc(cat.color) + ';">' +
          (cat.icon || "") + " " + esc(cat.pageTitle || cat.label || key) +
        '</h1>' +
      '</section>' +
      '<section class="container"><div class="post-list">' + list + '</div></section>';
  }

  /* ===========================================================================
     Put the page together
     =========================================================================== */

  function build() {
    var body    = document.body;
    var page    = body.getAttribute("data-page");
    var slug    = body.getAttribute("data-group");
    var catKey  = body.getAttribute("data-category");

    var inner  = "";
    var accent = "#FF6B6B";
    var title  = SITE.name || "Sunday School";

    if (page === "group") {
      var group = findGroup(slug);
      inner  = groupPageHTML(slug);
      accent = group ? group.color : accent;
      title  = (group ? group.name : slug) + " — " + (SITE.name || "Sunday School");

    } else if (page === "category") {
      var cat = CATEGORIES[catKey] || {};
      inner  = categoryPageHTML(catKey);
      accent = cat.color || accent;
      title  = (cat.pageTitle || catKey) + " — " + (SITE.name || "Sunday School");

    } else {
      inner = homeHTML();
      title = SITE.heroTitle || (SITE.name || "Sunday School");
    }

    document.title = title;

    body.innerHTML =
      navHTML() +
      '<main class="main-content" style="--color-primary: ' + esc(accent) + ';">' +
        inner +
      '</main>' +
      footerHTML(accent);

    /* The hamburger menu on phones. */
    var toggle = body.querySelector(".nav-toggle");
    var links  = body.querySelector(".nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("active");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    /* Gentle nudges in the console if content.js refers to something missing. */
    POSTS.forEach(function (p, i) {
      if (!findGroup(p.group)) {
        console.warn('content.js: post #' + (i + 1) + ' ("' + p.title +
                     '") has group "' + p.group + '", which is not in the groups list.');
      }
      if (!TYPES[p.type]) {
        console.warn('content.js: post #' + (i + 1) + ' ("' + p.title +
                     '") has an unknown type "' + p.type + '".');
      }
    });
    ANNS.forEach(function (a, i) {
      if (!CATEGORIES[a.category]) {
        console.warn('content.js: announcement #' + (i + 1) + ' ("' + a.title +
                     '") has an unknown category "' + a.category + '".');
      }
    });
  }

  build();
})();
