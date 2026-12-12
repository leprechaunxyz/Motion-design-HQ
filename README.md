# Motion Design HQ

A version-controlled home for motion-design principles, production standards, reusable patterns, Remotion workflows, and applied studies.

The companion Notion project is the readable dashboard and decision log. This repository is the durable technical archive.

## Structure

- `skills/motion-design/` — preserved upstream LottieFiles skill and reference files.
- `standards/` — our production principles and project-specific adaptations.
- `remotion/` — Remotion setup and implementation conventions.
- `studies/` — experiments, implementation notes, and verified outcomes.

## Upstream source preservation

The skill under `skills/motion-design/` is preserved from [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill). Original file paths and content are retained. The upstream project declares the MIT license; consult its [LICENSE](https://github.com/LottieFiles/motion-design-skill/blob/main/LICENSE).

Our adaptations live separately in `standards/`, `remotion/`, and `studies/`. Do not silently rewrite upstream material. Record source revision/date when refreshing the archive.

## Core production rule

**Parent transform carries the transition; child placement defines the choreography.**

For related elements participating in the same hand-off, place them under a shared parent transform (the motion-design equivalent of a null). Pre-position the incoming element within that shared coordinate space, then animate the parent through the transition. Use child-local animation only for intentional secondary action.

## Working principles

- Establish visual narrative before selecting animation techniques.
- Maintain one clear focal mode at a time.
- Favor motivated, continuous transitions over disconnected animated slides.
- Treat composition, hierarchy, spacing, timing, easing, and choreography as one system.
- Distinguish source facts, creative decisions, implementation claims, and verified behavior.
- Preserve rejected approaches and their reasons.
- Never call a result verified unless it was actually inspected or technically checked.

## Notion source of truth

The Motion Design project in Notion remains the dashboard, creative decision log, and production record. This repository is its version-controlled technical mirror.

## Change log

- 2026-12-12 — Initialized repository with the upstream skill archive and first project standards.
