# Image sourcing and evidence rules — The Operator's Studio

## First-party supplied assets

- Homepage portrait: `assets/Amarjeet_Portrait_Final.webp` — exact latest user-approved image (1093 × 1438 px; approximately 3:4); use unchanged.
- Webonacci logo: `assets/Webonacci_Logo_Transparent.png` — exact original transparent logo, colours/proportions unchanged; watermark 8–18% on charcoal.
- Webonacci evidence: `assets/Webonacci_Vaastu_and_Sowaka_Historical_Screenshots.webp` — combined image with the Vaastu corporate website and Sowaka skincare storefront. Use only on Webonacci detail page, with caption stating historical/not live.
- Spoilt Brrat screenshot: not currently present in the handoff. Do not fabricate; keep pending until the exact user-provided screenshot is added.
- Indo Metaforge deck: `evidence/Indo_Metaforge_Original_14_Slides.pptx` — original source evidence, unchanged.

## Indo Metaforge illustrative photography

Use only 3–5 images maximum, and only after confirming source and licence terms. Preferred sources: Unsplash or Pexels. Download files into the local project and save source URL, photographer/creator and licence/terms check date in `site/public/assets/image-sources.md`.

Allowed subjects:
1. Macro precision steel spur/helical gear teeth.
2. CNC gear cutting or gear hobbing machine in a bright clean workshop.
3. Precision machined steel shafts and gear components on a neutral surface.
4. Industrial forging press / forged steel component.
5. Bright clean daylight industrial manufacturing workshop, no people or signage.

Avoid automotive shift knobs/levers, vehicle interiors, generic handshakes/boardrooms, people, brand marks, signs, readable text, watermarks, gloomy/CGI-looking imagery, and anything that implies the photo is of Indo Metaforge's actual facility.

Required disclosure near the image group: **Illustrative industry photography. Images are not photographs of Indo Metaforge facilities.**

If source or licence cannot be verified, use an original SVG/CSS line illustration instead. Never scrape Google Images or generate fake factory photographs.

## Webonacci screenshot rules

- Preserve supplied screenshots. Do not replace content, crop out context, add fictitious UI or use image generation.
- Use only the approved historical examples: Spoilt Brrat, Vaastu and Sowaka skincare storefront. Only Vaastu+Sowaka are currently supplied in one combined asset; Spoilt Brrat remains pending.
- Captions must say historical screenshot / not a live site. No links to old stores.
- Do not include Sport Beat or the obsolete asset bearing that name.

## Implementation

- Use local images, not hotlinked external paths.
- Prefer AVIF/WebP derivatives only when visually lossless; retain supplied original assets in the handoff.
- Set explicit aspect ratios/width/height to prevent layout shifts.
- Use semantic `<img>`/`picture`, useful alt text and lazy-load below-the-fold imagery. Do not lazy-load the initial hero portrait.
- Never put important text inside photography.
