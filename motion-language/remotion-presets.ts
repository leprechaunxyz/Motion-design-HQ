import { Easing, interpolate } from "remotion";

/** User-approved motion language presets. */
export const MOTION = {
  standard: Easing.bezier(0.31, 0.00, 0.00, 1.00),
  snap: Easing.bezier(0.77, 0.14, 0.14, 0.77),
  snapAlt: Easing.bezier(0.77, 0.25, 0.25, 0.88),
  decelerate: Easing.bezier(0.10, 0.55, 0.23, 1.00),
  glide: Easing.bezier(0.22, 0.65, 0.00, 1.00),
} as const;

/** A standard easing span is exactly one second (24 frames at 24 fps). */
export const easeOneSecond = (
  frame: number,
  startFrame: number,
  from: number,
  to: number,
  curve = MOTION.standard,
) =>
  interpolate(frame, [startFrame, startFrame + 24], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: curve,
  });
