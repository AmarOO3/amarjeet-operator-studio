# ONE-SHOT BUILD — The Operator's Studio

You are Claude Code working inside the user's personal portfolio workspace. This is an implementation task. **Build the complete, polished, static portfolio now in one focused pass. Do not stop after an audit or proposal. Do not ask the user to approve a plan. Do not split the work into multiple conversational phases.** Use your judgement to implement all approved scope, verify the build, and leave the finished source code ready for later static hosting.

The user is using this Claude account for this portfolio project only. Be efficient: avoid speculative exploration, repeated redesigns, unnecessary dependencies, multiple alternative concepts, and long narrative explanations. Read the handoff files locally; do not ask the user to re-upload information already in this workspace.

## 1. Read before coding

Read these files completely, in this order:
1. `README_FOR_CLAUDE.md`
2. `CLAUDE_MASTER_CONTEXT.md`
3. `REFERENCE_COMPARISON_WOLF_WHALE.md`
4. `REFERENCE_ARTIFACT_GUIDE.md`
5. `CURRENT_PROGRESS_AND_REFERENCE_REVIEW.md`
6. `reference/APPROVED_SOURCE_OF_TRUTH.md`
7. `reference/ADDITIONAL_PROJECT_BRIEF.md`
8. `design/DESIGN_SYSTEM_ALIGNMENT_SPEC.md`
9. `design/EXACT_VIEWPORT_MEASUREMENTS.md`
10. `design/IMAGE_SOURCING_GUIDE.md`
11. `ASSET_MANIFEST.md`
12. `reference/POWERPOINT_VERIFICATION.md`

The handoff is the authority. When two documents conflict, the latest `reference/APPROVED_SOURCE_OF_TRUTH.md` and `design/DESIGN_SYSTEM_ALIGNMENT_SPEC.md` govern. Do not resurrect old Emergent prompts or earlier light/cream/espresso design drafts.

## 2. Main objective and boundaries

Create a premium, dark-only personal portfolio for Amarjeet Abdar, with the positioning:

**Building systems for high-percentage decisions.**

Supporting line:

**Business systems, strategic thinking and execution.**

Deliverable: a complete, responsive, attractive static website with all source code, project assets, route handling, and a successful production build. It must be ready for a future host upload, but **do not deploy, publish, connect a domain, create an account, or change hosting settings**. Stop after the local production build and QA.

Create all application code inside `site/` only. Keep handoff docs and private reference material outside `site/`. If `site/` is empty, create the app there. If files already exist, inspect and preserve any useful work; do not destroy user files without need.

## 3. References and visual identity

Keep both references active through this build with this hierarchy:

- **Primary portfolio benchmark — Wolf&Whale:** https://www.wolfwhale.com/
  Borrow work-first information hierarchy, confident concise positioning, differentiated project compositions, case-study storytelling, restrained navigation, polished spacing and purposeful motion. It is the benchmark for how a premium portfolio presents work.
- **Secondary editorial reference — Claude Artifact:** https://claude.ai/public/artifacts/cf85c225-31c0-41b7-802c-a4fc6ed622f0
  Use the four supplied screenshots in `reference/visual_reference_screens/` for editorial whitespace, process/step cards, concise information blocks and highlighted callouts. It is not the primary design or palette reference.

Do not copy either site's text, identity, brand marks, source code, images, testimonials, metrics, or exact compositions. This is an individual's portfolio, not an agency website.

The approved visual direction is **The Operator's Studio**:
- Deep graphite / ink surfaces with subtle tonal variation; never flat black for every section.
- Warm off-white primary text, muted secondary text.
- Cobalt/electric blue as the main accent; restrained coral as a secondary accent.
- Supplied Webonacci purple appears only with the original Webonacci logo.
- Display typography: Space Grotesk (or close locally available geometric sans); body: Inter (or close neutral sans); compact labels: IBM Plex Mono (or similar). Use a restrained italic editorial accent where it helps, not an all-serif redesign.
- Confident large headlines, strong art direction, generous whitespace, asymmetric project compositions, clean alignment, quiet borders, controlled radii, subtle surface depth.
- No generic SaaS dashboard look, no copied agency layout, no wall of identical cards, no PowerPoint-on-scroll appearance, no excessive animation, no glows or gimmicks.
- Motion is subtle, purposeful, performant, and disabled/reduced appropriately under `prefers-reduced-motion`.

Use the CSS design tokens and exact viewport dimensions in the supplied design specs. Do not invent arbitrary pixel values if a token or target is specified.

## 4. Technical implementation

