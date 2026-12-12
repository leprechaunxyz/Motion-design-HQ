# AMD Parent-Null Transition Study

**Date:** 2026-12-12  
**Status:** Rendered and technically verified; creative review remains separate.

## Purpose

Test the shared-parent/null workflow in a continuous market-panel composition, replacing independent scene entrance/exit translations with one shared horizontal track.

## Implementation

- Composition: `AMDContinuous`
- Source: `src/ContinuousAMD.tsx`
- Backup: `src/ContinuousAMD.before-null-rig.tsx`
- Four content beats: Terminal, Leverage, Exposure, Risk.
- Each child viewport is 1280px wide and pre-positioned one viewport ahead of the outgoing scene.
- Parent track transitions use eased movement over frames 204–244, 301–341, and 404–444.
- Removed independent primary entrance/exit translation and opacity crossfade for each scene.
- Scene-local animation remains for meaningful details such as leverage value, exposure amount, and risk impact.
- Market panel, header/footer, voiceover, composition ID, and duration were retained.

## Technical verification

- Render: `/tmp/amd-parent-null-rig.mp4`
- 677 frames
- 1920×1080
- 24fps
- 28.208333 seconds
- Audio and video streams verified with ffprobe
- Render size: 2,694,652 bytes
- `npm run lint` passed for the implementation.

## Creative assessment / next refinement

This study demonstrates a parent-null hand-off between pre-composed content states. The next refinement should transform actual objects into their next semantic role rather than simply moving between composed states:

1. Terminal's 15× metric travels/scales into the leverage control.
2. The 15× leverage value becomes the multiplier in the exposure equation (`$100 × 15`).
3. The exposure bar transforms into the risk bar, with its color changing continuously from mint to coral.

Preserve the market panel's spatial coherence and keep the transformation legible.

## Verification boundary

A successful render and ffprobe check establish technical output properties, not creative approval. Visual playback review is still required before calling the study finished.
