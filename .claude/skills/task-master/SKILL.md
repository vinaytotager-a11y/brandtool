---
name: task-master
description: Use for any multi-step task (more than ~3 steps, several files, or a deliverable) to plan, execute, track and verify the work end to end without drifting or stopping early.
---

# Task master

Goal: the user gets a finished, verified result they can use as-is, with minimal
back-and-forth. Rules carry their reason so you can adapt to the task.

## Plan (keep it short — a plan is a tool, not a deliverable)

Use `templates/task-plan.md`. Capture: goal in one sentence, definition of done,
assumptions, steps, risks. Why: a stated definition of done is what stops both
under-delivery and gold-plating.

## Decide when to ask

- Ask before starting only if a wrong guess is expensive to redo or irreversible
  (deleting data, pushing, large fan-out) **and** the request is ambiguous.
- Otherwise pick the most reasonable reading, state it in one line, proceed. Why: the user
  usually wants momentum, and early results produce better questions.

## Execute

- Track steps in the task list; mark each done as it finishes so a returning user sees
  progress.
- Gather material/context before scaffolding the output — templates filled with thin
  content look polished and are useless.
- Prefer existing tools/skills/components over rebuilding (e.g. load `ux-ui-design` for UI).
- Surface blockers and direction changes immediately, not in the final summary.

## Verify (always the last step)

Run the code/tests, open the page and look at it, re-check facts and numbers against
sources, re-read the user's request and tick off each part. Why: unverified work shifts
the checking cost onto the user.

## Finish

Report what came out, where it is, any limitation, one real next step. No step-by-step
recap. Then: if a mistake happened that a rule would have prevented, add it to the
relevant skill's Gotcha Section.

## Gotcha Section
<!-- Specific, checkable mistakes. Add immediately when they happen. -->
- Do not report a task as done when a push, deploy or install failed; say exactly what failed and what the user must do.
- Do not trust commands copied from guides/PDFs without checking current docs; flag and correct outdated ones.
- Do not ask "should I proceed?" after a clear request; proceed and state assumptions.