Default to:
- Vite + React + TypeScript.
- React Router for the detail routes.
- Plain CSS with CSS custom properties and reusable layout components. Tailwind is not required.
- Small dependency count; do not add large component, animation, chart or icon libraries without a strong implementation need.
- No backend, database, CMS, login, analytics, trackers, contact form, integrations, AI calls or external runtime services.
- Contact actions are direct `mailto:`, `tel:` and LinkedIn links.

Create a sensible, maintainable structure with reusable components and route-level pages. Build the website as a static client-side app. Include static-hosting fallback configuration for both Vercel and Netlify (for example `vercel.json` and `public/_redirects`) without deploying. Build output must be `site/dist/`.

Include `site/README.md` with exact local commands (`npm install`, `npm run dev`, `npm run build`, `npm run preview`), build output location, and brief future hosting notes. The README must state that deployment was not performed.

## 5. Required information architecture and routes

Build the complete site, not just a homepage. Use clean URLs and working navigation for these sections/pages:

- `/` — Home
- `/work/indo-metaforge` — Indo Metaforge overview
- `/work/indo-metaforge/strategic-market-entry` — flagship strategy proposal
- `/work/indo-metaforge/manufacturing-website` — manufacturing website prototype
- `/work/indo-metaforge/inventory-management` — internal inventory management system
- `/work/webonacci` — Webonacci venture / client delivery story
- `/work/founders-find` — simulations overview
- `/work/founders-find/the-first-monday`
- `/work/founders-find/the-fork`
- `/work/founders-find/the-monday-memo`
- `/work/job-discovery-automation` — intentionally skeletal additional project

Homepage section order:
1. Hero with positioning, supporting sentence, short intro, two CTAs and supplied portrait.
2. Static capability strip: Founder's Office, Strategy & Operations, Business Operations, cross-functional execution.
3. Selected work: Indo Metaforge flagship, Webonacci, Founder’s Find. These must be visually distinct, not three identical cards.
4. One clear Understand → Structure → Decide → Execute process.
5. Compact supporting projects/systems section containing Sales & Customer Insights Dashboard (Power BI), Resume It, SmartLoanPredict and the skeletal AI Job Discovery & Email Automation item.
6. Concise leadership / industry exposure.
7. What I am looking for next / role fit.
8. Contact and footer.

Keep the homepage work-first. Do not put a long autobiography above the selected work. Exactly one H1 per page.

## 6. Project content and strict factual accuracy

Use `reference/APPROVED_SOURCE_OF_TRUTH.md` as the factual authority. Preserve all qualifications exactly. Never invent results, metrics, client testimonials, URLs, repositories, dates, technologies, implementation claims, screenshots or outcomes.

Key rules:
- Indo Metaforge strategic market-entry work is a **proposal**, not an implemented expansion. The roadmap and financial figures are proposal targets/projections only. Preserve the source deck's figures and labels; do not add a currency symbol to 60M. Historical EV/diesel analysis is not current market data. Competitor names are illustrative archetypes, not verified competitors.
- Keep Indo Metaforge's Manufacturing Website and Internal Inventory Management System as separate project pages. No fake screenshots, repo links, analytics, user counts or impact claims.
- Webonacci: collaborative delivery, not a solo-build claim. Approx. ₹2.8–3.0 lakh is the recollected approximate value across the multi-business account, not audited revenue or collected cash. ₹28,000 is a stated separate clothing-site project value, not verified cash collection. Historical screenshots are not proof of current live sites. Use the precise spellings in the approved source. Never use Sport Beat/SportBeat or ₹3.66 lakh.
- Webonacci homepage tile uses only the transparent W logo watermark. On the Webonacci detail page, use only supplied genuine historical screenshots. The provided combined image contains Vaastu and the Sowaka skincare storefront. The separate Spoilt Brrat screenshot is flagged pending; do not fabricate or substitute it. Do not show an empty fake gallery frame. Caption screenshots as historical. Do not link expired sites.
- Founder’s Find contains exactly three **business simulations**, not real client work: The First Monday, The Fork, The Monday Memo. Keep inputs, decisions, trade-offs and inconsistencies faithful to the source. No fake dashboards, scores or implemented results.
- AI Job Discovery & Email Automation is deliberately skeletal. Use only the one-sentence brief in `reference/ADDITIONAL_PROJECT_BRIEF.md`. Do not invent technology, APIs, portal names, architecture, filters, metrics, outcomes or AI model. A report is planned but missing: do not create a dummy PDF or broken link. Show a calm note that the technical/objective report will be attached when available, or omit the download action entirely.
- Technical projects are supporting evidence, not the portfolio's centrepiece. Avoid fake dashboard screenshots.
- The private resume PDF is for fact-checking only; never copy it into `site/public`, link it, or expose it in the site.
- Contact details must match the approved source exactly. No resume-download button.

## 7. Asset handling

