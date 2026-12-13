# Motion Design System

**Status:** Active project standard  
**Established:** 2026-12-13  
**Implementation:** Remotion 4.x  
**Primary reference:** The user's approved motion-language easing and timing rules remain authoritative.

## 1. Art direction before animation

Do not begin by arranging text, cards, and decorative shapes. First define:
- Audience, platform, purpose, and one core message.
- Three mood adjectives and a clear calm/kinetic + soft/sharp position.
- A specific visual premise that belongs to the subject.
- One material/graphic language for the entire piece.
- The one thing the viewer should notice first in each shot.

For the AMD / Entropy explainer, the selected direction is **editorial trading instrument**: a restrained, high-contrast market-graphics world with character-led performance. It should feel like a designed financial editorial, not a generic SaaS dashboard or a stack of rounded UI cards.

## 2. Design frame, not a webpage

Every frame is a composition, not a UI screenshot:
- Exactly one primary focal point per shot.
- Hierarchy is controlled by size, contrast, colour, then position.
- Preserve the user's established centered composition rule. Use negative space around the centered focal point; do not introduce split-screen or left-copy/right-graphic layouts.
- Use a 12-column landscape grid, 100px outer margins, and a 24px gutter as the default 1920×1080 starting point. Break the grid only with intent.
- Keep essential text and focal content inside safe margins.
- Use typography as a graphic object: deliberate scale, line breaks, tracking, alignment, and optical spacing.
- Do not add labels, icons, rules, frames, or texture unless they improve comprehension or the visual premise.
- Avoid repetitive rounded rectangles, dashboard cards, generic gradients, floating blobs, excessive glow, and arbitrary decoration.

## 3. Typography system

For the current Entropy motion piece:
- **Display:** Space Grotesk, bold/semi-bold; use for the one dominant phrase, market ticker, or numeric hero.
- **Information / metadata:** IBM Plex Mono; use for small uppercase labels, instrument metadata, and restrained annotations.
- Keep one strong display scale and a clear supporting scale. Avoid too many intermediate sizes.
- Labels are subordinate; never let a collection of small labels become the focal point.
- Check text at actual playback size, not only on a zoomed-in canvas.

Do not select typefaces solely because they are trendy. The display face must support the character of the subject; the utility face must remain legible and neutral.

## 4. Colour system

Use a restrained palette: one primary accent, one semantic warning accent, and a small set of neutrals. Derive additional contrast from value rather than adding hues.
- Background: graphite / near-black with a slight cool cast.
- Main text: warm off-white, not pure white.
- Primary accent: controlled acid-lime / mint for active market states and key emphasis.
- Semantic warning: coral/red only for adverse movement and risk.
- Character detail: muted warm gold, used sparingly.
- Secondary text and grid: low-contrast cool grey.

Maintain consistent colour meaning across all scenes. Do not animate colours for decoration. If gradients or colour transitions are used, interpolate perceptually (OKLCH/Lab) and verify exported colour against the browser preview.

## 5. Character and illustration system

A character is a designed visual asset, not a primitive rig:
- Establish a model sheet: head/hair silhouette, face, costume, proportions, palette, and identifying details.
- Keep proportions, silhouette, line weight, and costume details consistent across every shot.
- Use the same character anchor/reference for all scenes.
- Character must perform an action that changes the scene. It must not simply stand beside explanatory graphics.
- Props must be placed inside the actor's reachable space; contact must be visible at the contact frame.
- Keep the character and the focal graphic in distinct spatial zones unless an intentional interaction requires overlap.
- Design poses to read in silhouette and at delivery size.

## 6. Shot composition and staging

Use a clear frame map before keyframing:
- Keep each beat centered and use one focal mode at a time: character performance, product/interface visual, or typography. Do not display explanatory text beside a chart, graph, illustration, or other focal visual. Sequence these modes rather than placing them side by side.
- Establish a single hero object or message per shot.
- Use negative space to isolate the active focal mode. Keep the composition centered and avoid split-screen staging.
- Establish depth only when it clarifies the scene: background texture is ambient, supporting graphics are secondary, and the hero action is primary.
- One camera move per beat. Do not combine push, pan, and rotation without a specific reason.
- For 16:9, default to 5% safe margins; for vertical adaptations, restack the composition instead of cropping away important content.

## 7. Motion language

The design system must not silently override the user's approved animation standards:
- Every standard easing span is exactly one second (24 frames at 24fps).
- Use the approved project Bézier presets from easing-typography-secondary-motion.md.
- Anticipation, action/contact, reaction, recovery, and follow-through are authored as separate phases.
- Use one coherent motion personality per piece. For this explainer: calm-sharp / premium fintech—deliberate, precise, restrained, and confident.
- One primary motion event per beat. Secondary movement must react to the primary; ambient motion stays almost imperceptible.
- Hold important information long enough to read. Stillness is part of pacing.
- No generic bounce on serious financial content. Overshoot only when the physical action justifies it.
- Prefer meaningful match-cuts and object-to-object handoffs over unrelated transition effects.

## 8. Remotion implementation

