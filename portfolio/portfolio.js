/* Renderer for company-specific portfolio pages. Reads window.PORTFOLIO (see content/*.js). */
(function () {
  "use strict";
  var C = window.PORTFOLIO;
  if (!C) return;

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var ICON = {
    chevDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    chevRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    diamond: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 21L9 9M12 21l3-12"/></svg>',
    gift: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S10.5 3 8 4s.5 4 4 4zM12 8s1.5-5 4-4-.5 4-4 4z"/></svg>',
    briefcase: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 12.5h18M11 12.5v1.5h2v-1.5"/></svg>',
    coin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.4-.9-1.5-1.5-2.8-1.5-1.6 0-2.8.8-2.8 2.1 0 2.8 5.7 1.6 5.7 4.3 0 1.3-1.2 2.2-2.9 2.2-1.4 0-2.5-.6-2.9-1.6M12 6v1.7M12 16.3V18"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    pause: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    expand: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    play: '<svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8z"/></svg>',
  };

  // Wavy-line pattern for the header (generated so it scales crisply).
  function waveSVG() {
    var paths = "";
    for (var i = 0; i < 22; i++) {
      var y = 10 + i * 11, d = "M0 " + y;
      for (var x = 0; x <= 400; x += 20) {
        d += " Q" + (x + 10) + " " + (y + Math.sin((x + i * 13) / 37) * 9) + " " + (x + 20) + " " + y;
      }
      paths += '<path d="' + d + '"/>';
    }
    return '<svg viewBox="0 0 400 260" preserveAspectRatio="none" fill="none" stroke="var(--wave)" stroke-width="1.2">' + paths + "</svg>";
  }

  // Sparkline shapes for the achievement tiles (decorative).
  function lineViz(kind) {
    var pts = kind === "line-up"
      ? [[0, 70], [6, 70], [10, 22], [16, 16], [30, 13], [45, 10], [60, 8], [75, 5], [88, 3], [94, 3]]
      : [[0, 62], [12, 60], [22, 56], [30, 50], [38, 44], [46, 40], [54, 32], [62, 28], [70, 20], [80, 14], [94, 6]];
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1]; }).join(" ");
    var last = pts[pts.length - 1];
    return '<svg class="draw" viewBox="0 0 100 74" preserveAspectRatio="none"><path class="ln" vector-effect="non-scaling-stroke" d="' + d + '"/></svg>' +
      '<span class="end-dot" style="left:' + last[0] + '%;top:' + (last[1] / 74) * 100 + '%"></span>';
  }

  function vizFor(card) {
    if (card.chart === "bar") {
      return '<div class="bar-wrap"><div class="bar-note">' + esc(card.barNote || "") + '</div><div class="bar-track"><div class="bar-fill" data-to="' + (card.barTo || 0.7) + '"></div></div></div>';
    }
    if (card.chart === "columns") {
      return '<div class="cols">' + card.columns.map(function (c) {
        return '<div class="col"><span class="col-label">' + esc(c.label || "") + '</span><span class="col-bar" data-h="' + c.value + '"></span></div>';
      }).join("") + "</div>";
    }
    if (card.chart === "exits") {
      // Founder journey: a track that fills left to right and checks off each exit.
      var n = card.exits || 2, nodes = "";
      for (var k = 0; k < n; k++) {
        var at = Math.round(((k + 1) / n) * 100);
        nodes += '<span class="exit-node" style="left:' + at + '%;transition-delay:' + (0.3 + (1.1 * (k + 1)) / n) + 's"></span>';
      }
      return '<div class="exits"><span class="exit-start"></span><span class="exit-fill"></span>' + nodes + "</div>";
    }
    if (card.chart === "stars") {
      // Rating that climbs from `from` stars to `to` stars, one star at a time.
      var from = card.from || 1, to = card.to || 5, st = "";
      var star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.2l-5.8 3.2 1.2-6.5-4.8-4.5 6.5-.8z"/></svg>';
      for (var j = 1; j <= 5; j++) {
        var cls = j <= from ? "star on" : j <= to ? "star grow" : "star";
        st += '<span class="' + cls + '" style="transition-delay:' + (j <= from ? 0 : 0.3 + (j - from - 1) * 0.28) + 's">' + star + "</span>";
      }
      return '<div class="stars" role="img" aria-label="Rating rose from ' + from + ' to ' + to + ' stars">' + st + "</div>";
    }
    if (card.chart === "dots") return '<div class="exit-dots"><span></span><span></span></div>';
    return lineViz(card.chart);
  }

  function accordion(opts) {
    return (
      '<div class="acc' + (opts.open ? " is-open" : "") + (opts.cls ? " " + opts.cls : "") + '">' +
      '<button class="acc-head" type="button" aria-expanded="' + (opts.open ? "true" : "false") + '">' +
      '<div class="t"><div class="acc-title">' + opts.title + "</div>" + (opts.sub ? '<div class="acc-sub">' + opts.sub + "</div>" : "") + "</div>" +
      (opts.meta ? '<div class="acc-meta"><div class="m1">' + opts.meta + "</div>" + (opts.metaSub ? '<div class="m2">' + opts.metaSub + "</div>" : "") + "</div>" : "") +
      '<span class="chev">' + ICON.chevDown + "</span></button>" +
      '<div class="acc-body"><div class="acc-inner"><div class="acc-content">' + opts.body + "</div></div></div></div>"
    );
  }

  // ---------- build page ----------
  document.title = C.pageTitle;
  var now = new Date();
  var clock = now.getHours() % 12 || 12;
  clock += ":" + String(now.getMinutes()).padStart(2, "0");

  var v = C.intro.video;
  function fmtTime(t) { t = Math.max(0, Math.round(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); }
  var vcls = v.portrait ? " is-portrait" : "";
  var videoHTML = v.src
    ? '<div class="video' + vcls + ' vplayer is-idle" data-vplayer>' +
        '<video src="' + esc(v.src) + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : "") + ' playsinline preload="metadata" disablepictureinpicture controlslist="nodownload noplaybackrate">' +
          (v.captions ? '<track kind="captions" src="' + esc(v.captions) + '" srclang="en" label="English" default>' : "") + "</video>" +
        '<div class="vcap" aria-hidden="true"></div>' +
        '<button class="play" type="button" aria-label="Play video">' + ICON.play + "</button>" +
        '<div class="vbar"><button class="vbtn" type="button" data-vtoggle aria-label="Pause">' + ICON.pause + '</button>' +
        '<div class="vtrack" data-vseek><div class="vfill"></div></div><span class="vtime">0:00</span>' +
        (v.captions ? '<button class="vbtn vcc is-on" type="button" data-vcc aria-label="Turn captions off" aria-pressed="true">CC</button>' : "") +
        '<button class="vbtn" type="button" data-vfs aria-label="Full screen">' + ICON.expand + "</button></div></div>"
    : v.embedUrl
    ? '<div class="video' + vcls + '"><iframe src="' + esc(v.embedUrl) + '" title="' + esc(C.intro.title) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>'
    : '<div class="video' + vcls + '" role="img" aria-label="Video coming soon"><div class="play">' + ICON.play + '</div><span class="soon">Video coming soon</span></div>';

  var html = "";
  html += '<div class="stage"><div class="device-wrap" id="deviceWrap"><div class="device"><div class="island"></div><div class="screen" id="screen">';
  html += '<div class="statusbar"><span>' + clock + '</span><span class="sb-icons">' +
    '<svg width="18" height="12" viewBox="0 0 18 12" fill="#fff"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".4"/></svg>' +
    '<svg width="16" height="12" viewBox="0 0 16 12" fill="#fff"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.2 10.2 0 008 .4 10.2 10.2 0 00.8 3.3L2 4.6a8.5 8.5 0 016-2.4zm0 3.5c1.3 0 2.6.5 3.5 1.4l1.2-1.3A6.7 6.7 0 008 3.9a6.7 6.7 0 00-4.7 1.9l1.2 1.3c.9-.9 2.2-1.4 3.5-1.4zM8 9.2c-.6 0-1.2.3-1.6.7L8 11.6l1.6-1.7c-.4-.4-1-.7-1.6-.7z"/></svg>' +
    '<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="#fff" stroke-opacity=".4" fill="none"/><rect x="2" y="2" width="18" height="9" rx="2" fill="#fff"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="#fff" fill-opacity=".5"/></svg>' +
    "</span></div>";

  html += '<div class="scroller" id="scroller">';

  // Header
  html += '<nav class="topnav" aria-label="Top">' +
    '<img class="avatar" src="' + esc(C.photo) + '" alt="Nathan Hamilton">' +
    '<a class="pill-primary" href="' + C.resume.href + '" download="' + esc(C.resume.file) + '">' + esc(C.resume.label) + "</a>" +
    '<button class="pill-coach" type="button" data-open-ai><span class="orb" id="navOrb"></span>' + esc(C.aiPillLabel) + "</button>" +
    "</nav>";
  html += '<header class="app-header"><div class="waves"><div class="w-left">' + waveSVG() + '</div><div class="w-right">' + waveSVG() + "</div></div>";
  html += '<div class="greeting"><h1>' + esc(C.greeting) + "</h1>" + (C.mission ? '<p class="mission">' + esc(C.mission) + "</p>" : "") + '<div class="chips">' +
    C.pills.map(function (p) { return '<span class="chip">' + (ICON[p.icon] || "") + esc(p.text) + "</span>"; }).join("") +
    "</div></div></header>";

  // Sheet
  html += '<main class="sheet">';
  html += accordion({
    open: true,
    title: esc(C.intro.title),
    sub: esc(C.intro.subtitle),
    meta: esc(C.intro.meta),
    metaSub: esc(C.intro.metaSub),
    body: videoHTML + (v.caption ? '<p class="video-cap">' + esc(v.caption) + "</p>" : ""),
  });

  // Achievements
  var A = C.achievements;
  html += '<section class="sec" id="achievements"><div class="sec-head">' + (A.title ? "<h2>" + esc(A.title) + "</h2>" : "") +
    (A.link ? '<button class="sec-link" type="button" data-goto="' + A.link.target + '">' + esc(A.link.label) + ICON.chevRight + "</button>" : "") +
    '</div><div class="tiles">' +
    A.cards.map(function (c) {
      var flow = c.chart === "bar" || c.chart === "dots" || c.chart === "columns" || c.chart === "exits" || c.chart === "stars";
      return '<div class="tile reveal' + (c.wide ? " is-wide" : "") + '"><div class="label">' + esc(c.label) + '</div><div class="val">' + esc(c.value) +
        (c.sup ? "<sup>" + esc(c.sup) + "</sup>" : "") + (c.unit ? '<span class="unit"> ' + esc(c.unit) + "</span>" : "") + "</div>" +
        (c.sub ? '<div class="sub">' + esc(c.sub) + "</div>" : "") +
        '<div class="viz' + (flow ? " flow" : "") + '">' + vizFor(c) + "</div></div>";
    }).join("") + "</div></section>";

  // Skills
  html += '<section class="sec" id="skills"><div class="sec-head"><h2>' + esc(C.skills.title) + '</h2></div><div class="skills">' +
    C.skills.items.map(function (s) {
      return '<div class="skill reveal"><div class="name">' + esc(s.name) + "</div>" + (s.note ? '<div class="note">' + esc(s.note) + "</div>" : "") +
        '<div class="gauge" role="img" aria-label="' + esc(s.name) + '"><span class="marker" data-level="' + s.level + '"></span></div></div>';
    }).join("") + "</div></section>";

  // Experience
  html += '<section class="sec" id="experience"><div class="sec-head"><h2>' + esc(C.experience.title) + "</h2></div>";
  C.experience.roles.forEach(function (r) {
    var body = r.items
      ? '<ul class="bullets">' + r.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"
      : '<div class="subroles">' + r.sub.map(function (s) {
          return '<div class="subrole"><div class="h"><span>' + esc(s.title) + "</span><span>" + esc(s.years) + "</span></div><p>" + esc(s.desc) + "</p></div>";
        }).join("") + "</div>";
    html += accordion({
      title: esc(r.title),
      sub: (r.tag ? '<span class="role-tag">' + esc(r.tag) + "</span> " : "") + esc(r.org) + '<span class="dot"> · </span>' + esc(r.years),
      body: body,
    });
  });
  html += '<a class="row-card" href="' + C.resume.href + '" download="' + esc(C.resume.file) + '"><span class="row-icon">' + ICON.doc +
    '</span><span class="row-text"><div class="a">' + esc(C.resume.label) + '</div></span><span class="row-end">' + ICON.download + "</span></a>";
  html += "</section>";

  // Links
  html += '<section class="sec" id="links"><div class="sec-head"><h2>' + esc(C.links.title) + '</h2></div><div class="list-card">' +
    C.links.items.map(function (l) {
      var inner = '<span class="row-icon">' + (ICON[l.kind] || ICON.web) + "</span>";
      if (l.kind === "email") {
        return '<div class="list-row">' + inner + '<a class="row-text" href="' + esc(l.href) + '"><div class="a">' + esc(l.label) + '</div><div class="b">' + esc(l.value) + "</div></a>" +
          '<button class="copy-btn" type="button" data-copy="' + esc(l.value) + '">Copy</button></div>';
      }
      return '<a class="list-row" href="' + esc(l.href) + '" target="_blank" rel="noreferrer">' + inner +
        '<span class="row-text"><div class="a">' + esc(l.label) + '</div><div class="b">' + esc(l.value) + "</div></span>" +
        '<span class="row-end" aria-label="Opens in a new tab">' + ICON.external + "</span></a>";
    }).join("") + "</div></section>";

  html += '<p class="foot">' + esc(C.footer) + "</p>";
  html += "</main></div>"; // sheet, scroller

  // AI job fit sheet
  var J = C.jobFit;
  html += '<div class="ai-scrim" data-close-ai></div>' +
    '<section class="ai-panel" role="dialog" aria-modal="true" aria-label="' + esc(J.title) + '" aria-hidden="true">' +
    '<div class="ai-grab"></div><div class="ai-top"><span class="orb" id="aiOrb"></span><span class="ttl">' + esc(J.title) + '</span><button class="ai-close" type="button" data-close-ai aria-label="Close">' + ICON.close + "</button></div>" +
    '<div class="ai-body" id="aiBody"><p class="ai-intro">' + esc(J.intro) + "</p>" +
    '<div class="jd-card" id="jdCard"><div class="a">' + esc(J.jobLabel) + '</div><div class="b">' + esc(J.jobMeta) + '</div><div class="jd-text">' + esc(J.jd) + '</div><button class="jd-toggle" type="button" id="jdToggle">Show full description</button></div>' +
    '<button class="run-btn" type="button" id="runBtn">' + esc(J.runLabel) + "</button>" +
    (J.runNote ? '<p class="run-note" id="runNote">' + esc(J.runNote) + "</p>" : "") +
    '<ol class="steps" id="steps" hidden>' + J.steps.map(function (s) { return '<li class="step"><span class="ic"></span><span>' + esc(s) + "</span></li>"; }).join("") + "</ol>" +
    '<div class="msgs" id="msgs"></div></div>' +
    '<form class="ai-input" id="aiForm" hidden><input id="aiInput" type="text" autocomplete="off" placeholder="' + esc(J.followUpPlaceholder) + '" aria-label="' + esc(J.followUpPlaceholder) + '"><button type="submit" aria-label="Send">' + ICON.send + "</button></form>" +
    "</section>";

  html += "</div></div>"; // screen, device
  html += "</div></div>"; // device-wrap, stage

  var root = document.getElementById("root");
  root.innerHTML = html;

  // Scale the fixed-size phone canvas to fit the desktop viewport.
  var wrap = document.getElementById("deviceWrap");
  function fit() {
    var s = Math.min(1, (window.innerHeight - 32) / 880, (window.innerWidth - 32) / 430);
    wrap.style.setProperty("--s", s.toFixed(3));
  }
  fit();
  window.addEventListener("resize", fit);

  var screen = document.getElementById("screen");
  var scroller = document.getElementById("scroller");

  // ---------- accordions ----------
  root.addEventListener("click", function (e) {
    var head = e.target.closest(".acc-head");
    if (head) {
      var acc = head.parentElement;
      var open = acc.classList.toggle("is-open");
      head.setAttribute("aria-expanded", open ? "true" : "false");
      return;
    }
    var go = e.target.closest("[data-goto]");
    if (go) {
      var target = document.getElementById(go.getAttribute("data-goto"));
      if (target) scroller.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
      return;
    }
    var cp = e.target.closest("[data-copy]");
    if (cp) {
      var val = cp.getAttribute("data-copy");
      (navigator.clipboard ? navigator.clipboard.writeText(val) : Promise.reject()).then(
        function () { cp.textContent = "Copied"; setTimeout(function () { cp.textContent = "Copy"; }, 1600); },
        function () { window.location.href = "mailto:" + val; }
      );
      return;
    }
    if (e.target.closest("[data-open-ai]")) openAI();
    if (e.target.closest("[data-close-ai]")) closeAI();
  });

  // ---------- self-hosted video player ----------
  root.querySelectorAll("[data-vplayer]").forEach(function (box) {
    var vid = box.querySelector("video"), fill = box.querySelector(".vfill"), time = box.querySelector(".vtime");
    var tog = box.querySelector("[data-vtoggle]");
    function sync() {
      var playing = !vid.paused && !vid.ended;
      box.classList.toggle("is-playing", playing);
      tog.innerHTML = playing ? ICON.pause : ICON.play;
      tog.setAttribute("aria-label", playing ? "Pause" : "Play");
    }
    function toggle() { if (vid.paused || vid.ended) { box.classList.remove("is-idle"); vid.play(); } else vid.pause(); }
    box.querySelector(".play").addEventListener("click", toggle);
    vid.addEventListener("click", toggle);
    tog.addEventListener("click", toggle);
    ["play", "pause", "ended"].forEach(function (ev) { vid.addEventListener(ev, sync); });
    vid.addEventListener("loadedmetadata", function () { time.textContent = fmtTime(vid.duration); });
    vid.addEventListener("timeupdate", function () {
      if (vid.duration) fill.style.width = (vid.currentTime / vid.duration) * 100 + "%";
      time.textContent = fmtTime(vid.duration - vid.currentTime);
    });
    box.querySelector("[data-vseek]").addEventListener("click", function (e) {
      var r = this.getBoundingClientRect();
      if (vid.duration) vid.currentTime = ((e.clientX - r.left) / r.width) * vid.duration;
    });
    // Captions: read cues from the track and draw them in our own overlay so they sit above the control bar.
    var cc = box.querySelector("[data-vcc]"), capEl = box.querySelector(".vcap"), capsOn = true;
    if (cc && vid.textTracks.length) {
      var tr = vid.textTracks[0];
      tr.mode = "hidden";
      var drawCap = function () {
        var c = tr.activeCues && tr.activeCues[0];
        capEl.textContent = capsOn && c ? c.text : "";
        capEl.classList.toggle("has-text", !!capEl.textContent);
      };
      tr.addEventListener("cuechange", drawCap);
      cc.addEventListener("click", function () {
        capsOn = !capsOn;
        cc.classList.toggle("is-on", capsOn);
        cc.setAttribute("aria-pressed", capsOn ? "true" : "false");
        cc.setAttribute("aria-label", capsOn ? "Turn captions off" : "Turn captions on");
        drawCap();
      });
    }
    box.querySelector("[data-vfs]").addEventListener("click", function () {
      if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
      else if (box.requestFullscreen) box.requestFullscreen();
    });
  });

  // ---------- on-load / in-view animations ----------
  function activate(el) {
    el.classList.add("in-view");
    el.querySelectorAll(".marker").forEach(function (m) { m.style.left = parseFloat(m.getAttribute("data-level")) * 100 + "%"; });
    el.querySelectorAll(".col-bar").forEach(function (b) { b.style.height = Math.max(0.04, parseFloat(b.getAttribute("data-h"))) * 100 + "%"; });
    el.querySelectorAll(".bar-fill").forEach(function (b) { b.style.width = parseFloat(b.getAttribute("data-to")) * 100 + "%"; });
  }
  var reveals = root.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { activate(en.target); io.unobserve(en.target); }
      });
    }, { root: scroller, threshold: 0.25 });
    // Wait for the phone frame to dissolve in before anything animates.
    setTimeout(function () { reveals.forEach(function (r) { io.observe(r); }); }, 650);
  } else {
    reveals.forEach(activate);
  }

  // ---------- AI job fit ----------
  var panel = root.querySelector(".ai-panel");
  var runBtn = document.getElementById("runBtn");
  var stepsEl = document.getElementById("steps");
  var msgsEl = document.getElementById("msgs");
  var aiBody = document.getElementById("aiBody");
  var form = document.getElementById("aiForm");
  var input = document.getElementById("aiInput");
  var orbs = [document.getElementById("navOrb"), document.getElementById("aiOrb")];
  var history = [];
  var busy = false;
  var lastFocus = null;

  function openAI() {
    lastFocus = document.activeElement;
    screen.classList.add("ai-open");
    panel.setAttribute("aria-hidden", "false");
    setTimeout(function () { (form.hidden ? runBtn : input).focus({ preventScroll: true }); }, 350);
  }
  function closeAI() {
    screen.classList.remove("ai-open");
    panel.setAttribute("aria-hidden", "true");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && screen.classList.contains("ai-open")) closeAI(); });

  document.getElementById("jdToggle").addEventListener("click", function () {
    var card = document.getElementById("jdCard");
    var ex = card.classList.toggle("is-expanded");
    this.textContent = ex ? "Show less" : "Show full description";
  });

  function setThinking(on) { orbs.forEach(function (o) { o.classList.toggle("is-thinking", on); }); }
  function scrollAI() { aiBody.scrollTop = aiBody.scrollHeight; }
  // Small markdown renderer (headings, bold, italics, links, lists, paragraphs) for the assistant's replies.
  function inline(t) {
    return esc(t)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+|mailto:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  }
  function md(text) {
    var out = "", list = null, para = [];
    function flushPara() { if (para.length) { out += "<p>" + inline(para.join(" ")) + "</p>"; para = []; } }
    function flushList() { if (list) { out += "</" + list + ">"; list = null; } }
    text.split("\n").forEach(function (raw) {
      var line = raw.trim(), m;
      if (!line) { flushPara(); flushList(); return; }
      if ((m = line.match(/^(#{1,4})\s+(.*)$/))) { flushPara(); flushList(); out += "<h3>" + inline(m[2]) + "</h3>"; return; }
      if (/^(-{3,}|\*{3,})$/.test(line)) { flushPara(); flushList(); return; }
      if ((m = line.match(/^[-*•]\s+(.*)$/)) || (m = line.match(/^\d+[.)]\s+(.*)$/))) {
        flushPara();
        var type = /^\d/.test(line) ? "ol" : "ul";
        if (list !== type) { flushList(); out += "<" + type + ">"; list = type; }
        out += "<li>" + inline(m[1]) + "</li>";
        return;
      }
      flushList();
      para.push(line);
    });
    flushPara(); flushList();
    return out;
  }

  // Progress steps: advance on a timer until the first text arrives, then finish them.
  var stepTimer = null;
  function startSteps() {
    var items = stepsEl.querySelectorAll(".step");
    stepsEl.hidden = false;
    var i = 0;
    items.forEach(function (s) { s.className = "step"; });
    items[0].classList.add("is-active");
    stepTimer = setInterval(function () {
      if (i >= items.length - 2) return; // hold on "Matching..." until text streams
      items[i].className = "step is-done";
      i++;
      items[i].className = "step is-active";
    }, 1400);
    return function (phase) {
      clearInterval(stepTimer);
      if (phase === "writing") {
        items.forEach(function (s, k) { s.className = k < items.length - 1 ? "step is-done" : "step is-active"; });
      } else if (phase === "done") {
        items.forEach(function (s) { s.className = "step is-done"; });
      } else {
        items.forEach(function (s) { if (!s.classList.contains("is-done")) s.className = "step"; });
      }
    };
  }

  async function ask(userText, displayText, withSteps) {
    if (busy) return;
    busy = true;
    setThinking(true);
    form.querySelector("button").disabled = true;
    runBtn.disabled = true;

    var user = { role: "user", content: userText };
    if (displayText) {
      var u = document.createElement("div");
      u.className = "msg-user";
      u.textContent = displayText;
      msgsEl.appendChild(u);
    }
    var out = document.createElement("div");
    out.className = "msg-ai";
    out.innerHTML = '<span class="cursor"></span>';
    msgsEl.appendChild(out);
    scrollAI();

    var finishSteps = withSteps ? startSteps() : function () {};
    var text = "";
    var started = false;
    var raf = null;
    function paint() {
      raf = null;
      var nearBottom = aiBody.scrollHeight - aiBody.scrollTop - aiBody.clientHeight < 80;
      out.innerHTML = md(text) + (busy ? '<span class="cursor"></span>' : "");
      if (nearBottom) scrollAI();
    }

    try {
      var res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.concat([user]) }),
      });
      if (!res.ok || !res.body) throw new Error(res.statusText || "Request failed");
      var reader = res.body.getReader();
      var decoder = new TextDecoder();
      var buf = "";
      var failed = false;
      while (true) {
        var r = await reader.read();
        if (r.done) break;
        buf += decoder.decode(r.value, { stream: true });
        var lines = buf.split("\n");
        buf = lines.pop() || "";
        lines.forEach(function (line) {
          if (line.indexOf("data: ") !== 0) return;
          try {
            var data = JSON.parse(line.slice(6));
            if (data.type === "text" && data.text) {
              if (!started) { started = true; finishSteps("writing"); }
              text += data.text;
              if (!raf) raf = requestAnimationFrame(paint);
            } else if (data.type === "error") {
              failed = true;
            }
          } catch (_) {}
        });
      }
      if (failed && !text) throw new Error("stream error");
      history.push(user, { role: "assistant", content: text });
      busy = false;
      finishSteps("done");
      paint();
      runBtn.hidden = true;
      var rn = document.getElementById("runNote"); if (rn) rn.hidden = true;
      form.hidden = false;
    } catch (err) {
      busy = false;
      finishSteps("error");
      out.className = "msg-err";
      out.textContent = "Sorry, I couldn't reach the assistant. Please try again in a moment.";
      runBtn.disabled = false;
    } finally {
      busy = false;
      setThinking(false);
      form.querySelector("button").disabled = false;
      scrollAI();
    }
  }

  runBtn.addEventListener("click", function () {
    ask("Analyze Nathan's fit for this role. Here is the job description:\n\n" + J.jd, null, true);
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) return;
    input.value = "";
    ask(t, t, false);
  });
})();
