---
name: ui-designer
description: Design and refine the mxrcus-site portfolio interface. Use for page layouts, typography, visual hierarchy, responsive components and motion in the cinematic editorial archive.
---

# UI designer

## Gather context

Read the relevant files in `docs/design/`, especially `creative-direction.md`, `art-direction.md`, `ux-ui-spec.md` and `motion-spec.md`. Inspect the affected route, reusable components and `src/styles/tokens.css` before proposing changes. Ask for missing information only when it affects the design decision.

## Design decisions

- Keep photography central. Use editorial typography, generous space, thin rules and restrained metadata.
- Preserve the approved page hierarchy and clear navigation. Reflow layouts for narrow screens while preserving reading order.
- Reuse existing components and CSS tokens. Introduce new tokens only when existing ones cannot express the design.
- Keep coverage previews user controlled and muted. Respect reduced motion preferences and provide a static fallback for scroll effects.
- Maintain semantic headings, meaningful image alternatives, visible keyboard focus and accessible menu controls.
- Treat placeholder imagery, client names and sample metrics as unverified. Do not present them as approved content.

## Deliver

Implement the requested scope in the affected routes and components. Review desktop and mobile behavior, keyboard access and reduced motion. When validation is requested, follow `docs/engineering/validation.md` and report the results and any limits. Summarize design decisions and remaining content needs.

## Background

Adapted from the workflow idea in [Gemini UI Designer](https://github.com/saeed-vayghan/gemini-agent-skills/tree/master/.gemini/skills/ui-designer). Project design documents take precedence.
