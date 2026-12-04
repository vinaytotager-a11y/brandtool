---
name: skill-authoring
description: Use when creating a new skill or improving an existing one in this repo — folder layout with progressive disclosure, constraints-with-intent instead of rigid scripts, and a Gotcha Section that logs mistakes so they don't repeat.
---

# Skill authoring

Background and rationale: `docs/skill-authoring-playbook.md`.

## Three things every skill here has

1. **Folder, not file.** `SKILL.md` stays short; long material goes in `examples/`,
   `templates/`, `references/`, `scripts/`, each listed in SKILL.md with *when* to open it.
   Why: Claude reads SKILL.md first and pulls sub-files only when needed, keeping context
   clean. Start with `examples/` (one good, one bad) — biggest consistency gain.
2. **Constraints with intent, not scripts.** Each rule says what *and why*
   ("avoid jargon because the audience is non-technical"). Use structures as guides that
   may adapt. Why: rigid step lists break on edge cases and make output robotic.
3. **Gotcha Section at the bottom.** Specific, checkable mistakes, added the moment they
   happen. Why: Claude reads it every run, so the mistake doesn't repeat.

## Creating a skill

Copy `templates/SKILL.template.md` into `.claude/skills/<name>/SKILL.md`, write a
`description` that says *when* to use it (that line decides triggering), add one good and
one bad example, then run it three times and log every miss as a gotcha.

## Maintaining a skill

- Correcting Claude on almost every run means the skill is wrong: loosen the script,
  tighten the constraints.
- Rewrite vague gotchas into checkable ones; delete ones that no longer apply.
- Register new skills in the table in the root `CLAUDE.md`.

## Gotcha Section
- Do not write gotchas like "be better" or "more professional"; each must name an observable behavior.
- Do not paste long reference material into SKILL.md; move it to `references/` and link it.
