---
name: ux-ui-design
description: Use before designing or building any UI — pages, landing pages, hero sections, components, dashboards, forms, or visual assets. Gives layout, spacing, type, color and interaction constraints plus how to use Stitch, 21st.dev and Nano Banana if installed.
---

# UX/UI design

Goal: interfaces that feel intentional and professional, not templated. Every rule below
says why, so adapt when the content genuinely needs it.

## Before building

1. Know the job: who is the user, what one action should this screen drive, what content
   is real. If any is unknown and expensive to guess, ask; otherwise state your assumption.
2. Pick one aesthetic direction (e.g. editorial, brutalist, soft/rounded, technical) and
   commit — mixed directions are what make output look generic.
3. Fill `templates/design-brief.md` mentally (or in the PR) for anything bigger than a
   component.

## Core constraints

- **Hierarchy first.** One primary focal point per view, then a clear second and third
  level. If everything is bold, nothing is — users scan, they don't read.
- **Spacing on a 4/8px scale** (4, 8, 12, 16, 24, 32, 48, 64, 96). Consistent rhythm reads
  as quality; random values read as sloppy. Related items sit closer than unrelated ones.
- **Type:** max 2 families; a modular scale (e.g. 1.25); body 16px+, line length 45–75ch,
  line-height ~1.5 for body and ~1.1–1.2 for large headings. Readability beats novelty.
- **Color:** neutral base + one accent used sparingly for primary actions, plus semantic
  colors (success/warn/error). Define tokens/CSS variables; never scatter hex values.
- **Accessibility is non-negotiable:** text contrast ≥ 4.5:1 (3:1 for large text), visible
  focus states, touch targets ≥ 44px, semantic HTML, alt text, respect
  `prefers-reduced-motion`. Excluded users are lost users.
- **Every interactive element has all states:** default, hover, focus, active, disabled,
  loading — and every data view has empty, loading and error states.
- **Mobile-first responsive.** Design at ~375px, then expand. Layout should reflow, not
  just shrink.
- **Motion with purpose:** 150–300ms, ease-out for entrances; animate transform/opacity
  only. Decorative 3D/gradients must not hurt load time or legibility of the headline.
  For anything beyond a simple hover/transition, load the `motion` skill.
- **Copy is design:** specific verbs on buttons ("Start free trial", not "Submit"); headline
  says the outcome for the user.

## Tools (use only if `claude mcp list` shows them; otherwise proceed without and say so)

- **Google Stitch** — generate or read reference UI layouts; pull its structure/tokens,
  then rebuild in our stack rather than pasting raw output.
- **21st.dev** — search for a real component (3D, animated, reactive) before hand-rolling
  one; adapt its tokens to ours.
- **Nano Banana** — generate imagery (hero art, illustrations). Never for text-heavy UI.
- Details and setup: `references/design-stack-tools.md`.

## Resources (open only when needed)

- `references/design-principles.md` — deeper guidance: layout patterns, type pairing,
  color building, common page patterns. Open for full pages or a new visual system.
- `references/design-stack-tools.md` — how/when to use each MCP tool.
- `examples/good-hero.md` / `examples/bad-hero.md` — calibrate quality for hero/landing work.
- `templates/design-brief.md` — brief for any page-level design.

## Done means

Viewed at 375px and 1440px, keyboard-navigated, contrast checked, all states present,
no console errors. Screenshot it and look before claiming done.

## Gotcha Section
<!-- Specific mistakes made with this skill. Add one the moment it happens.
     Vague entries ("make it nicer") do not work. -->
- Do not center-align body paragraphs longer than two lines; center only short headings/CTAs.
- Do not use the default purple-to-blue gradient on white as the "modern" look; choose a palette from the brand direction.
- Do not place light gray text (#999 or lighter) on white; it fails contrast.
- Do not ship a button without a visible `:focus-visible` style.
