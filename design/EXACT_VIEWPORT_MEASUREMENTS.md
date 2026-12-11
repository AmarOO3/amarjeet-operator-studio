# Exact viewport targets — The Operator's Studio

All measurements are CSS pixels. The detailed token and component rules are in `DESIGN_SYSTEM_ALIGNMENT_SPEC.md`. This matrix is the QA target at the exact requested viewport sizes.

| Viewport | Grid | Side gutter | Usable width / max | Column gap | Header | Section top/bottom | Hero H1 target | Card padding |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1920 × 1080 | 12 cols | centred | 1360 max | 24 | 76 | 112–128 | 82 | 32 |
| 1440 × 900 | 12 cols | 72 | 1296 | 24 | 76 | 112–128 | 78 | 32 |
| 1280 × 800 | 12 cols | 64 | 1152 | 22–24 | 72–76 | 104–120 | 69 | 28–32 |
| 1024 × 768 | 12 cols | 40 | 944 | 20 | 72 | 88–104 | 64 | 24 |
| 768 × 1024 | 8 cols | 28 | 712 | 16 | 68 | 80–88 | 60 | 22–24 |
| 480–767 wide | 4 cols | 24 | viewport − 48 | 14 | 64 | 68–76 | clamp to fit | 20–22 |
| 390 × 844 | 4 cols | 22 | 346 | 12 | 64 | 64–72 | 44 | 18–20 |
| 360 × 800 | 4 cols | 18 | 324 | 12 | 60–64 | 56–64 | 42 | 18 |

## Typography targets

| Role | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Homepage hero H1 | `clamp(64px, 5.4vw, 82px)` | 56–68 | 42–50 |
| Project H1 | 60–72 | 48–58 | 38–46 |
| Section H2 | 44–56 | 38–46 | 32–38 |
| Card H3 | 26–34 | 24–30 | 22–26 |
| Body | 17–18 | 16–17 | 16 minimum |
| Eyebrow / metadata | 11–13 | 11–12 | 10–12 |
| Navigation | 12–14 | 12–14 | 14–16 |

Line length: 60–72 characters for normal copy; prefer `max-width: 66ch`. No justified text.

## Shared vertical and component spacing

- Eyebrow to heading: 12–16px.
- Heading to intro: 20–24px.
- Section intro to content: 36–48px desktop; 24–32px mobile.
- Main section top/bottom: 112–128px desktop; 80–88px tablet; 64–72px mobile, adjusted by the matrix above.
- Case-study chapter spacing: 72–88px desktop; 48–64px mobile.
- Card padding: 28–36px desktop; 22–24px tablet; 18–20px mobile.
- Card gaps: 24px desktop; 16–20px mobile.
- Buttons: minimum 48px high, 20–24px horizontal padding; 8–10px icon gap.
- Corner radii: cards/content 12–20px; hero portrait 16–22px.
- Sticky header anchor offset: around 100px (`scroll-margin-top`).

## Hero grid and image behaviour

- 1200px and above: 12-col grid, text span columns 1–7, portrait 8–12, at least 48px optical gap. Text max-width about 760px at 1920, 720px at 1440, 640px at 1280.
- Portrait is the supplied final image (1093 × 1438; approximately 3:4). Preserve original pixels and natural aspect ratio. No retouch, regeneration, filters or artificial glow. Desktop target dimensions: approximately 552×736 at 1920, 526×701 at 1440, 466×621 at 1280.
- At 1024px, use side-by-side only if title wrapping remains clean and portrait is at least about 360px wide. Otherwise stack.
- At 768px and below, stack headline, supporting line, CTAs, portrait in that order. Full-width portrait on mobile at 3:4. Never overlay text on the face.

## Homepage featured-work grid

- Indo Metaforge: 7/12 width, bright neutral industrial image, 3:2 or 16:10.
- Webonacci: 5/12 width, dark panel with supplied logo watermark only; no screenshot in homepage feature.
- Founder’s Find: full-width or 6/6 layout, typographic decision visual, exactly three business simulations.
- Do not make all featured projects identical cards.

## Long case-study layout

- Outer max-width 1120px.
- Desktop chapter rail: 220px; gap 40px; article 760–820px.
- Rail offset: 112px below sticky header.
- Tablet/mobile: replace sticky rail with accessible compact chapter selector; never squeeze the article.

## Surface texture and depth

Use layered graphite/ink surfaces, not flat pure black. Use cobalt as the lead accent and restrained coral only where emphasis is useful. The Claude Artifact screenshots are a secondary editorial reference for callouts and section pacing, not the colour system. An optional CSS-only grain overlay may be used at extremely low opacity (about 1–2%) on selected backgrounds only. It must not reduce text contrast, cause scroll/paint performance problems, or appear over photos/screenshots. Use gradients sparingly. No glassmorphism, neon glow, heavy blur, or decorative blueprint grid.
