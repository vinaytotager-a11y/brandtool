# Design stack tools — when and how

Check availability first: `claude mcp list`. Setup lives in `docs/design-stack-setup.md`.

| Tool | What it is good for | What it is not |
|---|---|---|
| Google Stitch (`stitch`) | Generating screen layouts from a prompt; reading existing Stitch designs (structure, tokens, screen code/images) | Production code — rebuild its output in our stack and tokens |
| 21st.dev (`21st`) | Searching 12k+ React/Tailwind components, incl. 3D/animated/reactive ones, and installing them | A design system — restyle components to our tokens |
| Nano Banana (`nano-banana`) | Generating/editing raster imagery: hero art, illustrations, textures, product mockups | UI layout or anything containing important text |

## Workflow for a page
1. Brief (`templates/design-brief.md`) → aesthetic direction.
2. Stitch: get 1–2 reference layouts; pick the structure, discard the styling.
3. Build with our tokens; for any complex interactive/3D piece, search 21st.dev first.
4. Imagery via Nano Banana if needed; export WebP, set width/height, lazy-load below fold.
5. Verify (see SKILL.md "Done means").

If a tool is missing, do the step by hand and tell the user which tool would have helped.
