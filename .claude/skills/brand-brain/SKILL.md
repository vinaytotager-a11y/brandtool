---
name: brand-brain
description: Use for any on-brand output — ads, emails, social posts, landing copy, product imagery — and to set up or update the brand itself (voice rules, customer profile, logo/colours/fonts). Makes every output sound and look like the brand without re-explaining it.
---

# Brand Brain

Goal: every ad, email and post reads and looks like this brand, first time, without the
user re-explaining it. The brand lives in `brand/` files; this skill says how to fill them
and how to use them.

## Current brand: STX

STX is a US, CFTC-regulated prediction market across every category (stxapp.io). Source:
**STX Brand Guidelines v2.0 (Nov 2026), awaiting team and legal sign-off.** Two rules that
override everything else:
- **Every public word goes through STX compliance** before it ships. Hand over copy as a
  draft for review, never as final.
- **Never** bet / wager / odds / bonus / winnings / guaranteed / crypto / tokens / wallet,
  and never promise payouts. Sell the read, never the payout.

## The brand files (open the ones the task needs)

| File | Holds | Open when |
|---|---|---|
| `brand/voice-rules.md` | The idea, how we sound, words we use / never use, approved facts, before→after | Writing any copy |
| `brand/customer.md` | Who the customer is, why they pick us (partly TODO) | Deciding angle, message, offer |
| `brand/visual-identity.md` | Logo rules, colours + contrast, fonts, graphic language, formats | Any visual: ads, pages, images, email, video |
| `brand/creative-bar.md` | The idea-first bar, swap test, already-rejected looks, delivery | Any STX creative (social, ad, launch) |

**If a file still contains `TODO`, it isn't set up.** Don't invent brand facts to fill the
gap — that bakes in a fake voice. Run the matching setup workflow below first (or, if the
user just wants a quick draft, write it and say which file is missing).

## Setup workflows

### 1. Turn the user's writing into voice rules
Ask for their website copy and a few real emails/posts (pasted, uploaded or a URL).
Extract: tone (3–5 adjectives with what each means in practice), sentence habits, words we
use, words we never use, punctuation/formatting habits, and **3 before→after examples**
rewriting generic copy into their voice. Write to `brand/voice-rules.md`. Base every rule
on evidence in their writing; quote short phrases as proof.

### 2. Customer interview
Interview **one question at a time** (wait for each answer): who they are, what they're
trying to do, what they struggle with, what they've tried, why they pick us over
alternatives, objections before buying, words they use for the problem. Follow up on vague
answers. Write it up as one page in `brand/customer.md`.

### 3. Visual identity
Collect logo file(s), colour hex values, font names, and 3–5 examples of imagery they like.
Write to `brand/visual-identity.md`; put assets in `brand/assets/`. Hand colours/fonts to the
`ux-ui-design` skill as tokens.

## Producing on-brand work

1. Read `voice-rules.md` (and `customer.md` for anything persuasive).
2. Lead with the customer's problem in their words, not our features.
3. Draft, then check against "never use" words and the before→after examples.
4. Visuals: follow `visual-identity.md`; use `ux-ui-design` for layout and `motion` for
   anything animated.

### One product photo → ad set
Given one plain product photo and where they sell: make 4 ad images that vary style,
background and angle (keep the product itself accurate — no changed logos, labels or
shape), sized for that channel, plus one ~6-second video ad. Use whatever image/video
generation tool is installed (e.g. a Nano Banana MCP for images; the PDF used Higgsfield).
If none is installed, write the 4 image prompts + a shot-by-shot video script and say which
tool would generate them.

Channel sizes: Instagram/Facebook feed 1080×1350 (4:5) · Stories/Reels/TikTok 1080×1920
(9:16) · square 1080×1080 · Shopify/web banner 1920×1080 (check the theme).

## Gotcha Section
<!-- Specific mistakes made with this skill. Add immediately when they happen. -->
- Do not fill brand files with assumed facts; leave `TODO` and ask or run the setup workflow.
- Do not ask all customer-interview questions at once; one at a time, wait for the answer.
- Do not alter the product's logo, label text or shape in generated ad images.
- Do not redraw or retype the STX logo; use the files in `brand/assets/`. If they're not there, leave a placeholder and say the logo pack is needed.
- Do not set any text in STX Orange or Ink on Floodlight Navy; both fail contrast.
- Do not present example prices or markets as live; label them as examples.
