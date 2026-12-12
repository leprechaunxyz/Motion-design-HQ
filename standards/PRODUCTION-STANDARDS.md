# Motion Design Production Standards

These are project-specific standards. They extend the upstream reference skill; they do not replace or rewrite it.

## Creative direction

- Motion design is the primary discipline; do not default to static graphic-design conventions.
- Every sequence needs a clear communicative purpose and visual narrative.
- Favor premium, polished, colorful, restrained visual systems with deliberate hierarchy and spacing.
- Keep the composition centered and use the full frame intentionally.
- Use one dominant focal mode at a time: typography, visual storytelling, or interface demonstration. Avoid competing focal modes and routine split-screen layouts.
- Transitions should preserve spatial continuity and show why the next state follows from the previous one.
- Avoid disconnected slides, arbitrary wipes, default transitions, generic chart treatments, and decorative motion without explanatory value.

## Animation direction

- Establish emotional intent, narrative intent, and motion craft before implementation.
- Use motivated easing, anticipation, follow-through, momentum, and rhythm.
- Coordinate primary, secondary, and ambient motion; secondary motion must support rather than compete with the hero.
- Maintain a consistent motion personality within a project.
- Use deliberate staging and negative space. Centering means aligning to actual composition geometry, not guessing from visual appearance.

## Parent-null transition workflow

For a transition between related elements or states:

1. Identify the outgoing and incoming elements participating in the same hand-off.
2. Parent them to a shared transform/group (the null).
3. Position the incoming element at its intended pre-entrance offset inside that shared coordinate space.
4. Animate the shared parent to carry the main transition.
5. Keep child-local animation for meaningful secondary actions only.
6. Check that both elements remain correctly aligned relative to the shared parent and composition center.

Do not group unrelated elements merely to apply this rule. The shared parent should represent a real spatial or narrative relationship.

## Video storytelling

- Explain what the product or announcement is and why it matters.
- Product interfaces built for a video must be clearly treated as illustrative unless they are verified product captures.
- Never imply simulated market data is live market data.
- When illustrating leverage, communicate both exposure amplification and downside risk; do not present leverage as upside-only.
- Build visual transformations that carry meaning, not just scene changes.

## Production and verification

- Record composition dimensions, frame rate, duration, assets, and implementation approach.
- Keep backups before substantial structural changes.
- Run lint/type checks and render when appropriate.
- Verify output properties with media probes; visually inspect representative frames and playback before claiming visual quality.
- Distinguish code completion, successful render, technical verification, and creative approval as separate states.
- Preserve rejected approaches and the reason they were rejected.