- Use frame-driven, deterministic animation with useCurrentFrame(), interpolate(), and Easing.
- Use useVideoConfig().fps for seconds-to-frames calculations.
- Load fonts through @remotion/google-fonts or verified local fonts; wait for font readiness before capture.
- Keep frame subscriptions in the smallest component that needs them.
- Choose independent editing units before building timeline structure.
- Preserve user-authored source changes; do not overwrite surprising changes.
- Keep the Studio preview available during iteration. Render MP4 only for explicit export/review.
- Technical checks (lint, TypeScript, render, duration) do not establish design approval.

## 9. Mandatory design review gates

Before a scene is accepted:
1. Thumbnail test: Does the hierarchy read when the frame is viewed small?
2. Squint test: Is there one dominant focal point?
3. Grayscale test: Does value contrast still establish hierarchy without colour?
4. Alignment test: Are edges, baselines, and spacing intentional?
5. Negative-space test: Is every empty area doing compositional work?
6. Typography test: Are the sizes, weights, tracking, and line breaks deliberate and readable?
7. Character test: Is the character designed consistently and actively participating?
8. Collision test: Are character, props, type, and graphics separated unless contact is intentional?
9. Restraint test: Can any decorative element be removed without losing meaning? If yes, remove it.
10. Playback test: Review the full sequence at normal speed, then scrub critical frames.
11. Continuity test: Does each shot feel part of the same visual world?
12. Export test: Check the rendered MP4 in a browser player, not only the editor.

A file is not approved because it renders. Mark design and visual review separately from technical verification.

## 10. Research and skills adopted

### Motion art direction
iart-ai/motion-design-skills — motion-art-direction  
https://github.com/iart-ai/motion-design-skills/tree/main/skills/motion-art-direction  
Adopted: define tone, motion language, hierarchy, restraint, pacing, and shot intent before animating.

### Shot composition
iart-ai/motion-design-skills — shot-composition  
https://github.com/iart-ai/motion-design-skills/tree/main/skills/shot-composition  
Adopted: 12-column grid, safe areas, one focal point, negative space, bg/mid/fg layer roles, and one camera move per beat.

### Colour
iart-ai/motion-design-skills — color-motion  
https://github.com/iart-ai/motion-design-skills/tree/main/skills/color-motion  
Adopted: restrained palette, value-led contrast, semantic colour, perceptual interpolation, and consistent grading.

### Motion principles
iart-ai/motion-design-skills — animation-principles  
https://github.com/iart-ai/motion-design-skills/tree/main/skills/animation-principles  
Adopted: emotional intent, visual narrative, motion craft, primary/secondary/ambient layers, and deliberate timing/spacing.

### Design fundamentals
School of Motion — Design Kickstart  
https://schoolofmotion.com/courses/design-kickstart  
Adopted: shape language, style frames, contrast, positive/negative space, figure-ground, hierarchy, rhythm, grids, colour/value, typography, and advanced storyboarding.

### Remotion implementation
Official Remotion video layout guidance  
https://github.com/remotion-dev/skills/blob/main/skills/remotion-best-practices/remotion-create/video-layout.md  
Adopted: video-first hierarchy, generous safe areas, no redundant elements, and appropriately scaled type.

Official Remotion font guidance  
https://www.remotion.dev/docs/fonts  
Adopted: load fonts deterministically and wait for font readiness before rendering.

## 11. Change log — 2026-12-13

- Added a formal art-direction, composition, typography, colour, character, and quality-gate standard.
- Applied a second visual-design pass to the AMD / Entropy composition: removed rounded information-card framing; introduced a graphite editorial frame, restrained grid, Space Grotesk display type, IBM Plex Mono metadata, and semantic accent colours. Corrected the initial left-character/right-graphic layout to comply with the existing centered, one-focal-mode-at-a-time Creative Style Guide. Character beats are now staged separately from product/typographic beats; only intentional prop contact remains concurrent.
- Existing character acting and voiceover retained; leverage handle moved closer to the actor's reach envelope.
- Latest design-pass render: AMD / Entropy — editorial design pass  
  https://tmpfiles.org/dl/w2AlDGxCYLWn/entropy-design-pass.mp4
- Technical status: TypeScript passed; ESLint passed with one stale disable-directive warning; 677 frames, 1920×1080, 24fps, 28.208 seconds.
- The first left/right split composition was rejected as inconsistent with the existing user direction and is superseded. The centered sequential composition is the current WIP. Visual approval remains pending; this is not a final approved film.


## 12. Existing Creative Style Guide constraints — priority rule

The Motion Design System must never override explicit user decisions in the Notion Creative Style Guide. For this project, the following are non-negotiable:
- Center the composition.
- One focal mode at a time: typography OR product/interface visual OR character performance, except when the character is intentionally contacting a prop as one unified action.
- Do not put explanatory copy beside a chart, graph, illustration, or other focal visual.
- Do not use a split-screen left-copy/right-graphic layout.
- Do not use crude generic SVG polylines as final market visuals. Build a deliberate, product-like trading interface or data visual.
- Preserve continuity and parent/null choreography between beats.

The first visual pass introduced a split character/graphic layout and is explicitly superseded. The centered revision sequences the character's discovery/action/reaction separately from the market and typographic visual beats.
