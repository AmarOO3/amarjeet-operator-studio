# Claude Kit v7 — final approved portrait included

# Amarjeet Abdar — The Operator's Studio

This is the complete source-and-prompt handoff for one focused Claude Code build of Amarjeet's personal portfolio.

## Exact goal

Build a premium, aesthetically strong, responsive, **static portfolio website with full source code and a successful production build ready for future hosting**. Do not deploy, publish, buy a domain or configure a live host. The user wants the portfolio itself completed in one focused build run, not a long audit/approval conversation or a sequence of separately billed redesign passes.

## How to start

1. Extract this ZIP to a normal local folder, for example `Documents/Amarjeet-Operator-Studio`.
2. Open the extracted folder (the one containing this README) as the workspace in VS Code.
3. Open a terminal at that folder root and start Claude Code there.
4. Start a new Claude Code session and paste the full contents of `prompts/ONE_SHOT_BUILD.md` as the task.
5. Let Claude read the local handoff and build the complete app inside `site/` in one focused pass. It should not stop after an audit or plan.
6. Review the completion report and inspect the local website before making any hosting decision.

The code belongs inside `site/`. Handoff documents, private resume reference and source assets remain outside the public app unless explicitly copied by the build instructions. The private resume PDF must never be placed in `site/public`.

## Read/reference order

The one-shot prompt lists the precise read order. The key authorities are:
- `CLAUDE_MASTER_CONTEXT.md`
- `reference/APPROVED_SOURCE_OF_TRUTH.md`
- `design/DESIGN_SYSTEM_ALIGNMENT_SPEC.md`
- `design/EXACT_VIEWPORT_MEASUREMENTS.md`
- `ASSET_MANIFEST.md`

## Visual references

- Primary: Wolf&Whale — https://www.wolfwhale.com/ (work-first hierarchy and premium project storytelling).
- Secondary: Claude Artifact — https://claude.ai/public/artifacts/cf85c225-31c0-41b7-802c-a4fc6ed622f0 (editorial spacing, process cards and callouts only).

Use the final graphite/ink, warm off-white, cobalt and restrained coral design system. Do not bring back the discarded espresso/terracotta palette or old light-theme concepts.

## Technical output

Default: Vite + React + TypeScript + React Router + CSS variables/plain CSS. Static front-end only; no backend, CMS, login, database, contact form, analytics or integrations. Build output must be `site/dist/`. Include static-host rewrite files for common static hosts, but do not deploy.

## Important pending items

- Spoilt Brrat screenshot is approved but was not found in the currently available handoff assets; do not fabricate it.
- Job Discovery report PDF is not yet supplied; do not make a dummy report or broken link.
- No verified public URL for the Manufacturing Website is currently supplied; do not invent one.

## Excluded

Never use Sport Beat/SportBeat or the obsolete walkthrough video/poster. Do not copy the private resume PDF into the public site. Do not add resume download or contact forms. Do not deploy.


**Portrait authority:** Use only `assets/Amarjeet_Portrait_Final.webp`. The earlier waterfront portrait is retired. See `PORTRAIT_UPDATE_v7.md`.
