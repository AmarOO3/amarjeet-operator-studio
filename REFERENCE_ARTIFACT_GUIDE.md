# Secondary editorial reference — Claude Artifact screenshots

## User-selected secondary reference

Public Claude Artifact: https://claude.ai/public/artifacts/cf85c225-31c0-41b7-802c-a4fc6ed622f0

The user supplied four desktop screenshots from this artifact. They are included in `reference/visual_reference_screens/` and are the visual source to use when the public artifact itself cannot be opened. The screenshots show an editorial instructional landing page, not a personal portfolio. Borrow its visual language and presentation quality; do not copy its words, creator identity, orange CTA copy, page purpose, code or proprietary assets.

The Claude artifact wrapper/toolbar visible at the top of the screenshots is platform chrome, not part of the page design. Do not recreate it. The primary portfolio benchmark is now Wolf&Whale; see `REFERENCE_COMPARISON_WOLF_WHALE.md`.

## What is visibly distinctive in the supplied screenshots

1. **Warm, confident art direction.** Deep espresso/chocolate-brown page canvas, darker brown navigation band, terracotta/rust content bands and warm brown card surfaces. It avoids the generic black-and-blue SaaS look.
2. **Editorial typography.** Large high-contrast serif display headings, often italic, paired with clean sans-serif body text. Small uppercase, letter-spaced section eyebrows use a warm yellow/cream accent.
3. **Restrained colour hierarchy.** Cream/ivory text carries the content; pale yellow highlights labels and selected phrases; vivid orange/coral is reserved for high-priority actions and one prominent callout. Surfaces change tone rather than relying on blue glows or gradients.
4. **Clear section rhythm.** A strong, spacious hero is followed by a contrasting horizontal section band, a preparation section with a two-column card grid, then a numbered vertical process/timeline, a build-prompt panel and a separate Phase Two feedback section.
5. **Cards and callouts.** Medium-radius cards with warm surface contrast, soft borders, comfortable inner padding and clear internal hierarchy. The orange callout has strong contrast and one clear message. Cards are not over-decorated.
6. **Navigation.** Simple brand at the left, one compact action at the right, ample horizontal breathing room and restrained navigation styling.
7. **Composition.** Content is held in readable columns, not stretched across the full screen. The visual interest comes from typography, tonal blocks, alignment and spacing rather than imagery or complex graphics.
8. **Texture and motion.** The supplied still screenshots do not establish a visible animated effect or a strong grain texture. Do not invent parallax, motion or heavy noise from these stills. Use only subtle tonal depth; keep any optional fine grain nearly imperceptible and behind content.
9. **Responsive behaviour.** The screenshots provided are desktop views only. Mobile behaviour is not verified by this reference. Follow our own measured responsive rules and test mobile layouts carefully.

## Approximate sampled palette from the screenshots

These values are estimates sampled from screenshots (compression, browser capture and display differences can shift them). Use them as design starting points, then verify text contrast in the actual site:

```css
:root {
  --page: #4F2010;              /* deep espresso / chocolate */
  --page-deep: #331806;         /* nav and deepest sections */
  --page-raised: #5A2A17;       /* subtle raised canvas */
  --surface: #713A1F;           /* warm brown cards */
  --surface-raised: #914B2C;    /* terracotta section bands */
  --surface-strong: #A4512C;    /* strongest warm panel */
  --text-primary: #FFF5EA;      /* creamy white */
  --text-secondary: #EAD8C9;    /* warm secondary copy */
  --text-muted: #C8AA96;        /* captions and subdued labels */
  --border: rgba(255, 245, 234, .14);
  --border-strong: rgba(255, 245, 234, .24);
  --accent: #FF673A;            /* vivid orange/coral CTA */
  --accent-hover: #FF8058;
  --highlight: #F6E879;         /* butter-yellow eyebrow/highlight */
  --webonacci-purple: #7C20E8;  /* only with the supplied Webonacci logo */
}
```

## Recommended adaptation for The Operator's Studio

This reference is now secondary. Do not use its espresso/terracotta palette as the portfolio palette. Retain only its pacing, whitespace, concise process cards and takeaway/callout treatment. The primary visual direction is the deep graphite/ink and cobalt system, with warm off-white text and restrained coral, as specified in `design/DESIGN_SYSTEM_ALIGNMENT_SPEC.md`. Webonacci's original purple remains only with its own logo.

Adopt these principles:
- Display/headline type: use the approved confident modern sans system (Space Grotesk or equivalent). A short italic phrase may be used as a secondary editorial accent, but not as the dominant display system.
- Body and navigation: Inter or a similarly clean sans-serif.
- Eyebrows and compact metadata: IBM Plex Mono or a restrained sans/mono, uppercase with measured letter spacing, in the yellow accent.
- Buttons: one primary cobalt treatment; secondary actions are quiet text/outline links. Coral is secondary and should be rare.
- Cards: layered graphite surfaces, medium 14–20px radius, restrained border and 24–32px desktop inner padding.
- Callouts: reserve yellow left-rule/highlight for important notes; reserve solid orange panels for one standout action or takeaway, not every section.
- Alternate a small number of tonal graphite/ink surfaces to create page rhythm. Avoid a rainbow of surfaces.
- Keep our 1360px centred maximum grid, exact gutters, responsive breakpoints, 7/5 homepage hero and portrait treatment, 1120px long-case wrapper and 220px chapter rail. These measurements are our implementation strength and should not be discarded simply because the reference is a narrower guide page.
- Retain all user-approved content, asset restrictions, factual qualifiers and project architecture. The reference is an appearance benchmark, not a content template.

## What to keep distinct

- Keep the name **The Operator's Studio** and the headline **Building systems for high-percentage decisions.**
- Keep Amarjeet's exact supplied portrait and Webonacci logo.
- Keep Indo Metaforge as the flagship, Webonacci as the venture story and Founder’s Find as explicitly labelled business simulations.
- Keep the site content rich enough to demonstrate real work. Do not imitate the reference's tutorial copy, phase labels or creator's identity.
- Keep the AI Job Discovery & Email Automation project skeletal as instructed in `reference/ADDITIONAL_PROJECT_BRIEF.md`.

## Build boundary

Use the reference only for editorial whitespace, process cards, concise information blocks and highlighted callouts throughout the one-shot implementation. The final portfolio palette remains graphite/ink + warm off-white + cobalt + restrained coral, as governed by `design/DESIGN_SYSTEM_ALIGNMENT_SPEC.md`. Hosting, deployment, custom domains, DNS and release decisions remain deferred until the user asks.

## Inspection limitation

The public artifact URL itself was not accessible to this assistant's browser tool. The visual analysis above is based on the four screenshots supplied directly by the user. No mobile screenshots were supplied, so no claim is made about the reference's mobile design.