Use only the approved assets in `assets/`, `evidence/` and the approved guidance docs. Preserve supplied portrait and logos exactly. Do not edit/regenerate the user's face or reconstruct logos.

- Use `assets/Amarjeet_Portrait_Final.webp` as the hero portrait, preserve the supplied image aspect ratio (1093 × 1438) where possible, no retouch, no filters, no face edits, no text overlay.
- Use `assets/Webonacci_Logo_Transparent.png` with its original colours/proportions; watermark opacity should be subtle (roughly 8–18%) behind readable copy.
- Use `assets/Webonacci_Vaastu_and_Sowaka_Historical_Screenshots.webp` only on the Webonacci detail page; never imply these are currently live.
- `assets/SPOILT_BRRAT_SCREENSHOT_PENDING.txt` is a missing asset notice, not an image.
- Use the exact original PowerPoint in `evidence/Indo_Metaforge_Original_14_Slides.pptx`. Do not modify or overwrite it. Verify it remains 14 slides and compare SHA-256 before/after any copy/conversion. Place the exact original in the site's public evidence area as a downloadable file.
- If an in-browser slide preview can be produced faithfully from the PPTX using tools already available, a derivative PDF may be created separately; never replace or alter the original. If a reliable preview is not practical, provide a clear download/open-original action and explain honestly. Do not add a large rendering dependency just for this.
- Do not use external stock images unless the source and licence can actually be verified and recorded in an asset manifest. If that cannot be done quickly, create clean original SVG/CSS diagrams for the industrial opportunity map, capability gaps and roadmap instead of inventing facility photography.
- Do not use the old Indo Metaforge walkthrough video/poster.
- Do not copy the private resume PDF into the public website.

## 8. Detailed responsive and layout acceptance criteria

Follow `design/DESIGN_SYSTEM_ALIGNMENT_SPEC.md` and `design/EXACT_VIEWPORT_MEASUREMENTS.md` exactly. These include the 1360px max container, the 12/8/4-column grids, per-breakpoint gutters/gaps, header heights, section padding, type sizes, card padding, case-study article widths and chapter-navigation behaviour.

At minimum inspect these viewport sizes:
- 1920 × 1080
- 1440 × 900
- 1280 × 800
- 1024 × 768
- 768 × 1024
- 390 × 844
- 360 × 800

Also inspect at 125% browser zoom where tooling allows.

Acceptance checklist:
- No horizontal overflow, broken layouts, collisions, clipped text or missing images.
- Shared container and grid alignment is consistent across routes.
- Mobile navigation is keyboard-accessible and works.
- Body copy is at least 16px on mobile and comfortably readable on desktop.
- Hero portrait is not cropped awkwardly; CTA buttons remain usable.
- Project pages are readable and have clear back/navigation paths.
- Slide/deck action points to the unchanged original.
- All internal routes work on direct load and refresh; static-host fallback files are present.
- Every interactive control has a real destination/action. No fake buttons.
- Colour contrast and focus states are clear. Reduced motion is respected.
- No fabricated content, evidence or visual assets.

Use browser/Playwright tooling if it is already available. Do not spend time installing large browser tooling solely to claim screenshots. If a viewport cannot be tested, say so clearly and still run the production build.

## 9. Execution protocol — one focused pass

1. Read and understand the source files and inspect the workspace.
2. Make an internal short implementation plan, then immediately execute it. Do not return plan-only.
3. Create/complete the entire app and all required routes in this run.
4. Verify asset file paths and the original PPTX integrity. Add a local asset manifest with sources/licence notes for any external image actually used.
5. Run `npm install` and `npm run build` from `site/`. Fix errors until the production build succeeds. Run any available lightweight tests/type checks.
6. Inspect the routes and target widths with available local browser tooling. Fix high-impact visual defects before finishing.
7. Do not continue adding features once the scope is complete. Prioritise visual quality, spacing, typography, responsive polish and factual accuracy.
8. Do not deploy or publish.

Do not stop to ask the user questions unless an essential file is truly unreadable. When an asset is missing, use the explicit fallback rules above and continue.

## 10. Final response required from you

When finished, give a concise completion report with:
- What was built and route list.
- Framework/dependencies used.
- Commands actually run and whether `npm run build` succeeded.
- Which viewport sizes were actually inspected (do not claim untested sizes).
- Original PPTX integrity result (14 slides and SHA-256 check).
- Missing assets/report links deliberately left pending.
- Exact folder containing host-ready source and build output (`site/` and `site/dist/`).
- Any remaining issues that genuinely block hosting.

**Definition of done:** a complete, attractive, responsive, static portfolio with source code and production build ready for later hosting, no deployment performed, and no unsupported claims/assets.
