# Remotion Workflow

## Baseline project

- Framework: Remotion 4.0.549
- Language: TypeScript
- Composition baseline: 1920×1080 at 24fps
- Current study project directory: `/vercel/passion-project`

## Implementation conventions

- Keep composition registration explicit in `src/Root.tsx`.
- Keep scene logic modular and readable.
- Use frame-based timing and Remotion interpolation/spring primitives deliberately.
- Use shared parent transforms for related-element transitions; avoid unrelated child translations that undermine the shared spatial rig.
- Calculate composition center from actual width and height. Do not assume a child is centered merely because its parent is centered.
- Keep scene-local animation for semantic detail, not as a substitute for the main transition rig.
- Keep assets in `public/` and reference them consistently.

## Validation

1. Run lint/type checks.
2. Render the target composition.
3. Verify dimensions, frame rate, duration, and audio/video streams with ffprobe.
4. Inspect representative frames and full playback.
5. Record exact output path and validation results.
6. Do not publish an unverified preview URL.

## Current reference study

See [AMD Parent-Null Transition Study](../studies/amd-parent-null-transition-study.md).
