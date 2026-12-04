# brandtool — Claude working agreement

This file loads automatically in every Claude Code session in this repo. Keep it short;
detail lives in skills and docs that load only when a task needs them.

## How to work here (task-master defaults)

- Before multi-step work, write a short plan: goal, definition of done, steps, risks.
  Use the `task-master` skill for anything with more than ~3 steps or a deliverable file.
- Ask only when a wrong guess is expensive or irreversible. Otherwise pick the most
  reasonable reading, state it in one line, and proceed.
- The last step of every task is verification: run the code, open the page, check facts
  against sources. "It should work" is not done.
- When Claude makes a mistake that a rule could have prevented, add a specific entry to the
  relevant skill's **Gotcha Section** in the same session (see `skill-authoring`).

## Usage discipline (every message re-reads the whole context)

- Keep answers as short as the task allows; no recaps of steps already visible.
- Match effort to the task; reserve the heaviest reasoning for genuinely hard problems.
- Sub-agents: at most 3, sequential over parallel where both work; check in before spawning
  more than 2.
- Read files by reference and only the parts needed; never paste the same doc twice.
- Log decisions that span sessions in `DECISIONS.md` (one line each).
- User-side habits: `docs/usage-limit-playbook.md`.

## Design work

- Any UI, layout, landing page, component or visual: load the `ux-ui-design` skill first.
- Anything for STX (or any branded output): load `brand-brain` first — STX copy always
  needs compliance review before it ships.
- Optional external tools (only if installed — check with `claude mcp list`):
  Google Stitch (UI design generation/reading), 21st.dev (React component library),
  a Nano Banana MCP (Gemini image generation). Setup: `docs/design-stack-setup.md`.
  Never assume a tool exists; if missing, build without it and say so.

## Skills in this repo (`.claude/skills/`)

| Skill | Use when |
|---|---|
| `brand-brain` | Any on-brand copy or visuals (ads, emails, posts); setting up the brand's voice, customer and look |
| `ux-ui-design` | Designing or building any UI, page, component or visual asset |
| `remotion-video` | Creating or editing a video with code (Remotion): intros, launch videos, clips, captions, trims |
| `motion` | Anything that moves: video edits, motion graphics, Remotion, animated UI |
| `task-master` | Planning and executing multi-step work end to end |
| `skill-authoring` | Creating or improving a skill (gotchas, folder layout, constraints) |

## Secrets

Never commit API keys. MCP keys go in user-scope config (`claude mcp add ... -s user`) or
environment variables. `.mcp.json.example` shows the shape with `${VAR}` placeholders.
