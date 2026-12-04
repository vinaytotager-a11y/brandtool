---
name: motion
description: Use whenever building or reviewing anything that moves — video edits, motion graphics, Remotion compositions, animated UI (CSS, Framer Motion, GSAP). Gives timing, easing, stagger, arc and exit rules plus a pre-render checklist so motion doesn't look vibe-coded.
---

# Motion

Goal: motion that feels physical and directed, not machine-uniform. The tell of AI-made
motion is sameness — same speed, same curve, same start frame, straight lines. Every rule
below exists to break that sameness on purpose. Tool-agnostic; Remotion helpers live in
`references/motion.ts`.

## Principles (each with its reason)

1. **Duration scales with distance — sub-linearly.** Bigger moves take longer, but not
   proportionally (real objects accelerate). Rule of thumb:
   `duration ≈ base × (distance / reference)^0.5`, clamped. UI: 150–400ms. Video at
   30fps: small moves 8–12 frames, full-screen moves 18–30 frames.
2. **Fast out of the gate, long settle.** Entrances use a strong ease-out, never linear or
   flat ease-in-out — that is how things that are thrown or pushed actually decelerate.
   - Default entrance: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out)
   - Gentle entrance / small UI: `cubic-bezier(0.22, 1, 0.36, 1)` (quint-out)
3. **Overshoot a little, settle back.** Stopping dead reads as fake. Use a slight
   overshoot (≈3–8% of the travel) for things with "weight": cards, titles, badges.
   - Overshoot curve: `cubic-bezier(0.34, 1.4, 0.64, 1)` (back-out, ≈5% overshoot), or a spring with
     damping ≈ 14–20, stiffness ≈ 120–200, mass 1. Not on body text or tiny UI.
4. **Stagger arrivals.** Parts of a group start 2–4 frames apart at 30fps (≈ 60–130ms in
   UI), not all on the same frame. Stagger in reading order. Cap total stagger so the last
   item lands within ~0.5s of the first; for long lists, stagger only the first ~6.
5. **Long moves travel on an arc.** Anything crossing more than ~25% of the frame gets a
   curved path (offset the perpendicular axis with a sine or a different easing on x vs y).
   Straight diagonal lines look mechanical.
6. **Exits are ~40% faster than entrances** and use ease-in
   (`cubic-bezier(0.7, 0, 0.84, 0)`). The viewer already knows what's leaving; don't make
   them wait. `exitDuration ≈ entranceDuration × 0.6`.
7. **Land, then hold still.** After arriving, hold long enough to read
   (≈ 0.3s + 0.05s per word for video text). No idle floating, bobbing or drifting on
   things the viewer needs to read — constant motion competes with content.
8. **Sync to meaning.** When animating to audio or narration, land the element (end of
   the ease, not its start) on the word or beat it belongs to.
9. **Accessibility (UI).** Respect `prefers-reduced-motion`: replace movement with a short
   opacity fade. Animate only `transform` and `opacity` for performance.

These are defaults, not laws: break one deliberately when the content needs it (e.g. a
mechanical/robotic brand may want linear), and say so.

## Tool mapping

- **CSS:** `transition: transform 320ms cubic-bezier(0.16,1,0.3,1)`; stagger with
  `transition-delay: calc(var(--i) * 70ms)`.
- **Framer Motion:** `transition={{ type: "spring", stiffness: 170, damping: 18 }}` or
  `ease: [0.16, 1, 0.3, 1]`; groups use `staggerChildren: 0.07`.
- **GSAP:** `ease: "expo.out"`, overshoot `"back.out(1.2)"`, exits `"power3.in"`,
  `stagger: 0.07`.
- **Remotion:** use the helpers in `references/motion.ts` (open it when working in
  Remotion) instead of re-deriving the maths.

## Pre-render checklist (run before rendering or shipping)

- [ ] No two different-distance moves share the same duration.
- [ ] No linear or plain ease-in-out on entrances.
- [ ] Weighted elements overshoot slightly; text does not.
- [ ] Grouped elements are staggered 2–4 frames, in reading order.
- [ ] Long moves curve.
- [ ] Exits are faster than entrances and ease-in.
- [ ] Every landed element holds still long enough to read.
- [ ] Key elements land on their word/beat.
- [ ] UI: reduced-motion fallback present; only transform/opacity animated.

## Resources

- `references/motion.ts` — Remotion helpers: `durationFor`, `enter`, `exit`, `overshoot`,
  `stagger`, `arc`, `holdFrames`, `landOn`, plus shared curve constants. Open when building in
  Remotion or when you need exact values.

## Gotcha Section
<!-- Specific mistakes made with this skill. Add immediately when they happen. -->
- Do not apply overshoot/spring to paragraphs or captions; it makes text wobble and hard to read.
- Do not stagger every item in a list of 20+; stagger the first ~6 and fade the rest in together.
- Do not measure the "land on the word" moment from the start of the animation; the end of the ease is what must hit the word.
