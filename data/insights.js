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
//   type     "Article", "Series", "Template", "Framework", or "Talk"
//   date     "YYYY-MM-DD"
//   summary  One or two sentences shown on the card
//   readTime optional, e.g. "6 min read"
//   topics   optional list of topic keys used by the filter chips on /insights/.
//            Keys: "process" (Process Engineering), "governance" (AI Governance),
//            "design" (Human-Centered Design), "delivery" (Product Delivery).
//            Use the article's predominant perspective first; add a second key
//            only when two perspectives are equally central. To add a topic,
//            add it to TOPICS in /insights.js.
window.FLOWHAUS_INSIGHTS = [
  {"slug": "ai-governance-as-an-enabler-of-business-value", "title": "AI Governance as an Enabler of Business Value", "type": "Article", "date": "2026-11-12", "summary": "Governance can help organizations build better AI products, avoid unnecessary work and make more informed decisions. This article explores how integrating governance into design, development and operation contributes to business value.", "readTime": "6 min read", "topics": ["governance"]},
  {"slug": "progressive-ai-governance-matching-governance-to-consequence", "title": "Progressive AI Governance: Matching Governance to Consequence", "type": "Article", "date": "2026-11-15", "summary": "Different uses of AI require different levels of governance. Progressive AI Governance offers a practical approach to matching governance effort to consequence without introducing unnecessary complexity.", "readTime": "6 min read", "topics": ["governance"]},
  {"slug": "realizing-the-value-of-ai-rethinking-how-we-work", "title": "Realizing the Value of AI: Rethinking How We Work", "type": "Article", "date": "2026-11-19", "summary": "As organizations gain experience with AI, many are reconsidering how they've applied it. Drawing on research and real-world implementations, this article explores where AI belongs and whether it's delivering meaningful value.", "readTime": "7 min read", "topics": ["process"]},
  {"slug": "understanding-the-work-before-designing-the-ai", "title": "Understanding the Work Before Designing the AI", "type": "Article", "date": "2026-11-22", "summary": "Understanding how work actually happens helps organizations decide where AI can improve a process and where the process itself needs to change.", "readTime": "9 min read", "topics": ["process"]},
  {"slug": "designing-ai-around-people-processes-and-decisions", "title": "Designing AI Around People, Processes and Decisions", "type": "Article", "date": "2026-11-25", "summary": "Effective human-AI collaboration requires deliberate decisions about responsibilities, meaningful oversight and the way people handle exceptions.", "readTime": "7 min read", "topics": ["design"]},
  {"slug": "building-governance-into-ai-from-the-beginning", "title": "Building Governance Into AI From the Beginning", "type": "Article", "date": "2026-11-28", "summary": "Translate governance expectations into requirements, technical controls, evaluation criteria and operating practices using a mortgage document readiness agent as an example.", "readTime": "7 min read", "topics": ["governance"]},
  {"slug": "when-an-ai-prototype-becomes-a-business-system", "title": "When an AI Prototype Becomes a Business System", "type": "Article", "date": "2026-12-02", "summary": "Explore the responsibilities, dependencies, costs and progressive deployment decisions that arise when an AI experiment becomes part of business operations.", "readTime": "6 min read", "topics": ["delivery"]},
  {"slug": "designing-ai-agents-that-organizations-can-depend-on", "title": "Designing AI Agents That Organizations Can Depend On", "type": "Article", "date": "2026-12-05", "summary": "Design agent workflows around appropriate autonomy, bounded responsibilities, information validation, exception handling and recovery.", "readTime": "10 min read", "topics": ["delivery"]},
  {"slug": "is-your-ai-solution-ready-for-production", "title": "Is Your AI Solution Ready for Production?", "type": "Article", "date": "2026-12-08", "summary": "Bring technical performance, process effectiveness, control effectiveness, operational readiness and economic viability together to support evidence-based deployment decisions.", "readTime": "7 min read", "topics": ["delivery"]},
  {"slug": "measuring-the-real-value-of-ai", "title": "Measuring the Real Value of AI", "type": "Article", "date": "2026-12-11", "summary": "Connect technical performance, process effectiveness and business outcomes through meaningful baselines and operating economics.", "readTime": "8 min read", "topics": ["process"]},
  {"slug": "from-human-in-the-loop-to-human-in-control", "title": "From Human in the Loop to Human in Control", "type": "Article", "date": "2026-12-14", "summary": "Design the information, authority and intervention mechanisms people need to manage AI in production.", "readTime": "8 min read", "topics": ["design"]},
  {"slug": "governing-ai-as-an-organizational-capability", "title": "Governing AI as an Organizational Capability", "type": "Article", "date": "2026-12-17", "summary": "Establish repeatable, proportionate governance practices that improve through operational evidence.", "readTime": "7 min read", "topics": ["governance"]},
  {"slug": "moving-forward-with-confidence", "title": "AI Enablement: Moving Forward with Confidence", "type": "Series", "date": "2026-11-11", "summary": "An introduction to a twelve-article series on designing, implementing and governing AI-enabled work, from establishing where AI can contribute to sustaining it as an organizational capability.", "readTime": "4 min read", "topics": []}
];
