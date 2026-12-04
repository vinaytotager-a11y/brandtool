# Usage-limit playbook

Distilled from "Stop Burning Your Claude Usage Limit". Why it matters: Claude re-reads the
whole conversation on every message, so cost grows with chat length. The Claude-side rules
live in `CLAUDE.md` ("Usage discipline"); this page is the user-side habits.

## 10 habits
1. **/compact** long chats around message 15–20, before they get painful.
2. **Edit, don't follow up** — edit the original prompt and regenerate instead of sending a
   correction; the bad response leaves the history.
3. **Fresh chat reset** — ask: *"Summarise everything we have covered so far in this chat,
   including key decisions, outputs, and context I need to continue in a new conversation."*
   Paste it into a new chat.
4. **Batch questions** — one message with a numbered list, not three messages.
5. **Project files** — upload recurring docs (brand guidelines, briefs) once to a Project.
6. **Memory & preferences** — store who you are and how you work once in Settings.
7. **Tight standing instructions** — under ~500 words; task-specific context goes in docs
   loaded only when needed (this repo does that with skills).
8. **Right model** — lighter models for quick tasks, the most capable for hard reasoning.
9. **Short outputs** — e.g. *"Answer in 3 sentences or fewer"* or a preference: *"Default
   to brief, direct answers. I will ask for detail when I need it."*
10. **No double-pasting** — reference stored docs by name instead of pasting them again.

## Claude Code / agentic work
- Plan with the most capable model; execute with cheaper sub-agents:
  *"Use the most capable model to plan this task but use Sonnet sub-agents for the
  implementation: [task]"*.
- Match effort to the task: low (Q&A, formatting) · medium (summaries, standard content) ·
  high (everyday default) · xhigh (complex review, multi-step) · max (genuinely hard only).
- Give goals and success criteria, not step lists:
  *"Goal: [what done looks like]. Success criteria: [what to check]. Check in after each
  major step."* For long tasks add: *"Before marking this complete, verify your output
  against the success criteria using fresh eyes, not your own working memory."*
- Drop "think step by step" / "show your work"; replace with *"If you are uncertain about any
  step, flag it briefly. Otherwise give me the output directly."*
- Cap sub-agents: *"Use a maximum of 3 sub-agents. Prioritise sequential work over parallel
  where both would work. Check in with me before spawning more than 2 agents."*
- Watch the status line's remaining budget before leaving a long session.
- Keep a `DECISIONS.md` for anything spanning multiple sessions (this repo has one).

Plan limits and how usage is counted change; check current docs for your plan.
