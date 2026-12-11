# Visual reference comparison — Wolf&Whale

**Primary portfolio benchmark through Phase 2:** https://www.wolfwhale.com/  
**Secondary editorial reference:** https://claude.ai/public/artifacts/cf85c225-31c0-41b7-802c-a4fc6ed622f0

This document resolves the visual direction after reviewing both references. It supersedes the warm espresso/terracotta palette direction introduced in Claude Kit v4. The approved content, assets, exact layout measurements and project architecture are unchanged.

## 1. Why Wolf&Whale is the primary reference

Wolf&Whale is an actual creative-agency portfolio rather than an instructional guide. Its live homepage establishes a clear positioning statement, introduces selected client work through concise project narratives, then moves into services, results/testimonials, leadership, brand philosophy and contact. The project descriptions connect what was done with the business context or intended outcome.

Official reference: https://www.wolfwhale.com/

Observed homepage structure and content:
- Compact navigation with clear Work, Services, Industries and Company groupings, plus a direct contact action.
- A decisive, memorable hero statement supported by a concise credibility/positioning paragraph.
- Work shown early, with project names, outcome-oriented headlines, short descriptions, visual evidence and grounded proof points where available.
- Services presented as a structured set of capability areas rather than a long prose list.
- Results and testimonials used to establish trust.
- Leadership/philosophy and a clear contact close.

The site's language demonstrates a useful principle: a project should be described through the problem/context, the contribution and the business relevance, not merely a list of tools. Its own claims, client names, statistics and testimonials belong to Wolf&Whale and must never be reused for Amarjeet.

## 2. Visual direction to take from Wolf&Whale

Use the site as the primary benchmark for overall confidence, clarity and portfolio presentation:
- Strong, high-contrast headline scale and a crisp, memorable opening statement.
- Restrained navigation that lets the work dominate.
- Work-led homepage sequencing; do not make the visitor scroll through a long personal introduction before seeing the work.
- Distinct project compositions with large visual areas, clear titles, concise narrative and a single clear next action.
- Confident use of dark/ink surfaces, light typography and a controlled electric-blue accent. The existing Operator's Studio graphite/cobalt design tokens are the approved base; refine their contrast and application rather than inventing a new palette.
- Clear modular section rhythm, whitespace and consistent alignment.
- Project pages that feel like considered case studies, with context, contribution, decision/process and evidence clearly separated.
- Strong but restrained transitions and interaction feedback; no motion that delays access to content.

Do not copy Wolf&Whale's name, logo, symbols, images, page copy, exact layout, proprietary assets or source code.

## 3. How to use the earlier Claude Artifact reference

The Claude Artifact screenshots supplied by the user show an instructional landing page, not a personal portfolio. Keep it as a **secondary** reference for:
- editorial pacing and generous whitespace;
- clear step-by-step process presentation;
- compact, well-separated information cards;
- highlighted takeaway/callout panels;
- concise, specific interaction feedback and section labels.

Do not use its espresso/chocolate and terracotta palette as the portfolio's primary colour system. Do not make every heading an italic serif. Do not recreate its instructional page structure, CTA wording, creator identity or Claude platform toolbar.

## 4. Final visual-system decision

Use the original Operator's Studio dark graphite + cobalt system, with warm off-white text and a restrained coral secondary accent. Use Space Grotesk for confident display/headline typography, Inter for body/navigation, and IBM Plex Mono for compact labels. An italic treatment may be used selectively for one short phrase or pull quote, but do not introduce a competing serif type system across the whole site.

The exact CSS tokens are in `design/DESIGN_SYSTEM_ALIGNMENT_SPEC.md`. All exact widths, spacing, responsive breakpoints, column grids and viewport checks remain governed by `design/EXACT_VIEWPORT_MEASUREMENTS.md` and the design spec.

## 5. How this maps to Amarjeet's portfolio

Use a work-first but personal sequence:
1. Hero: "Building systems for high-percentage decisions." with the approved portrait and concise supporting line.
2. A compact capability/role strip, not a large animated ticker.
3. Selected work immediately: Indo Metaforge as the flagship; Webonacci and Founder's Find as distinct supporting stories.
4. How I Work: Understand → Structure → Decide → Execute, connected visually to examples from the work.
5. Supporting systems and projects, including the deliberately skeletal AI Job Discovery & Email Automation entry.
6. Leadership/industry exposure, what's next and contact.

On project pages, use a truthful case-study sequence: context/problem → Amarjeet's role → approach/decision → supplied artefact/evidence → limitations or what is not claimed. For proposals, simulations, collaborative delivery and incomplete evidence, preserve the approved labels and caveats.

## 6. What not to imitate

- Do not add an agency-style services catalogue or imply Amarjeet is a full-service agency.
- Do not invent client testimonials, client logos, revenue impact, user counts, conversion lifts, project outcomes or external validation.
- Do not create large metric blocks just because Wolf&Whale uses proof points. Use only verifiable facts and keep approximate values clearly qualified.
- Do not use generic stock case-study mockups, fake application screens or invented brand photography.
- Do not add unnecessary pages, CMS features, integrations, analytics, contact forms or deployment work.

## 7. Phase requirement

Keep Wolf&Whale as the primary visual/portfolio benchmark and the Claude Artifact as the secondary editorial reference through the end of Phase 2. In the Phase 1 plan, Claude must explicitly explain how it will apply the reference principles without copying the agency site. In Phase 2, review the project pages for consistency with the same system. Deployment remains out of scope until the user decides later.
