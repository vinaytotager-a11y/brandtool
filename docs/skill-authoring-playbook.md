# Skill authoring playbook

Distilled from the "Top 1% Claude Skills" PDF. The working version is the
`skill-authoring` skill in `.claude/skills/skill-authoring/`; this page is the why.

## 1. Gotcha Section — skills that learn

A list at the bottom of `SKILL.md` of specific mistakes Claude made with that skill.
Claude reads it each run, so the mistake doesn't repeat.

- Entries must be **specific and checkable**. "Be more professional" does nothing;
  "No exclamation marks in business writing" works.
- Add the entry **immediately**, in the session the mistake happened.
- Expect 2–3 entries after three runs and visibly more consistent output.

## 2. Skills are folders — progressive disclosure

```
my-skill/
  SKILL.md        # short: purpose, constraints, resource index, gotchas
  examples/       # one good + one bad output — start here
  templates/      # skeletons for recurring outputs
  references/     # long-form guides, style guides, specs
  scripts/        # deterministic helpers (formatting, validation)
```

`SKILL.md` lists each file with *when* to open it. Claude reads `SKILL.md` first and only
opens a sub-file when the task needs it, so context stays small. You don't need all four
folders on day one — `examples/` alone gives the biggest consistency gain.

## 3. Context and constraints, not scripts

Rigid step lists make skills brittle: they break on edge cases and output turns robotic.
Give the **intent** behind each rule and set **constraints** instead.

| Too rigid | Adaptive |
|---|---|
| Always write exactly 3 bullet points. | Bullets for 3+ items; prose for fewer. |
| Use this exact sentence structure every time. | Direct, plain-English tone. |
| Never deviate from the template. | Use the structure as a guide; adapt if the content needs it. |
| Do not use technical words. | Avoid jargon *because the audience is non-technical*. |

Test for each rule: does it say *why*? If you correct Claude on nearly every run, the skill
is the problem — loosen the script, tighten the constraints.

## Start today

Take one skill you already use, add a Gotcha Section, run it three times, log every miss.
