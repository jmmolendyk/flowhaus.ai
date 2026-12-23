/* Flowhaus.ai: renders Insights cards from data/insights.js */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = (Array.isArray(window.FLOWHAUS_INSIGHTS) ? window.FLOWHAUS_INSIGHTS : [])
    .slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function fmt(d) {
    var dt = new Date(d + "T12:00:00");
    return isNaN(dt) ? d : dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  var TOPICS = [
    { key: "process", label: "Process Engineering" },
    { key: "governance", label: "AI Governance" },
    { key: "design", label: "Human-Centered Design" },
    { key: "delivery", label: "Product Delivery" }
  ];
  function topicLabel(k) {
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].key === k) return TOPICS[i].label;
    return "";
  }
  function card(item, compact) {
    var a = el("a", "insight-card");
    a.href = "/insights/" + item.slug + "/";
    a.appendChild(el("span", "insight-type", item.type || "Article"));
    a.appendChild(el("h3", "", item.title));
    if (item.summary) a.appendChild(el("p", "", item.summary));
    var tops = (item.topics || []).filter(topicLabel);
    if (tops.length) a.setAttribute("data-topic", tops[0]);
    var tags = el("span", "insight-tags");
    tops.forEach(function (k) { tags.appendChild(el("span", "tag tag-topic t-" + k, topicLabel(k))); });
    (compact ? [] : (item.keywords || [])).filter(function (w) {
      return !tops.some(function (k) { return topicLabel(k).toLowerCase() === w.toLowerCase(); });
    }).slice(0, 3).forEach(function (w) {
      tags.appendChild(el("span", "tag", w.charAt(0).toUpperCase() + w.slice(1)));
    });
    if (tags.childNodes.length) a.appendChild(tags);
    a.appendChild(el("span", "insight-meta", [fmt(item.date), item.readTime].filter(Boolean).join(" · ")));
    return a;
  }
  // Used by the homepage exploration panels: window.FlowhausInsightCard(slug) -> card element or null.
  window.FlowhausInsightCard = function (slug) {
    for (var i = 0; i < all.length; i++) if (all[i].slug === slug) return card(all[i], true);
    return null;
  };
  function render(target, items) {
    target.textContent = "";
    items.forEach(function (i) { target.appendChild(card(i)); });
  }

  if (all.length) {
    var links = document.querySelectorAll('[data-needs="insights"]');
    for (var k = 0; k < links.length; k++) links[k].hidden = false;
  }
  var strip = $("#insight-grid");
  if (strip && all.length) {
    var limit = parseInt(strip.getAttribute("data-limit"), 10) || 3;
    var topic = strip.getAttribute("data-topic");
    var page = strip.getAttribute("data-page");
    var pool = all;
    if (topic || page) {
      var pinned = all.filter(function (i) { return page && (i.pages || []).indexOf(page) !== -1; });
      var byTopic = all.filter(function (i) { return topic && (i.topics || []).indexOf(topic) !== -1 && pinned.indexOf(i) === -1; });
      pool = pinned.concat(byTopic);
      var more = $("#insights .strip-all");
      if (more && topic) more.setAttribute("href", "/insights/#topic=" + topic);
    }
    if (pool.length) {
      render(strip, pool.slice(0, limit));
      $("#insights").hidden = false;
    }
  }
  var list = $("#insight-list");
  if (list) {
    var bar = $("#insight-filters"), status = $("#insight-status");
    var active = "all";
    function has(item, k) { return k === "all" || (item.topics || []).indexOf(k) !== -1; }
    function show(k) {
      active = k;
      var items = all.filter(function (i) { return has(i, k); });
      if (items.length) render(list, items);
      else { list.textContent = ""; list.appendChild(el("p", "insight-empty", "No articles in this topic yet.")); }
      if (bar) {
        var bs = bar.querySelectorAll("button");
        for (var j = 0; j < bs.length; j++) bs[j].setAttribute("aria-pressed", bs[j].getAttribute("data-topic") === k ? "true" : "false");
      }
      if (status) status.textContent = k === "all" ? "Showing all " + items.length + " items" : "Showing " + items.length + " " + (items.length === 1 ? "item" : "items") + " in " + topicLabel(k);
    }
    if (!all.length) {
      list.appendChild(el("p", "insight-empty", "Articles are on the way."));
    } else {
      if (bar) {
        var defs = [{ key: "all", label: "All" }].concat(TOPICS.filter(function (t) {
          return all.some(function (i) { return has(i, t.key); });
        }));
        defs.forEach(function (t) {
          var n = all.filter(function (i) { return has(i, t.key); }).length;
          var b = el("button", "chip");
          b.type = "button";
          b.setAttribute("data-topic", t.key);
          b.setAttribute("aria-pressed", "false");
          b.appendChild(document.createTextNode(t.label));
          b.appendChild(el("span", "chip-n", String(n)));
          b.addEventListener("click", function () {
            show(t.key);
            try { history.replaceState(null, "", t.key === "all" ? location.pathname : "#topic=" + t.key); } catch (e) {}
          });
          bar.appendChild(b);
        });
        bar.hidden = false;
      }
      var m = /topic=([a-z]+)/.exec(location.hash);
      show(m && TOPICS.some(function (t) { return t.key === m[1]; }) ? m[1] : "all");
    }
  }
})();
