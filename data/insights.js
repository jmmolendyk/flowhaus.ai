// Insights: one entry per article or piece of work product. Newest first on the
// page (sorted by date). While this list is empty, the Insights strip on the
// home page and its nav link stay hidden.
//
// Each entry needs a matching page at insights/<slug>/index.html
// (copy _templates/article.html to start one).
//
// Fields:
//   slug     URL part, e.g. "risk-tiers" -> /insights/risk-tiers/
//   title    Headline
//   type     "Article", "Template", "Framework", or "Talk"
//   date     "YYYY-MM-DD"
//   summary  One or two sentences shown on the card
//   readTime optional, e.g. "6 min read"
window.FLOWHAUS_INSIGHTS = [
  {"slug": "ai-governance-as-an-enabler-of-business-value", "title": "AI Governance as an Enabler of Business Value", "type": "Article", "date": "2026-12-17", "summary": "Governance can help organizations build better AI products, avoid unnecessary work and make more informed decisions when it becomes part of the work from the start.", "readTime": "6 min read"},
  {"slug": "moving-forward-with-confidence", "title": "AI Enablement: Moving Forward with Confidence", "type": "Series", "date": "2026-12-18", "summary": "An introduction to a twelve-article series on designing, implementing and governing AI-enabled work, from establishing where AI can contribute to sustaining it as an organizational capability.", "readTime": "4 min read"}
];
