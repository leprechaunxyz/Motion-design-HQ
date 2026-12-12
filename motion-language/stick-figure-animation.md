# Stick-Figure Character Animation in Remotion

Status: Adopted working implementation standard
Established: 2026-12-12
Project: Motion Design HQ / Passion Project
Runtime: Remotion 4.x, React, TypeScript

## Purpose

A reusable 2D stick-figure animation system for expressive character acting, physical comedy, action beats, and explainer scenes. Characters are built from vector geometry and animated procedurally in Remotion. This is a project-specific implementation guide informed by the installed Remotion skills; it is not a claim that the official Remotion skill contains a dedicated stick-figure rig.

## Skill sources adopted

- Remotion Best Practices (installed skill 4.0.544): frame-driven animation, preserve existing user edits, open Studio for visual iteration, render only when explicitly requested.
- Remotion Markup Best Practices (4.0.544): use `useCurrentFrame()` and `interpolate()`; CSS transitions and CSS keyframe animations are not reliable for rendered Remotion motion; use `Easing.bezier()` / `Easing.spring()`; prefer editable `scale`, `translate`, and `rotate` properties; keep frame subscriptions in the smallest components that need them.
- Remotion Interactivity timeline guidance: choose editing units first; use separate named editable elements when independent control is needed; group parts that must move, trim, or change speed together; use connected compositions for substantial reusable elements.

## 1. Character rig architecture

Build a character from a small set of named vector parts, with a stable local coordinate system and a shared root transform:

- Root / pelvis anchor: master position, scale, and facing direction.
- Torso: line or narrow rounded stroke from pelvis to shoulder.
- Head: circle, with configurable radius and offset.
- Upper/lower arms: shoulder → elbow → wrist segments.
- Upper/lower legs: hip → knee → ankle segments.
- Hands and feet: optional short strokes or simple shapes for silhouette clarity.
- Optional facial marks and props: separate layers only when the performance needs them.

Use SVG for crisp scalable strokes. Keep stroke width, cap style, joint positions, limb lengths, head size, and character proportions in a shared rig configuration. Use rounded line caps and joins by default for a clean hand-drawn stick-figure read.

The rig should expose semantic joint coordinates (shoulder, elbow, wrist, hip, knee, ankle), not scattered hard-coded SVG coordinates throughout the scene. Build geometry from those joint positions so poses remain coherent when proportions or scale change.

## 2. Pose-first animation

Represent a pose as joint coordinates or joint angles at a frame. Interpolate between authored key poses, then derive limb endpoints from the rig.

Every action should be planned as readable poses:
1. Anticipation / preparation.
2. Main action / acceleration.
3. Contact, peak, or strongest silhouette.
4. Recovery / deceleration.
5. Settle and follow-through.

Use additional in-between poses where the silhouette or action path would otherwise pop. For cyclic actions such as walking and running, use a loopable gait cycle with clear contact, down, passing, and up phases. Arms counter-swing against the legs unless the action calls for a different pattern.

## 3. Body mechanics and secondary motion

- Lead with the pelvis/root for locomotion; the torso and head respond with controlled lag.
- Use counter-rotation and weight shift to communicate balance.
- Keep feet planted during contact phases; avoid visible foot sliding.
- Bend knees and elbows rather than rotating an entire limb as one rigid plank.
- Use anticipation before jumps, punches, throws, and sudden direction changes.
- Use squash/stretch sparingly to clarify force, speed, or impact while preserving the character's identity.
- Add follow-through to head, hands, feet, and props after the main body stops.
- Use overlap and settling to avoid robotic simultaneous stops.
- Make impacts legible with a clear contact pose, recoil, and recovery.
- Avoid random bounce. Every secondary movement must support the action.

## 4. Timing and easing

The project's approved easing standard remains authoritative:

- Each standard easing span is exactly 1.0 second (24 frames at 24 fps).
- Use the approved named Bézier presets in `motion-language/easing-typography-secondary-motion.md`.
- Stagger overlapping actions deliberately; do not shorten or stretch an easing curve merely to fill arbitrary scene timing.
- Use spring motion only when the action warrants elastic behavior; tune damping and mass to the character's material and action.
- Use frame-based timing from `useVideoConfig().fps`; never use CSS `transition` or CSS `animation` for rendered character motion.

For fast actions, a one-second ease can be the transition envelope while anticipation, impact, and recovery are separate deliberate phases. Do not force every sub-action to last one second if that makes the performance sluggish; preserve the approved easing span for each standard ease.

## 5. Staging and silhouette

- Stage the character against a clean, uncluttered field unless the scene needs an environment.
- Keep the action readable at the final delivery size and on a mobile screen.
- Prefer strong silhouettes and clear limb separation; avoid arm/leg tangencies with the torso.
- Use screen direction consistently across cuts.
- Keep the character's ground plane and contact points explicit.
- Use camera framing to support the action, not to hide unclear posing.
- Limit simultaneous focal actions. Establish the primary action before adding secondary gestures or props.

## 6. Remotion component structure

Suggested reusable modules:

- `StickFigureRig.tsx`: rig configuration, pose types, joint geometry, SVG rendering.
- `StickFigureActor.tsx`: actor instance, root transform, pose interpolation, named editable controls.
- `motions/`: reusable walk, run, idle, jump, fall, land, reach, point, push, pull, punch, and reaction cycles.
- `StickmanLab.tsx`: isolated playground composition for testing poses and cycles without touching existing video compositions.

Keep `useCurrentFrame()` inside the smallest component that needs frame data. Use `useVideoConfig()` for fps-dependent calculations. Drive every animated property from the frame and deterministic interpolation. Avoid randomness at render time; any variation must be seeded or authored so preview and render are identical.

Choose timeline edit units intentionally. If a whole character action should move or retime together, group the actor and its action under one named unit. If an arm, prop, or effect needs independent editing, expose it as its own named editable unit. Do not create a separate timeline row for every decorative joint.

## 7. Production workflow

1. Block the action with key poses and a simple stick silhouette.
2. Check staging, weight, balance, and readable line of action.
3. Add in-between poses and frame-driven interpolation.
4. Add anticipation, impact, overlap, and follow-through.
5. Add props and environment only after the character action reads clearly.
6. Preview in Remotion Studio at playback speed and inspect important frames.
7. Verify loop seams, foot contacts, joint continuity, layer order, and mobile-scale readability.
8. Run lint and TypeScript checks.
9. Render only when explicitly requested; provide a hosted clickable preview link for every delivered render.

## 8. Quality gate

A character action is not considered finished until:

- The intended action reads without explanation.
- Joint connections remain stable; no detached limbs or unintended length changes.
- Weight shifts and contact points make physical sense.
- Feet do not slide during planted contact.
- Anticipation, main action, and recovery are distinguishable where appropriate.
- Secondary motion is motivated and settles cleanly.
- Timing follows the approved easing rules and is deterministic.
- The composition has been reviewed in Studio at normal playback speed and frame-by-frame.
- Existing compositions and user-authored code remain untouched unless a change is explicitly required.

## Change log

- 2026-12-12 — Adopted Remotion 4.x frame-driven markup, editable timeline, and Studio iteration guidance as the foundation for a reusable stick-figure rig and animation workflow.
