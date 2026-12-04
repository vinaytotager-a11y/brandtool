/**
 * Motion helpers for Remotion, implementing the rules in ../SKILL.md.
 *
 * Usage inside a component:
 *   const frame = useCurrentFrame();
 *   const { fps } = useVideoConfig();
 *   const d = durationFor(400, fps);                 // frames for a 400px move
 *   const start = stagger(i, 30);                     // item i starts 3 frames apart
 *   const x = enter(frame, start, d, -400, 0);        // fast out, long settle
 *   const s = overshoot(frame, start, d, 0.8, 1);     // slight overshoot for weight
 *   const { x: ax, y: ay } = arc(frame, start, d, {x: -600, y: 300}, {x: 0, y: 0});
 */
import { Easing, interpolate } from "remotion";

// Shared curves (same values as SKILL.md so CSS/GSAP/Remotion match).
export const EASE_ENTER = Easing.bezier(0.16, 1, 0.3, 1); // expo-out
export const EASE_ENTER_GENTLE = Easing.bezier(0.22, 1, 0.36, 1); // quint-out
export const EASE_OVERSHOOT = Easing.bezier(0.34, 1.4, 0.64, 1); // back-out, ~5% overshoot
export const EASE_EXIT = Easing.bezier(0.7, 0, 0.84, 0); // ease-in, for exits

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Duration in frames for a move of `distance` px. Grows with sqrt(distance) so bigger
 * moves take longer, but not proportionally longer. Clamped to [minFrames, maxFrames].
 */
export function durationFor(
  distance: number,
  fps: number,
  { baseSeconds = 0.4, referencePx = 400, minFrames = 8, maxFrames = 30 } = {}
): number {
  const seconds = baseSeconds * Math.sqrt(Math.max(Math.abs(distance), 1) / referencePx);
  return Math.round(Math.min(maxFrames, Math.max(minFrames, seconds * fps)));
}

/** Exit duration: ~40% faster than the matching entrance. */
export function exitDurationFor(entranceFrames: number): number {
  return Math.max(4, Math.round(entranceFrames * 0.6));
}

/** Start frame for item `index` in a group, 2–4 frames apart (default 3 at 30fps). */
export function stagger(index: number, fps: number, framesApartAt30 = 3, maxItems = 6): number {
  const gap = Math.round((framesApartAt30 * fps) / 30);
  return Math.min(index, maxItems) * gap;
}

/** Entrance: fast out of the gate, long settle. */
export function enter(
  frame: number,
  start: number,
  duration: number,
  from: number,
  to: number,
  easing: (t: number) => number = EASE_ENTER
): number {
  return interpolate(frame, [start, start + duration], [from, to], { ...clamp, easing });
}

/** Entrance with a slight overshoot past `to`, then settle. For weighted elements, not text. */
export function overshoot(frame: number, start: number, duration: number, from: number, to: number): number {
  return enter(frame, start, duration, from, to, EASE_OVERSHOOT);
}

/** Exit: ease-in, ~40% faster than the entrance. Pass the entrance duration. */
export function exit(
  frame: number,
  start: number,
  entranceDuration: number,
  from: number,
  to: number
): number {
  const d = exitDurationFor(entranceDuration);
  return interpolate(frame, [start, start + d], [from, to], { ...clamp, easing: EASE_EXIT });
}

type Point = { x: number; y: number };

/**
 * Move along an arc instead of a straight line. `bend` is the peak perpendicular offset
 * as a fraction of the travel distance (0.15 ≈ gentle arc; negative flips the side).
 */
export function arc(
  frame: number,
  start: number,
  duration: number,
  from: Point,
  to: Point,
  bend = 0.15,
  easing: (t: number) => number = EASE_ENTER
): Point {
  const t = interpolate(frame, [start, start + duration], [0, 1], { ...clamp, easing });
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  // Unit perpendicular to the travel direction.
  const px = -dy / len;
  const py = dx / len;
  const offset = Math.sin(Math.PI * t) * bend * len;
  return { x: from.x + dx * t + px * offset, y: from.y + dy * t + py * offset };
}

/** Frames to hold a landed text element so it can be read: 0.3s + 0.05s per word. */
export function holdFrames(text: string, fps: number): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.round((0.3 + 0.05 * words) * fps);
}

/** Start frame so an animation of `duration` frames *lands* exactly on `targetFrame`. */
export function landOn(targetFrame: number, duration: number): number {
  return Math.max(0, targetFrame - duration);
}
