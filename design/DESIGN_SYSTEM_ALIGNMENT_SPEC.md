# Operator's Studio — Design System & Alignment Specification

This document is the implementation authority for layout, spacing, alignment, typography and responsive behaviour. It supplements `reference/APPROVED_SOURCE_OF_TRUTH_AND_CORRECTIONS.md`; it does not replace factual content rules.

## 1. Design intention

Build a dark-only personal portfolio with the confidence and clarity of a premium independent creative/strategy studio. The primary portfolio benchmark is Wolf&Whale (https://www.wolfwhale.com/): strong positioning, work-led hierarchy, concise project narratives, generous whitespace, distinct visual compositions and restrained motion. The user-provided Claude Artifact screenshots remain a secondary editorial reference for pacing, cards and callouts only. See `REFERENCE_COMPARISON_WOLF_WHALE.md`.

Use a deep graphite/ink foundation, warm off-white typography, cobalt as the lead accent and restrained coral as a secondary accent. Do not use the espresso/terracotta/brown palette introduced in the previous draft. Avoid flat pure black across every section; create depth with subtle graphite surface changes. Industrial photos should remain bright, neutral and clean to contrast with the dark interface.

The page must feel designed around Amarjeet's actual evidence and judgement, not like an agency template or a PowerPoint deck stretched into a website. Borrow structural principles from Wolf&Whale, but never copy its identity, copy, imagery, client names, metrics, testimonials or source code.

## 2. Design tokens

Use CSS variables/design tokens. Do not scatter one-off values throughout components.

```css
:root {
  /* Deep graphite / ink foundation */
  --page: #111318;
  --page-deep: #0C0F15;
  --page-raised: #151922;
  --surface: #1B202A;
  --surface-raised: #222936;
  --surface-strong: #293243;
  --text-primary: #F2F0EB;
  --text-secondary: #B5BAC5;
  --text-muted: #858D9B;
  --border: rgba(242, 240, 235, 0.12);
  --border-strong: rgba(242, 240, 235, 0.20);
  --accent: #7C8DFF;
  --accent-hover: #9BA8FF;
  --accent-soft: rgba(124, 141, 255, 0.14);
  --coral: #D9785F; /* secondary accent, use sparingly */
  --webonacci-purple: #7C20E8; /* use only with the supplied logo */

  /* Typography — use the same family system on every route */
  --font-display: "Space Grotesk", "Helvetica Neue", sans-serif;
  --font-body: "Inter", "Helvetica Neue", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  /* Layout */
  --container-max: 1360px;
  --gutter-desktop: clamp(32px, 5vw, 88px);
  --gutter-tablet: 28px;
  --gutter-mobile: 22px;
  --grid-gap: 24px;

  /* Spacing scale — use these values or multiples; avoid arbitrary margins */
  --s-1: 4px;
  --s-2: 8px;
  --s-3: 12px;
  --s-4: 16px;
  --s-5: 20px;
  --s-6: 24px;
  --s-8: 32px;
  --s-10: 40px;
  --s-12: 48px;
  --s-16: 64px;
  --s-20: 80px;
  --s-24: 96px;
  --s-28: 112px;
  --s-32: 128px;

  /* Shape */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
}
```

Implementation notes:
- The maximum content width is 1360px, centred.
- Desktop side gutters should be fluid, not a hard-coded 80px at every width.
- Main grid: 12 columns, 24px gutters on large desktop.
- Tablet grid: 8 columns, 16px gutters.
- Mobile grid: 4 columns, 12px gutters.
- Main copy should generally be 60–72 characters per line; use `max-width: 66ch` for normal body copy where appropriate.
- Do not use full-viewport text blocks for paragraphs.

## 3. Breakpoints and measured layout targets

Use the following breakpoints consistently. These are layout targets, not absolute positioning coordinates.

| Viewport | Grid and gutters | Header | Section vertical padding |
|---|---|---:|---:|
| 1440px and above | 12 columns / 24px gap / fluid 5vw gutter capped at 88px / max container 1360px | 76px | 112–128px |
| 1200–1439px | 12 columns / 22–24px gap / 5vw gutter | 72–76px | 104–120px |
| 992–1199px | 12 columns / 20px gap / 36–48px gutter | 72px | 88–104px |
| 768–991px | 8 columns / 16px gap / 28px gutter | 68px | 80–88px |
| 480–767px | 4 columns / 14px gap / 24px gutter | 64px | 68–76px |
| 390–479px | 4 columns / 12px gap / 22px gutter | 64px | 64–72px |
| below 390px | 4 columns / 12px gap / 18–20px gutter | 60–64px | 56–64px |

Container CSS target:

```css
.container {
  width: min(calc(100% - 2 * var(--gutter)), var(--container-max));
  margin-inline: auto;
}
```

At 1440px, aim for approximately 72px side gutters and a 1296px content area. At 1920px, cap the content at 1360px and centre it. At 390px, use 22px gutters and a 346px content area.

Avoid CSS absolute positioning for primary layout. Use CSS Grid/Flexbox. Absolute positioning is permitted only for decorative layers that cannot push, cover or obscure content.

## 4. Typography scale and line lengths

Recommended type system — this is the final, consistent choice and matches the primary Wolf&Whale-inspired direction:
- Display/headings: Space Grotesk (or a close geometric sans-serif fallback), confident and clean rather than an all-serif editorial treatment.
- Body/navigation: Inter or a similarly neutral, highly legible sans-serif.
- Metadata/eyebrows: IBM Plex Mono or a restrained monospace, uppercase with measured letter spacing; use the cobalt accent or muted text, not a permanent yellow treatment.
- A short italic serif phrase may be used as an occasional editorial accent or pull quote, but do not introduce a separate serif system for the main H1/H2 hierarchy.

Use one coherent font family per role. Prefer locally available/system fallbacks if external font loading would harm performance. The CSS variables `--font-display`, `--font-body` and `--font-mono` above are the implementation tokens.

| Text role | Desktop target | Tablet target | Mobile target | Line height |
|---|---:|---:|---:|---:|
| Homepage hero H1 | clamp(64px, 5.4vw, 82px) | 56–68px | 42–50px | 0.98–1.05 |
| Project-page H1 | 60–72px | 48–58px | 38–46px | 1.02–1.08 |
| Section H2 | 44–56px | 38–46px | 32–38px | 1.08–1.15 |
| Card/project H3 | 26–34px | 24–30px | 22–26px | 1.12–1.2 |
| Body | 17–18px | 16–17px | 16px | 1.55–1.7 |
| Metadata / eyebrow | 11–13px | 11–12px | 10–12px | 1.3–1.45 |
| Navigation | 12–14px | 12–14px | 14–16px | 1.2 |

Typography requirements:
- Use responsive `clamp()` for major headings.
- Avoid giant text that forces awkward word breaks.
- No justified body copy.
- Keep body line length approximately 60–72ch.
- Use font weights and whitespace for hierarchy; do not uppercase entire paragraphs. Space Grotesk display sans and Inter body sans form the primary system. A restrained serif italic accent is optional, never dominant.
- Each page must have exactly one primary H1.

## 5. Header and navigation geometry

Desktop:
- Header height: 76px.
- Inner content aligned to the same 1360px container as the page.
- Brand/monogram aligned to the left grid edge.
- Navigation aligned to the right grid edge.
- Keep a consistent 24–32px gap between nav items.
- Use a thin border at the bottom; background should be opaque or sufficiently solid after scroll to preserve contrast.
- Sticky header must not cover anchor targets; use `scroll-margin-top` around 100px for anchored sections.

Tablet/mobile:
- Header height: 64–68px.
- Compact accessible menu with clear open/close state.
- Mobile navigation must not force horizontal scrolling.
- Do not squeeze desktop links into a tiny font.

## 6. Homepage composition and alignment

### Hero

Desktop 1200px+:
- Use a 12-column grid.
- Text block spans 7 columns; portrait spans 5 columns.
- Keep a minimum 48px visual gap between text and portrait.
- Hero top padding: 72–88px; bottom padding: 104–120px.
- Vertically align text and portrait by optical centre, not by arbitrary top offsets.
- Limit text block to roughly 760–800px and hero H1 to about 10–11ch.
- Portrait should use the supplied final image (1093 × 1438; approximately 3:4) ratio where possible. Avoid cropping the head or shoulders. If using `object-fit: cover`, explicitly test the crop at each breakpoint and adjust `object-position`; do not alter the image itself.
- Use a subtle graphite border and restrained radius (16–22px). No heavy glass effect, glowing halo or invented background.

Tablet 768–1199px:
- Use balanced 6/6 or 7/5 composition only if the title and face remain readable.
- If either side becomes cramped, stack portrait below the text rather than shrinking type.

Mobile below 768px:
- Single-column composition.
- H1 and supporting line first, then CTAs, then portrait.
- Portrait maximum width 100%; preserve the supplied native 1093 × 1438 px aspect ratio (approximately 3:4); target max displayed height around 560px.
- CTA controls stack or wrap cleanly with at least 12px separation.
- Do not overlay text over the face.

### Homepage section order

1. Hero: identity, headline, portrait, primary actions.
2. Short credibility/capability strip: Founder’s Office, Strategy & Operations, Business Operations, cross-functional execution. Static; no continuous ticker.
3. Selected work: three visually distinct entries — Indo Metaforge (flagship), Webonacci, Founder’s Find.
4. How I Work: Understand → Structure → Decide → Execute as four connected stages.
5. Supporting experience: technical projects (small), leadership/industry exposure.
6. What I am looking for next / role fit.
7. Contact and footer.

Avoid placing all information above the fold. Make the first screen memorable and breathable.

### Featured-work layout

Do not use three identical cards.
- Indo Metaforge: lead card, approximately 7/12 width on desktop, with bright neutral industrial photo and clear project title. Card image target ratio 16:10 or 3:2.
- Webonacci: approximately 5/12 width, logo-led treatment using the original transparent W logo as a subtle watermark. No gallery, fake browser frame or stock screenshot. Card visual may use square-ish or 4:3 area.
- Founder’s Find: a full-width or 6/6 composition with a strong typographic decision-led visual; identify all three cases as simulations.
- Tablet: use 2-column layout where content allows; otherwise stack.
- Mobile: stack all three in a deliberate sequence with 20–24px gaps.

## 7. Shared spacing and component alignment

Use these consistent targets:
- Main section top/bottom padding: 112–128px desktop, 80–88px tablet, 64–72px mobile.
- Section eyebrow to heading: 12–16px.
- Heading to intro paragraph: 20–24px.
- Section intro to content: 36–48px desktop, 24–32px mobile.
- Card internal padding: 28–36px desktop, 22–24px tablet, 18–20px mobile.
- Card-to-card gaps: 24px desktop, 16–20px mobile.
- Buttons: minimum 48px height desktop and 48px mobile; horizontal padding 20–24px; icon gap 8–10px.
- Small tags: 28–32px height; use sparingly.
- Dividers: 1px, low-contrast; never use heavy boxes around every paragraph.
- Corners: 12–20px for content surfaces; avoid random radii.

All section headings, body columns, cards and images must align to the same container/grid edges unless a deliberate full-bleed composition is specified.

## 8. Project detail page template

Use a consistent but not monotonous project-page structure:
1. Breadcrumb / return-to-work link.
2. Project category and project number.
3. Full-width project H1 and concise summary.
4. Scope/accuracy disclosure near the top when needed.
5. Optional hero photograph or logo-led composition.
6. Main content and project chapters.
7. Evidence/source panel where actual evidence exists.
8. Reflection/what this demonstrates.
9. Previous/next project navigation.

For long strategic case studies:
- Article wrapper max-width: 1120px.
- Desktop layout: 220px sticky chapter index + 40px gap + flexible article column (target 760–820px).
- Sticky index top offset: 112px beneath the fixed/sticky header.
- Article body: max-width 760–820px; wider comparison tables/diagrams may use the full article width.
- Section spacing inside long articles: 72–88px desktop, 48–64px mobile.
- On tablet/mobile, replace the sticky left rail with a compact horizontal chapter selector or accessible disclosure menu. Do not let the rail shrink the article.
- Anchor targets must account for the header.

Keep each Indo Metaforge project on its own page. Keep the original PowerPoint untouched and accessible. Do not use the obsolete walkthrough video or poster.

## 9. Project-specific visual placement

### Indo Metaforge
- Dark page canvas, but industrial photographs are bright, clean, neutral and real.
- Use 3–5 distinct stock photographs maximum unless more are genuinely needed.
- Use images of actual gear components, CNC gear cutting/hobbing, machined shafts, forging and clean manufacturing environments.
- Do not use automotive gear-shift levers/knobs or vehicle interiors.
- No visible brand/logo/signage/text/watermark.
- Stock photos must be described as illustrative, not Indo Metaforge facility photos.
- Use original SVG/CSS diagrams for opportunity maps, capability gaps, the 18-month roadmap and risks.
- Use the original 14-slide PowerPoint as the evidence artifact, not as a decorative hero background.

### Webonacci
- Use the supplied transparent PNG. Preserve exact shape, colour and aspect ratio.
- Place it large behind copy on a dedicated deep-charcoal/graphite surface; aim for 10–15% opacity initially, adjust between 8–18% for legibility.
- The homepage featured block uses the logo watermark only. The Webonacci detail page retains three genuine historical screenshot examples: Spoilt Brrat, Vaastu and the Sowaka skincare storefront.
- Current supplied screenshot asset combines the Vaastu and Sowaka storefronts. The separate Spoilt Brrat screenshot is approved but not found in the current handoff; keep it pending and never fabricate or substitute it.
- Caption every displayed screenshot as historical / not a live site. Do not link old client sites.
- No fabricated gallery, device frames, browser mock-ups or stock screenshots. The supplied real screenshots are supporting proof, not an oversized decorative gallery.
- Do not use any Sport Beat/SportBeat content or asset.
- Keep body copy over a quiet, stable background region; watermark must never run through the text in a way that hurts contrast.

### Founder’s Find
- Use typography, factual data, decision paths and comparison diagrams.
- No fake dashboards or made-up app interfaces.
- Case pages should show situation, evidence, decision, rationale, trade-off, decision thresholds and feedback lesson.

### Technical projects
- Compact supporting block near the lower homepage.
- No invented screen captures, fake analytics or elaborate portfolio project cards.

## 10. Image handling and performance

- Prefer locally stored, compressed image files after licence/source validation.
- Use AVIF/WebP where supported, with sensible fallbacks.
- Provide explicit width/height or aspect-ratio to prevent layout shift.
- Lazy-load below-the-fold images; do not lazy-load the primary hero portrait if that delays the first screen.
- Avoid background images for meaningful content; use semantic `img` elements with alt text.
- No large looping video backgrounds.
- Record image source URL and licence/terms in an internal asset manifest; do not display raw credits as visual clutter.

## 11. Interaction and motion

- Hover movement should be subtle (small translate/scale, underline, arrow movement).
- Use 160–260ms ease transitions for small interaction states.
- Scroll reveals may use opacity/translate over 350–600ms, once per section.
- Do not hide content behind animation; content must remain visible if JS or motion is disabled.
- Respect `prefers-reduced-motion`.
- No scroll-jacking, auto-scrolling, continuous ticker, unnecessary cursor-follow effects or heavy parallax.

## 12. Visual QA acceptance criteria — mandatory

Capture and inspect actual screenshots at these exact target viewports:
- 1920 × 1080
- 1440 × 900
- 1280 × 800
- 1024 × 768
- 768 × 1024
- 390 × 844
- 360 × 800

For each page/route, verify:
1. No horizontal overflow.
2. No overlap between headings, labels, imagery, cards, nav or buttons.
3. All section edges align to the shared container/grid.
4. Body font is at least 16px on mobile and 16–18px on desktop.
5. Paragraph lines are not excessively long or narrow.
6. Portrait crop retains head/face/shoulders and does not cover them with text.
7. Images have stable dimensions and do not cause layout shift.
8. Mobile menu opens, closes, traps no focus incorrectly and all links work.
9. All buttons and links have real actions.
10. Colour contrast is readable on dark surfaces.
11. Section spacing is consistent with the scale above.
12. The page still looks composed when browser zoom is 125%.

If Playwright or browser screenshot tooling is available, use it for these captures. If not, use the platform preview and inspect each viewport manually. Do not claim viewport testing was performed if it was not.

Before finalising, fix the five highest-impact layout defects first. Do not introduce new features during the polish pass.


## 13. Reference application notes

- Wolf&Whale is the primary portfolio benchmark. Apply its work-first clarity, confident positioning, distinct project compositions, concise project narratives and restrained navigation. Do not copy its brand, agency claims, client metrics, testimonials, visual assets or exact layouts.
- The Claude Artifact screenshots are secondary. Use them only for whitespace, process cards, highlighted takeaways and editorial pacing. Do not import their warm brown/terracotta palette.
- Use the tokens in Section 2 consistently. The site stays dark graphite/ink, with warm off-white type, cobalt lead accents and restrained coral secondary accents.
- The reference pages do not override the measured layout system. Keep the 1360px max container, exact responsive grid and every viewport target in this document.
- Ensure contrast is accessible. If any surface/text pairing fails for small text, adjust the relevant token slightly while preserving the dark graphite/cobalt visual character.
- Do not make all featured projects identical cards.

