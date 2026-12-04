# Design principles — deep reference

## Layout
- Use a 12-column grid on desktop (max content width ~1200–1280px), 4 columns on mobile.
- Gutters 16px mobile / 24–32px desktop. Section vertical padding 64–128px desktop.
- Z/F scan patterns: put the primary message top-left or centered top, primary CTA within
  the first viewport.
- Group with proximity and whitespace before reaching for borders or boxes.
- Alignment: pick one edge per block and stick to it. Misalignment by a few px is the most
  common "looks off" cause.

## Typography
- Pairings that work: a characterful display face for headings + a neutral sans for body;
  or a single variable family with weight contrast.
- Scale example (1.25): 12, 14, 16, 20, 25, 31, 39, 49, 61.
- Use weight and size for hierarchy before color. Limit to ~3 weights.
- Tighten letter-spacing slightly on large headings (−1% to −2%); loosen on all-caps labels.

## Color
- Build a neutral ramp (50–900) plus one accent ramp. Tint neutrals slightly toward the
  accent hue so the palette feels unified.
- 60/30/10: background / surfaces / accent.
- Dark mode is its own palette: avoid pure #000; reduce saturation of accents.
- Check every text/background pair for WCAG contrast.

## Components
- Buttons: one primary per view; secondary and tertiary visually quieter. Min height 44px.
- Forms: labels above inputs, inline validation on blur, error text says how to fix.
- Cards: consistent padding (16–24px), one clear action, whole-card click only if obvious.
- Navigation: ≤7 top-level items; current location always indicated.

## Common page patterns
- **Landing hero:** headline (outcome) → subheadline (how/for whom) → primary CTA +
  secondary link → social proof or product visual. Visual must not compete with headline.
- **Pricing:** 3 tiers, recommended tier highlighted, feature comparison below.
- **Dashboard:** key metrics row on top, trends next, detail tables last; filters persistent.
- **Settings:** grouped sections, left nav on desktop, autosave or a single sticky save bar.

## Review checklist
Hierarchy obvious in a 3-second squint test · spacing on scale · ≤2 fonts · contrast passes
· all states · responsive at 375/768/1440 · keyboard path works · motion respects reduced
motion · copy is specific.
