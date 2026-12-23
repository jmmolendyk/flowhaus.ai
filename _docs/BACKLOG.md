# Flowhaus.ai backlog

Open items and decisions to revisit. Newest phase first. Move items to Done when shipped.

## Open

### Homepage (Phases 1–2 follow-ups)
- [ ] **Remaining old positioning in homepage metadata.** Title, meta description and Open Graph text are updated (Phase 3). Still old: JSON-LD (Organization description "AI enablement and responsible AI"; Person jobTitle "Principal Consultant, AI Enablement and Governance"), og-image artwork and its alt text ("Adaptive AI governance..."), and twitter tags (no title/description set).
- [ ] **Applied Work has no "Explore our work" CTA.** No destination exists and placeholder pages are out of bounds. Options: build a /work/ page from the four cases, or drop the CTA from the spec.
- [ ] **Nav label "Past work"** still points to the Applied Work section. Rename when navigation is revisited. "AI Governance" nav link now goes to /governance/.
- [ ] **Hero "20+ years" statement band** kept; the credential chips strip beneath it was removed (Dec 23). Decide whether to keep the statement.
- [ ] **Business value topic resources are a loose fit.** Cards point to "AI Governance as an Enabler of Business Value" and "Realizing the Value of AI"; nothing published is an opportunity assessment or business case. Needs a real resource.
- [ ] **Exploration cards dropped the /process/ link** from Workflow design (two article cards now). Reinstate as a card if wanted.
- [ ] **Agent Workflow Card** (Workflow design topic) is unpublished, so it is not shown. Add as a resource when published.
- [ ] **Case study copy.** Modal "relevance" paragraphs are governance-framed; modal label now reads "Why it matters for AI work". Review wording against the new positioning.
- [ ] **Insights strip** shows the newest three articles. Consider pinning/curating across topics.
- [ ] **Phase 3 decisions to confirm:** (a) Contact leads with the form; the inline Calendly scheduler and the three "what we'll cover" call steps were removed from the section (still in git, commit 27a9ab5). Scheduling remains via the nav "Book a call" button and a quiet "Schedule a call" link. (b) Removed "Prefer to write first? ... reply within two business days"; the form's success message still says "Thanks. I'll reply within two business days." (first-person; rest of the page now uses "we"). (c) About removed the credentials grid, role line, "Independent by design" note and the johnmolendyk.com text link. (d) About CTA links to https://johnmolendyk.com/about/ (canonical, trailing slash).
- [ ] **Voice:** homepage copy now uses "we"; form success/failure messages in main.js, the footer and supporting pages still use "I". The error message also says "book a call instead".
- [ ] **Footer** still headed "Governance frameworks" (NIST AI RMF, ISO/IEC 42001, EU AI Act, OECD, Privacy); reconsider against the new positioning.
- [ ] **Supporting pages** (Process, Governance, Progressive, service pages under /services/, Insights) still carry the earlier positioning in titles/hero language; "Book a call" nav button still present site-wide.
- [ ] **Unused CSS** from removed sections (opportunity, reality, picture, governance, progressive, old approach) remains in styles.css for reuse. Clean up once reuse is decided.
- [ ] **Tag `pre-homepage-phase1`** exists locally only; push if wanted. Removed homepage content is also recoverable from commit 73dd8d1.

### Wider site
- [ ] Align /process/, /governance/ and service pages with the new "AI implementation and process improvement" positioning (language and structure; aesthetic stays).
- [ ] Fractional and ISO 42001 pages: no article strips by choice until content exists. Existing /services/iso-42001-readiness not yet folded into the ISO page.
- [ ] Fractional page: pending salary/market stat resources from John.
- [ ] Verify the Calendly embed live (blank in headless browser).

## Done
- Phase 2 homepage: Our Approach, Applied Work, Insights, removal of Optimize / AI Governance / Progressive sections.
- Phase 1 homepage: hero, interactive exploration, services.
- Article illustrations for Articles 1–12; 13-article Insights series with topic filters.

## Approach page refinement (built, awaiting push)
- [ ] **Confirm:** "Approach page" = /process/ (URL unchanged). Title/meta/og updated to "Our Approach"; JSON-LD name updated.
- [ ] Dropped on-page section nav and scope note; FAQ folded into two short "Do we need..." / "Is a human in the loop enough?" notes (my wording, not from the spec: confirm or remove).
- [ ] **McKinsey 2026 survey exists**; page cites the 2025 report. Decide whether to update the cites.
- [ ] Removed from page (kept in git tag `pre-approach-refinement`): Deloitte 48%, ISO 9241-210, EU AI Act Art. 14, Laux & Ruschemeier, IMDA v1.5, reading list, FAQ.
- [ ] Header CTA is now "Get in touch" site-wide (homepage no longer opens the Calendly popup from the header; it scrolls to #contact).
- [ ] _docs/PRD.md still says "Book a call" in its nav description.
- [ ] Height: desktop 10756 -> 5074px (-53%); mobile 16242 -> 8967px (-45%).

## Services page (built, awaiting push)
- [ ] New /services/ index page (copy as supplied); added to sitemap.xml. Not linked from the nav (structure unchanged) or the homepage yet: decide where it should be linked (e.g. homepage services section "Explore our services" button, nav).
- [ ] The six older pages under /services/<slug>/ (governance-era positioning) are untouched and are now orphaned from any index; decide whether to keep, redirect or retire.
