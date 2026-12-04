# Claude Code design stack — setup (verified Dec 2026)

Distilled from the "Claude Code Design Stack Setup Guide" PDF, with its commands checked
against each tool's current docs. **Several commands in the PDF do not work as written** —
the corrected versions are below.

## Prerequisites

```bash
node --version    # 18+
npm --version
claude --version  # install: npm install -g @anthropic-ai/claude-code
```

## 1. UX/UI design skill

The PDF says to `curl` a `CLAUDE.md` from `raw.githubusercontent.com/[repo-link]/...` —
the link is a placeholder, so there is nothing to download. This repo ships its own
equivalent instead: `.claude/skills/ux-ui-design/`, referenced from `CLAUDE.md`.
Claude Code auto-loads `CLAUDE.md` and discovers skills in `.claude/skills/`.

## 2. Google Stitch (AI UI design ↔ code)

PDF command `claude mcp add google-stitch` is incomplete. Stitch is a remote HTTP MCP:

1. Sign in at stitch.withgoogle.com → profile picture → Stitch settings → API Keys → Create.
2. Register it (user scope keeps the key out of the repo):

```bash
claude mcp add stitch --transport http https://stitch.googleapis.com/mcp \
  --header "X-Goog-Api-Key: $STITCH_API_KEY" -s user
```

Do **not** use `-s project` with a real key — that writes it into `.mcp.json`.

## 3. Nano Banana 2 (Gemini image generation)

Note: Nano Banana 2 is Google's Gemini image model — it **generates/edits images**
(hero art, illustrations, mockup imagery). It is not a source of "design patterns" as the
PDF implies. There is no official `nano-banana-2` MCP; use a community server and a
Gemini API key from Google AI Studio, e.g.:

```bash
claude mcp add nano-banana -s user -e GEMINI_API_KEY=$GEMINI_API_KEY \
  -- npx --yes @maheidem/nanobanana-mcp
```

Community servers change often — review the package before installing.

## 4. 21st.dev (React/Tailwind component library)

PDF command `claude mcp add 21st-dev --api-key ...` is not valid syntax. Current method:

1. Create a key at https://21st.dev/mcp (old "Magic" console keys were reset).
2. Either run the official CLI:

```bash
npx @21st-dev/cli@latest init --client claude
```

or register the HTTP server directly:

```bash
claude mcp add 21st --transport http https://21st.dev/api/mcp \
  --header "x-api-key: $API_KEY_21ST" -s user
```

## 5. Verify

```bash
claude mcp list   # each server should show as connected
```

Test prompt (from the PDF):

> Build me a landing page hero section with a 3D animated gradient background, a bold
> headline, a subheadline, and a CTA button. Use 21st.dev components for the 3D elements.
> Follow the UX/UI design skill guidelines for layout and spacing. Use Stitch for a
> reference hero layout.

Good output: Claude loads `ux-ui-design` unprompted, pulls a layout from Stitch, and
installs a real 21st.dev component. If any piece is missing, check `claude mcp list`.

## Security

Keep keys out of Git. User-scope (`-s user`) config lives in `~/.claude.json`.
For a shared team setup, copy `.mcp.json.example` to `.mcp.json` — it uses `${VAR}`
placeholders that Claude Code expands from each person's environment.
