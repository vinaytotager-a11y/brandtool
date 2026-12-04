---
name: remotion-video
description: Use when creating or editing a video with code — "make a video", intro/outro, launch or product video, social clip, adding captions/overlays/trims to an existing video file — using Remotion (React video). Covers setup, the create/edit/revise loop and rendering.
---

# Remotion video

Goal: describe a video in plain English → a working Remotion composition the user previews
live, revises in plain English, and renders to a file. Based on the "Remotion + Claude Code
Video Editor" guide, with commands checked against remotion.dev (Dec 2026).

## Setup (once per project)

```bash
npx create-video@latest --skills   # new project; --skills also installs Remotion's Agent Skills
cd <project> && npm install
npm run dev                        # opens Remotion Studio (live preview) in the browser
```
Existing project: `npx remotion skills add` installs Remotion's official Agent Skills into
`.claude/skills/` (outside a project: `npx skills add remotion-dev/skills`). Claude Code
plugin alternative: `claude plugin marketplace add remotion-dev/claude-code-plugin` then
`claude plugin install remotion@remotion`.

Note: the guide's `/remotion video` command is not a Remotion or Claude Code command — the
live editor is Remotion Studio via `npm run dev` (or `npx remotion studio`).

If Remotion's own skills are installed, follow them for API details; this skill covers
workflow, brand and motion quality.

## Workflow

1. **Brief** — length, aspect ratio (16:9 1920×1080 · 9:16 1080×1920 · 1:1 1080×1080 · 4:5
   1080×1350), fps (30 default), content beats, audio/voiceover, brand. If the user gives
   style + content + length, start; otherwise assume and state it.
2. **Brand** — for any branded video, load `brand-brain` (STX: see `visual-identity.md`
   "Product/launch video" spec and `creative-bar.md`).
3. **Build** — one composition per deliverable; scenes as components sequenced with
   `<Sequence>`/`<Series>`; all timing in frames derived from `fps`. Load the `motion`
   skill and use `.claude/skills/motion/references/motion.ts` for easing, stagger, arcs,
   exits and landing on beats.
4. **Edit an existing file** — the user references a path (e.g. "edit ~/Downloads/clip.mp4,
   add captions and trim the first 5 s"). Copy it into `public/`, use `<OffthreadVideo>` with
   `trimBefore`/`trimAfter` (older Remotion: `startFrom`/`endAt`) — check the installed
   version's docs. Never modify the original file.
5. **Preview & revise** — keep Studio running; apply revisions in place so the preview
   updates live. Ask for specifics only when a revision is ambiguous.
6. **Render** — `npx remotion render <CompositionId> out/<name>.mp4`. Rendering uses the
   local machine's CPU; long or complex videos take longer — say so before a long render.

## Done means
Plays start to finish in Studio with no errors; motion checklist (in `motion`) passes;
brand rules pass; rendered file opened and spot-checked at the start, middle and end.

## Gotcha Section
<!-- Specific mistakes made with this skill. Add immediately when they happen. -->
- Do not hard-code frame numbers that assume 30fps; derive from `useVideoConfig().fps`.
- Do not use CSS transitions/animations in compositions; Remotion renders frame by frame, so animate with `interpolate`/`spring` from the current frame.
- Do not reference video files by absolute path in a composition; copy them to `public/` and use `staticFile()`.
