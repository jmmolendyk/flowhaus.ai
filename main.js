/* Flowhaus.ai — site behavior */
(function () {
  "use strict";

  // ---- Settings you edit -------------------------------------------------
  var CALENDLY_URL = "https://calendly.com/johnmolendyk/1-1";
  var LINKEDIN_URL = "https://www.linkedin.com/in/johnmolendyk";
  // -----------------------------------------------------------------------

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $("#year").textContent = new Date().getFullYear();

  // LinkedIn link: hide until configured
  var li = $("#linkedin");
  if (LINKEDIN_URL) { li.href = LINKEDIN_URL; } else { li.parentNode.hidden = true; }

  // Mobile nav
  var toggle = $(".nav-toggle"), nav = $("#nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });


  // ---- Interactive exploration (homepage) -------------------------------
  (function () {
    var root = $("#explore");
    if (!root) return;
    var tabs = $$('[role="tab"]', root), panels = $$('[role="tabpanel"]', root);
    var holder = $(".explore-panels", root);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var current = 0;

    // Fill article cards from the Insights data so titles, summaries and dates stay in one place.
    $$(".explore-resources li[data-slug]", root).forEach(function (li) {
      var c = window.FlowhausInsightCard && window.FlowhausInsightCard(li.getAttribute("data-slug"));
      if (c) { li.textContent = ""; li.appendChild(c); }
    });

    function show(i, focus, animate) {
      tabs.forEach(function (t, n) {
        t.setAttribute("aria-selected", String(n === i));
        t.tabIndex = n === i ? 0 : -1;
      });
      panels.forEach(function (p, n) { p.hidden = n !== i; });
      var p = panels[i];
      if (animate && !reduce) {
        p.classList.add("is-entering");
        void p.offsetHeight;
        p.classList.remove("is-entering");
      }
      current = i;
      if (focus) tabs[i].focus();
    }

    // Keep the content area one height so switching topics does not move the page.
    function fixHeight() {
      holder.style.minHeight = "";
      var max = 0;
      panels.forEach(function (p) {
        var was = p.hidden; p.hidden = false;
        max = Math.max(max, p.offsetHeight);
        p.hidden = was;
      });
      var cs = getComputedStyle(holder);
      holder.style.minHeight = (max + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth)) + "px";
    }

    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(i, false, true); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length, k = e.key, to = null;
        if (k === "ArrowDown" || k === "ArrowRight") to = (current + 1) % n;
        else if (k === "ArrowUp" || k === "ArrowLeft") to = (current - 1 + n) % n;
        else if (k === "Home") to = 0;
        else if (k === "End") to = n - 1;
        if (to !== null) { e.preventDefault(); show(to, true, true); }
      });
    });

    root.classList.add("is-ready");
    show(0, false, false);
    fixHeight();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fixHeight);
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(fixHeight, 120); });
  })();

  // ---- Calendly ----------------------------------------------------------
  var calendlyLoaded = false;
  function loadCalendly(cb) {
    if (calendlyLoaded) return cb();
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(css);
    var s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    s.onload = function () { calendlyLoaded = true; cb(); };
    document.head.appendChild(s);
  }

  function openBooking(e) {
    if (!CALENDLY_URL) return; // fall back to the in-page anchor
    e.preventDefault();
    loadCalendly(function () {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    });
  }
  $$("[data-book], [data-book-popup]").forEach(function (el) {
    el.addEventListener("click", openBooking);
  });

  var inline = $("#calendly-inline");
  if (CALENDLY_URL && inline) {
    inline.hidden = false;
    var fb = $("#calendly-fallback");
    fb.hidden = false;
    $("a", fb).href = CALENDLY_URL;
    // Inline embed loads when the contact section nears the viewport
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        io.disconnect();
        loadCalendly(function () {
          window.Calendly.initInlineWidget({ url: CALENDLY_URL, parentElement: inline });
        });
      }
    }, { rootMargin: "300px" }) : null;
    if (io) io.observe(inline);
  }

  // ---- Selected work (hidden until cases exist) --------------------------
  var cases = Array.isArray(window.FLOWHAUS_CASES) ? window.FLOWHAUS_CASES : [];
  var workSection = $("#work");
  var modal = $("#case-modal"), modalContent = $("#case-modal-content");
  var lastTrigger = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function logoImg(c) {
    var img = document.createElement("img");
    img.src = c.logo;
    img.alt = c.org;
    img.className = "case-logo";
    if (c.logoHeight) img.style.height = c.logoHeight + "px";
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }
  function tagList(tags) {
    var wrap = el("div", "tags");
    (tags || []).forEach(function (t) { wrap.appendChild(el("span", "tag", t)); });
    return wrap;
  }

  if (cases.length) {
    var groupsEl = $("#case-groups");
    var groups = [], byName = {};
    cases.forEach(function (c, i) {
      var g = c.group || "Prior professional experience, before Flowhaus.ai";
      if (!byName[g]) { byName[g] = { name: g, items: [] }; groups.push(byName[g]); }
      byName[g].items.push([c, i]);
    });
    groups.forEach(function (g) {
      var gh = el("h3", "work-group", g.name);
      gh.id = "wg-" + groups.indexOf(g);
      var grid = el("div", "case-grid");
      grid.setAttribute("role", "group");
      grid.setAttribute("aria-labelledby", gh.id);
      groupsEl.appendChild(gh);
      groupsEl.appendChild(grid);
      g.items.forEach(function (pair) {
        var c = pair[0], i = pair[1];
        var card = el("button", "case-card");
        card.type = "button";
        card.setAttribute("aria-haspopup", "dialog");
        if (c.org) {
          var head = el("div", "case-head");
          if (c.logo) head.appendChild(logoImg(c));
          else head.appendChild(el("span", "case-org", c.org));
          if (c.period) head.appendChild(el("span", "case-period", c.period));
          card.appendChild(head);
        }
        if (c.category) card.appendChild(el("span", "case-cat", c.category));
        card.appendChild(el("h3", "", c.title));
        card.appendChild(el("p", "", c.summary));
        if (c.metric) {
          var mt = el("div", "case-metric");
          mt.appendChild(el("strong", "", c.metric.value));
          mt.appendChild(el("span", "", c.metric.label));
          card.appendChild(mt);
        }
        if (c.tags && c.tags.length) card.appendChild(tagList(c.tags));
        card.appendChild(el("span", "more", "Read the details \u2192"));
        card.addEventListener("click", function () { openCase(i, card); });
        grid.appendChild(card);
      });
    });
    workSection.hidden = false;
    $$('[data-needs="work"]').forEach(function (n) { n.hidden = false; });
  }

  function openCase(i, trigger) {
    var c = cases[i];
    lastTrigger = trigger;
    modalContent.textContent = "";
    var h = el("h3", "", c.title);
    h.id = "case-modal-title";
    modalContent.appendChild(h);
    modalContent.appendChild(el("p", "", c.summary));
    if (c.logo) modalContent.insertBefore(logoImg(c), h);
    if (c.org || c.role) {
      modalContent.insertBefore(el("p", "case-meta", [c.org, c.role, c.period].filter(Boolean).join(" \u00b7 ")), h);
    }
    if (c.tags && c.tags.length) modalContent.appendChild(tagList(c.tags));
    [["Context", c.context], ["Challenge", c.challenge], ["What I did", c.approach], ["Results", c.results], ["What it unlocked", c.outcome], ["Why it matters for AI work", c.relevance]]
      .forEach(function (pair) {
        var v = pair[1];
        if (!v || (Array.isArray(v) && !v.length)) return;
        modalContent.appendChild(el("h4", "", pair[0]));
        if (Array.isArray(v)) {
          var ul = el("ul", "case-results");
          v.forEach(function (r) { ul.appendChild(el("li", "", r)); });
          modalContent.appendChild(ul);
        } else {
          modalContent.appendChild(el("p", "", v));
        }
      });
    document.body.classList.add("modal-open");
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  }
  function closeCase() {
    if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open");
  }
  modal.addEventListener("close", function () {
    document.body.classList.remove("modal-open");
    if (lastTrigger) lastTrigger.focus();
  });
  $(".modal-close").addEventListener("click", closeCase);
  modal.addEventListener("click", function (e) {
    // click on the backdrop (the dialog element itself) closes it
    if (e.target === modal) closeCase();
  });

  // ---- Contact form ------------------------------------------------------
  var form = $("#contact-form"), status = $("#form-status");
  var failMsg = "Something went wrong. Please try again, or book a call instead.";
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "Sending\u2026";
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (r) {
      return r.json().then(function (d) { return { ok: r.ok && d.success !== false, data: d }; });
    }).then(function (res) {
      if (res.ok) {
        form.reset();
        status.textContent = "Thanks. I'll reply within two business days.";
      } else {
        status.textContent = failMsg;
      }
    }).catch(function () {
      status.textContent = failMsg;
    });
  });
})();
