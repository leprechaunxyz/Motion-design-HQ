# Motion Language Specification

Status: User-approved working standard
Established: 2026-12-12
Scope: Motion Design HQ projects, including Remotion compositions.

## 1. Easing and duration

Every standard easing action spans exactly **1.0 second** from the beginning of the easing to its completed end state. In Remotion at 24 fps, that is 24 frames (use frame boundaries consistently; start frame inclusive and end state reached at the 24-frame boundary).

Approved cubic Bézier presets:

| Name | Cubic Bézier | Use |
|---|---|---|
| Standard | `cubic-bezier(0.31, 0.00, 0.00, 1.00)` | Default smooth, decisive ease |
| Snap candidate A | `cubic-bezier(0.77, 0.14, 0.14, 0.77)` | Snappier movement; likely preferred candidate, not yet confirmed |
| Snap candidate B | `cubic-bezier(0.77, 0.25, 0.25, 0.88)` | Alternative snap curve; retain until user confirms |
| Fast start / deceleration | `cubic-bezier(0.10, 0.55, 0.23, 1.00)` | Rapid initial movement followed by a controlled settle |
| Smooth acceleration / glide | `cubic-bezier(0.22, 0.65, 0.00, 1.00)` | User-added curve for a smooth, progressive movement that settles into its end state |

Do not silently collapse the two snap candidates into one. Ask for confirmation only when the distinction materially affects a production decision. User may provide separate bounce/spring curves later.

The one-second rule applies to each easing span, not necessarily the full duration of a multi-stage action. If an action has anticipation, main movement, overshoot, or follow-through, define those as deliberate phases and keep the primary easing span at one second unless the user specifies otherwise. Do not stretch or compress an easing curve merely to fit arbitrary scene timing.

## 2. Typography animation

Text is motion content, not a static overlay.

- Single-word focal text may animate as a word unit when that is the intended treatment.
- Multi-word focal text must use word-specific animation: each word receives its own animated entrance or transformation, with deliberate stagger/rhythm.
- Long text (more than one word, especially sentence-length copy) must use character-specific animation. Animate letters individually using an appropriate treatment such as bottom-to-top movement, fade, slide, scale, or a combination.
- Choose the animation style to fit the message and hierarchy; the requirement is that the text has designed internal motion, not that every line uses the same preset.
- Preserve readability. Stagger should create rhythm without making the audience wait excessively to understand the line.
- Avoid treating a long sentence as one flat opacity fade or one undifferentiated block movement.

## 3. Secondary motion and physicality

Primary actions should be supported by intentional secondary animation:
- Squash and stretch / compression and release.
- Follow-through and overlapping action.
- Anticipation before important movement.
- Controlled overshoot and settle where appropriate.
- Secondary parts may lag or continue after the primary element lands.

These are purposeful physical cues, not decorative noise. Do not add bounce indiscriminately; request or define a suitable bounce curve when the action calls for it.

## 4. Existing composition rules remain in force

- Maintain continuous, motivated motion between beats.
- Prefer object-to-object transformations and visual hand-offs over unrelated slide changes.
- Preserve coherent spatial logic and shared parent/null rigs for related elements.
- Animate the shared parent for primary transitions; child-level motion is for intentional secondary actions.
- Keep centered staging and one focal mode at a time.
- Design primary motion first, then typography detail, secondary motion, follow-through, and finishing effects.
- Inspect the full composition at playback speed and frame-by-frame before delivery.

## 5. Implementation and QA

For Remotion, implement frame-driven easing with explicit cubic Bézier curves and frame ranges. Avoid CSS transitions for rendered motion. Make the easing presets centrally reusable so all compositions use the same approved values.

Before delivery, verify:
1. Each standard easing span is exactly one second.
2. The selected curve is named/traceable to this spec.
3. Multi-word and long focal text has word/character-level animation as required.
4. Secondary motion supports the primary action and settles intentionally.
5. The full sequence maintains continuity and readability.

## Change log

- 2026-12-12 — Added user-supplied easing presets and one-second easing-span rule.
- 2026-12-12 — Added mandatory word-specific animation for multi-word focal text and character-specific animation for long text.
- 2026-12-12 — Added explicit secondary-motion expectations: squash/compression, anticipation, follow-through, overlap, and controlled overshoot.
- 2026-12-12 — Added user-supplied Smooth acceleration / glide preset: `cubic-bezier(0.22, 0.65, 0.00, 1.00)`.
