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

## 9. External stick-figure and character-animation research

Research reviewed on 2026-12-13. These are external learning references, distinct from the installed Remotion implementation skills above.

### Primary learning resources

- [StykAnimate — Your First Animation](https://www.youtube.com/watch?v=eJV8ykRndeo) (2026-09-15): practical stick-figure workflow covering posing/inverse kinematics, key poses for a jump, breakdowns, timing/easing, takeoff/airtime/landing, and camera/parallax.
- [Alan Becker — 12 Principles of Animation](https://www.youtube.com/watch?v=uDqjIdI4bF4): visual breakdown of squash/stretch, anticipation, staging, pose-to-pose, follow-through/overlap, slow-in/slow-out, arcs, secondary action, timing, exaggeration, solid drawing, and appeal.
- [Adobe — 12 Principles of Animation](https://www.adobe.com/creativecloud/animation/discover/principles-of-animation.html): written reference, particularly useful for the distinction between straight-ahead and pose-to-pose workflows and the role of follow-through/overlap.
- [CBSE Animator curriculum — Basics of 2D Animation, Session Three](https://cbseacademic.nic.in/web_material/Curriculum25/publication/srsec/821_Animator_XI.pdf): structured walk-cycle reference and refinement sequence.
- [Remotion interpolate()](https://www.remotion.dev/docs/interpolate), [spring()](https://www.remotion.dev/docs/spring), and [Easing](https://www.remotion.dev/docs/easing): official implementation references for deterministic frame-driven interpolation, spring timing, and easing.

### Practical principles extracted

1. **Block with readable key poses before adding detail.** Define anticipation, action/contact, and recovery/settle. Use breakdown poses to control the path between keys; do not ask interpolation to invent the acting.
2. **Pose for silhouette and line of action.** At each key pose, the action should read when the figure is reduced to a simple black silhouette. Keep limbs separated enough to avoid tangencies and visual merges.
3. **Preserve anatomy through the rig.** Use stable limb lengths and semantic joints. Inverse-kinematics-style endpoint posing can help keep a hand or foot attached to a target, but the shoulder, elbow, hip, and knee still need deliberate posing.
4. **Make weight visible.** Move the pelvis/centre of mass before or with the action; bend the supporting knee; counter-rotate the torso; keep planted feet fixed during contact. A walk is not simply alternating leg angles.
5. **Use the four walk-cycle landmarks.** Contact → down → passing → up, then mirror for the opposite step. The torso rises and falls with weight transfer; arms counter-swing; feet must not skate across the ground.
6. **Make movement travel on motivated arcs.** Hands, head, pelvis, and props should follow controlled paths. Avoid mechanically straight-line joint travel where an arc is expected.
7. **Separate timing from spacing.** Timing is how long an action takes; spacing is how far the pose travels between frames. Use holds to make intent readable, faster spacing for decisive action, and slower spacing into a settle. Do not solve every motion problem by changing duration.
8. **Use overlap and follow-through selectively.** The pelvis/body leads; head, hands, feet, and props catch up. Different body parts should not all start and stop on the same frame. Secondary motion must reinforce the main action.
9. **Exaggerate the force, not the anatomy.** A lever pull needs a visible wind-up, weight shift, grip/contact, pull, and recoil. A stumble needs a clear loss of balance and a recovery strategy. Avoid arbitrary bounce.
10. **Stage one primary action at a time.** The environment and props should clarify what the character is doing, not compete with it. Camera movement should support the action and preserve readability.

### Remotion translation

- Author explicit pose data and breakdowns, then interpolate deterministically from useCurrentFrame(); use useVideoConfig().fps for seconds-to-frames conversions.
- Keep standard easing spans at the project's approved one-second / 24-frame duration at 24 fps. Use the approved Bézier presets. Treat anticipation, contact, recovery, and follow-through as separately authored action phases, not as a reason to distort the standard easing span.
- Use spring() only when elastic physical response is intended; do not default to spring/bounce for every landing or settle.
- Keep frame subscriptions local to the components that need them. Use named editable units for major actions and props, while keeping decorative rig internals grouped.
- Review at normal playback speed and frame-by-frame. Check silhouettes, joint continuity, foot contacts, weight shifts, arcs, overlaps, timing, and the full action-to-audio relationship.

### Application to the AMD stickman explainer

The rejected first pass used stick figures as decoration around static information cards. That is not an acceptable character-animation result. The replacement must make the character the subject and let actions carry the explanation:

- **“AMD is now live on Entropy”** — character notices the AMD market appearing on a trading terminal and reacts to it.
- **Perpetual market / trading** — character engages with the terminal and the market display responds to the interaction.
- **15x leverage** — character deliberately grips and pulls a physical lever; show anticipation, body weight transfer, grip/contact, pull, and follow-through.
- **$100 margin → $1,500 position** — character uses a small input/control to move or command a visibly larger position object; communicate scale through physical interaction rather than a static comparison card.
- **Risk warning** — market movement destabilizes the character's stance; show a clear balance loss, corrective step/recoil, and recovery. Do not invent additional financial figures or imply a guaranteed liquidation outcome.
- **Ending** — resolve the action back to the AMD market on Entropy without reverting to a slideshow.

**Acceptance gate:** If the character is removed and the scene still communicates exactly the same thing as a set of static cards, the character acting is not doing enough work. The performance must be understandable from pose, movement, contact, and reaction before supporting labels are added.

## 10. Research change log

- 2026-12-13 — Added external stick-figure tutorials, foundational animation references, walk-cycle material, and official Remotion API documentation. Converted the research into production rules and explicit direction for the AMD stickman rebuild. This documents the research and adoption; it does not claim the replacement animation has been implemented or visually approved.

## 11. Character identity, staging zones, and action differentiation

### Character design is not optional

A generic circle-head with bare line limbs is only a blocking proxy, not a finished character design. Before production, define a compact character model sheet:
- Distinct head silhouette and hair/hat shape.
- Facial identity: eye placement, brows, mouth, and a readable expression range.
- Costume silhouette with at least two consistent identifying details (for example, jacket/hoodie shape, collar, headset, gloves, shoes, or a signature accent).
- Stable body proportions, limb lengths, stroke hierarchy, and a restrained character palette.
- Front/three-quarter/side readability where the camera or action requires it.

The design must remain recognisable across poses. Do not mistake decorative detail for identity; silhouette, proportion, face, and costume carry the design.

### Staging map before animation

Every scene must have a planned composition map before keyframing:
- Reserve a dedicated character/action zone and a separate information/prop zone.
- Define a maximum character bounding box, prop interaction envelope, and text-safe area.
- Keep the character silhouette, hands, props, and essential typography from intersecting unless the intersection is an intentional, readable contact.
- Never place a character over the focal graphic merely because both fit inside the frame. Use spatial hierarchy and negative space.
- When an action requires contact, bring the prop into the actor's reachable envelope or animate a clear approach. Do not fake interaction with a distant prop.

### Every narration beat needs its own action verb

Do not reuse a generic idle, point, reach, or bounce cycle across scenes. Write a beat/action table first. Each beat must have a distinct verb and physical objective (notice, turn, approach, tap, grip, pull, lift, brace, stumble, recover, present, etc.). Repeated cycles are permitted only when the story explicitly calls for repetition.

For each action, author its own anticipation, execution/contact, reaction, and recovery. Change the character's centre of mass, support leg, torso angle, arm paths, head focus, and timing to fit the action. Do not simply swap labels or background graphics while replaying the same movement.

### Contact and performance acceptance tests

- **Reach test:** At the contact frame, the hand must visibly meet the control/prop; no implied interaction across empty space.
- **Weight test:** A forceful action must visibly recruit the feet, knees, pelvis, and torso, not only rotate the arm.
- **Reaction test:** A market event must cause a readable character response; the reaction should have a cause, direction, and recovery.
- **Silhouette test:** The action must read in a single-colour silhouette at delivery size.
- **Separation test:** Character, focal graphic, and labels must have clear spatial ownership; no accidental overlap or collisions.
- **Uniqueness test:** Scrub adjacent scenes and confirm that the pose path and action objective are meaningfully different, not a repeated cycle with different text.
- **Character-removal test:** If removing the character changes nothing about the scene's meaning, the acting is still decorative.

A rendered file, successful lint, and passing TypeScript are technical checks only. They do not establish that character acting, contact, staging, or visual quality have passed review.

## 12. 2026-12-13 — AMD rebuild corrections and new production gates

The next rebuild introduced a designed hoodie-wearing character with a consistent hair silhouette, face, headset detail, costume palette, and sneaker shape. The character was moved into a dedicated left-side performance zone; the market/typography graphics occupy a separate right-side zone. Scene actions use separate pose sequences for discovery, market interaction, leverage pull, scale/position example, risk stumble/recovery, and final presentation. The leverage control was moved into the actor's reachable envelope rather than remaining distant inside the information panel.

The new render is a technical WIP, not a claim of final approval. It is 1920×1080, 24 fps, 677 frames (28.208 seconds); the existing voiceover and original AMDOpening composition are retained. The preview must still be judged for acting quality, contact clarity, timing, and visual finish at normal playback speed. Do not mark the animation final until those checks pass.


## 13. Integrated motion design and art-direction standard

The stick-figure guide now works alongside the broader [Motion Design System](motion-design-system.md). Character design and animation must be art-directed within the complete frame, not treated as an isolated rigging problem.

The existing user-approved composition constraints remain authoritative: centered composition, one focal mode at a time, no split-screen left-copy/right-graphic layouts, and no explanatory copy beside a focal chart or illustration. Character performance and product/typographic visual beats should be sequenced; concurrent character/prop visibility is allowed only when it forms one intentional physical interaction.

The character still requires a consistent model sheet, clear silhouette, readable acting, contact, weight transfer, and differentiated action verbs. The complete design must also pass the thumbnail, squint, grayscale, alignment, negative-space, typography, collision, restraint, playback, continuity, and export checks in the Motion Design System.

## 14. Audio-driven beat synchronization

A scene timeline must be derived from the supplied voiceover, not divided into equal or visually convenient durations.

1. Read the final approved narration and obtain actual speech timing. Prefer word-level timestamps from speech-to-text; use audible phrase boundaries and silence detection as a cross-check.
2. Group words into semantic beats. A scene boundary should land on a phrase boundary that matches the visual idea, not merely at the midpoint of a sentence or an arbitrary frame count.
3. Convert audio timestamps to frames using the composition fps: `frame = round(seconds × fps)`. Keep the frame rate explicit and use the same conversion consistently.
4. Map the visual action to the phrase: anticipation can begin just before a key word, while the contact, reveal, or reaction should land on the spoken emphasis. Do not delay a visual reveal by a fixed number of frames in every scene.
5. Re-time the key poses and local animation to the new scene duration. Never change scene boundaries without checking the pose arrays and any local-frame thresholds inside the scene.
6. Set the composition duration to the actual audio duration rounded to the next frame. Do not leave a silent visual tail or cut off the final spoken phrase.
7. Verify the full render against the audio at normal playback speed, then inspect every beat transition frame-by-frame. Lint, TypeScript, and a successful export are technical checks, not proof of synchronization.

### AMD voiceover synchronization correction — 2026-12-13

The first six-beat timing pass used fixed frame ranges and was visibly out of step with the supplied 27.952-second narration. The correction used measured phrase pauses from the audio and rebuilt the six scene ranges at 24 fps:

| Beat | Narration | Start frame | End frame | Approx. start/end |
| --- | --- | ---: | ---: | --- |
| 1 | AMD is now live on Entropy | 0 | 62 | 0.000–2.583 s |
| 2 | Trade AMD price movements through a perpetual market, up to 15× leverage | 62 | 205 | 2.583–8.542 s |
| 3 | More market exposure with less initial margin | 205 | 295 | 8.542–12.292 s |
| 4 | $100 at 15× represents a $1,500 position | 295 | 454 | 12.292–18.917 s |
| 5 | Leverage magnifies losses; sharp price movements can put margin at risk | 454 | 605 | 18.917–25.208 s |
| 6 | AMD, now available on Entropy | 605 | 671 | 25.208–27.958 s |

The measured phrase boundaries were approximately 2.597, 8.520, 12.284, 18.915, and 25.222 seconds. The composition now renders 671 frames at 24 fps (27.958 seconds), matching the audio duration to the nearest frame. The original `AMDOpening` composition and audio file were left unchanged.

The revised render is technically verified (lint, TypeScript, MP4 render, and ffprobe). Hosted preview: [AMD stickman — audio-sync revision](https://tmpfiles.org/dl/wUAkD084nSeS/entropy-stickman-audio-sync.mp4). This entry records the timing correction; it is not a claim of final visual approval.
