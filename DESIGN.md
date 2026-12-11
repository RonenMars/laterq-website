---
name: laterq
description: A launchd queue that runs Claude Code jobs on your Mac at a set time.
colors:
  night: "#0F0E2E"
  dusk: "#1E0E48"
  terminal: "#081030"
  line: "#381A7E"
  violet: "#7848C8"
  ink: "#F8F8F8"
  haze: "#B4A7BF"
  orchid: "#E0B0F0"
  magenta: "#F000C8"
  hotpink: "#F008E8"
  neon: "#88F838"
  amber: "#F8B838"
  light-bg: "#F7F4FC"
  light-surface: "#EEE7F9"
  light-card: "#FFFFFF"
  light-line: "#D6CCEA"
  light-rail: "#6A3FC0"
  light-ink: "#0F0E2E"
  light-haze: "#5B4E72"
  light-link: "#7A1FA2"
  light-action: "#B5009A"
  light-action-hover: "#97007F"
  light-on-action: "#FFFFFF"
  light-focus: "#2A720A"
  light-job: "#8A5300"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1rem + 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1rem + 2.5vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  h3:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0em"
  lede:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  small:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  stage:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  6: "24px"
  8: "32px"
  12: "48px"
  16: "64px"
  24: "96px"
components:
  button-primary:
    backgroundColor: "{colors.magenta}"
    textColor: "{colors.night}"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.hotpink}"
    textColor: "{colors.night}"
  button-primary-light:
    backgroundColor: "{colors.light-action}"
    textColor: "{colors.light-on-action}"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  button-primary-light-hover:
    backgroundColor: "{colors.light-action-hover}"
    textColor: "{colors.light-on-action}"
  job-card:
    backgroundColor: "{colors.night}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "32px"
  job-card-light:
    backgroundColor: "{colors.light-card}"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.lg}"
    padding: "32px"
  terminal-block:
    backgroundColor: "{colors.terminal}"
    textColor: "{colors.neon}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
  inline-code:
    backgroundColor: "{colors.dusk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "1px 6px"
---

# Design System: laterq

## Overview

The site lives inside the logo's world: a purple night city, neon signage, and small robots passing amber job cards along a line.
The page is that night sky; the copy sits on it the way the logo's wordmark does, white and confident; colour arrives only where the logo puts it: magenta for the thing to do, neon green for what a terminal prints, amber for a job.

Mode: three **Read**-mode pages with a **Persuade** first viewport on the home page.
The reader is a developer deciding whether to trust a tool with their Mac, so the copy is the product; the design's job is to make dense, careful technical prose easy to scan and the commands easy to copy.
Expression is spent in three places only: the hero, the job-type cards and the terminal blocks. Everything else is quiet.

Two themes, chosen by `prefers-color-scheme`. **Dark is the default and the brand**: the logo is a night scene, and the use scene is a developer's evening queue. Light is the alternative for readers whose system asks for it (see "Light theme" under Colors).
Some parts are dark in both themes, because they are the brand's night and the artwork lives on it: the nav bar, the footer, the hero art panel and the terminal blocks.

Build: three hand-written HTML files (`index.html`, `install.html`, `faq.html`), one CSS file, one ~20-line JS file for the copy buttons, self-hosted fonts and images.
**Nothing here needs a framework or a build step.** The content is three short Markdown files; convert them to HTML once by hand. The site works fully with JS off (copy buttons simply do not render).

### Content mapping rules

The copy files are approved and are rendered verbatim. Their structure maps to markup like this:

- The HTML comment "Page brief" in each file is for authors. It is never rendered.
- `# laterq` (home) is the site name: it becomes the logo image's accessible name and the `<title>` prefix, not a visible heading.
- `## Hero` is a structural label, not a visible heading. "**Headline:**", "**Subhead:**" and "**Call to action:**" are labels too: render only the text after them.
- `# Install` and `# FAQ` are the visible `<h1>` of their pages.
- Every other `##` is an `<h2>`, every `###` an `<h3>`.
- `---` rules in home.md are section boundaries, rendered as spacing (and the alternating surface below), not as `<hr>` lines.
- The closing GitHub link on each page is the page's end-of-page call to action (see Components).

Page titles: `laterq: Run Claude Code jobs on your Mac at a set time`, `Install · laterq`, `FAQ · laterq`.

## Colors

Every dark value was sampled from the original logo, `~/dev/laterq/assets/laterq.png` (1280×640), with a median-cut quantize of the whole image plus hue-band counts of saturated pixels (S ≥ 0.55, V ≥ 0.6), rounded to the dominant 8-step bucket.

| Token | Hex | Sampled from | Used for |
|---|---|---|---|
| `night` | `#0F0E2E` | The single most common colour in the image: the deep shadow of the sky and street | Page background |
| `dusk` | `#1E0E48` | Second most common: the mid sky behind the city | Raised surfaces: cards, the inbox panel, inline code |
| `terminal` | `#081030` | The laptop's terminal screen at left | Terminal/code block background |
| `line` | `#381A7E` | The building silhouettes and card outlines | Decorative 1px borders and dividers only (1.44:1, never carries meaning) |
| `violet` | `#7848C8` | The purple `job_02` / `job_03` cards | Card border on hover; the pipeline rail line (3.17:1 on `night`, passes 3:1 for non-text) |
| `ink` | `#F8F8F8` | The white "later" of the wordmark | Headings and body text |
| `haze` | `#B4A7BF` | The "SCHEDULE → QUEUE → DISPATCH" tagline | Secondary text, the `$` prompt, captions |
| `orchid` | `#E0B0F0` | The pale pink highlights on the robots' armour | Text links |
| `magenta` | `#F000C8` | The main robot's mohawk and coat trim, and the wordmark's "q" (the image's dominant accent, 44k px) | Primary button fill, link underlines, selection, the active nav marker |
| `hotpink` | `#F008E8` | The neon crown sign, top right | Primary button hover |
| `neon` | `#88F838` | The clock text "12:43" and the wordmark's underscore | Command text in terminal blocks, focus rings, the blinking cursor |
| `amber` | `#F8B838` | The `job_01` card and the cards the robots carry | Job-card accents, `<placeholder>` tokens in commands |

Left out: the hair cyan (`#30E0F0`). A fourth accent would dilute the three that carry meaning.

### Contrast (WCAG 2.x, every text/background pair this spec uses)

Normal text needs 4.5:1, large text (≥24px, or ≥18.66px bold) 3:1.

| Text | Background | Ratio | AA normal |
|---|---|---|---|
| `ink` | `night` | 17.61 | Pass |
| `ink` | `dusk` | 16.32 | Pass |
| `ink` | `terminal` | 17.54 | Pass |
| `haze` | `night` | 8.21 | Pass |
| `haze` | `dusk` | 7.61 | Pass |
| `haze` | `terminal` | 8.18 | Pass |
| `orchid` | `night` | 10.37 | Pass |
| `orchid` | `dusk` | 9.61 | Pass |
| `magenta` | `night` | 4.93 | Pass |
| `magenta` | `dusk` | 4.57 | Pass (narrowly: magenta text only at ≥ body size) |
| `neon` | `terminal` | 13.78 | Pass |
| `neon` | `night` | 13.84 | Pass |
| `neon` | `dusk` | 12.82 | Pass |
| `amber` | `night` | 10.60 | Pass |
| `amber` | `dusk` | 9.83 | Pass |
| `amber` | `terminal` | 10.56 | Pass |
| `night` | `magenta` (button) | 4.93 | Pass |
| `night` | `hotpink` (button hover) | 5.26 | Pass |
| `night` | `amber` | 10.60 | Pass |
| `night` | `orchid` (selection on links) | 10.37 | Pass |

Forbidden pair: `ink` on `magenta` is 3.57:1. The primary button is dark text on magenta, never white.
Non-text: `violet` on `night` is 3.17:1 (passes 3:1); `violet` on `dusk` is 2.94:1, so violet must not be the only boundary of anything interactive placed on `dusk`.

### Light theme

The logo's neon colours fail on a light page (raw `magenta` on white 3.79:1, `neon` on `light-bg` 1.24:1, `amber` 1.62:1), so light mode uses darker variants of the same three hues, still recognisably magenta, green and amber.
Backgrounds are lavender-tinted, not pure white, so the page still belongs to the purple world.

Implementation: components reference **roles** (CSS custom properties), never raw tokens. `:root` holds the dark values; `@media (prefers-color-scheme: light)` overrides them. Where this spec names a dark token for a component (say "`dusk` background"), it means that token's role, and light mode takes the light column.

| Role | Dark | Light | Light value derived from |
|---|---|---|---|
| `--bg` page | `night` `#0F0E2E` | `light-bg` `#F7F4FC` | `night`'s hue, near white |
| `--surface` alternate sections | `dusk` `#1E0E48` | `light-surface` `#EEE7F9` | `dusk`'s hue, light |
| `--card` cards, inbox panel, door layers | `night` `#0F0E2E` | `light-card` `#FFFFFF` | |
| `--line` decorative borders | `line` `#381A7E` | `light-line` `#D6CCEA` | `line`'s hue, light |
| `--rail` pipeline rail, card hover border | `violet` `#7848C8` | `light-rail` `#6A3FC0` | `violet`, darkened |
| `--text` | `ink` `#F8F8F8` | `light-ink` `#0F0E2E` | `night` itself |
| `--text-2` secondary | `haze` `#B4A7BF` | `light-haze` `#5B4E72` | `haze`'s hue, darkened |
| `--link` | `orchid` `#E0B0F0` | `light-link` `#7A1FA2` | `orchid`'s hue, darkened |
| `--link-underline`, nav marker | `magenta` | `light-action` | |
| `--action` button fill | `magenta` `#F000C8` | `light-action` `#B5009A` | `magenta`, darkened |
| `--action-hover` | `hotpink` `#F008E8` | `light-action-hover` `#97007F` | `magenta`, darker still |
| `--on-action` button text | `night` | `light-on-action` `#FFFFFF` | |
| `--focus` focus ring | `neon` `#88F838` | `light-focus` `#2A720A` | `neon`, darkened |
| `--job` job accent: icons, bullets, lead-ins | `amber` `#F8B838` | `light-job` `#8A5300` | `amber`, darkened |
| `--job-border` | `amber` at 40% | `light-job` at 35% | |
| `--code-bg` inline code | `dusk` (on `night`), `night` (on `dusk`) | `light-surface` (on `light-bg`), `light-card` (on `light-surface`) | |

Fixed in both themes (they never take the light column): nav, footer, hero art panel and terminal blocks all use the dark tokens, so their contrast is the dark table's.

#### Light contrast (every text/background pair light mode uses)

| Text | `light-bg` | `light-surface` | `light-card` | AA normal |
|---|---|---|---|---|
| `light-ink` | 17.19 | 15.53 | 18.71 | Pass |
| `light-haze` | 6.95 | 6.28 | 7.56 | Pass |
| `light-link` | 7.58 | 6.85 | 8.25 | Pass |
| `light-job` | 5.82 | 5.25 | 6.33 | Pass |
| `light-action` (as text, if ever) | 5.62 | 5.08 | 6.12 | Pass |
| `light-focus` (as text, if ever) | 5.50 | 4.97 | 5.98 | Pass |

| Text | Background | Ratio | AA normal |
|---|---|---|---|
| `light-on-action` `#FFFFFF` | `light-action` (button) | 6.12 | Pass |
| `light-on-action` `#FFFFFF` | `light-action-hover` | 8.01 | Pass |
| `#FFFFFF` | `light-action` (selection) | 6.12 | Pass |

Non-text (needs 3:1): `light-focus` ring 5.50 / 4.97 / 5.98 and `light-rail` 6.26 / 5.65 / 6.81 on bg / surface / card, all pass. `light-line` is 1.41:1 and stays decorative.

**Forbidden in light mode:**

- Any raw dark accent as text or meaningful mark on a light background: `magenta` (3.48:1 on `light-bg`), `hotpink`, `neon` (1.24:1), `amber` (1.62:1), `haze` (2.09:1), `orchid` (1.66:1).
- `light-on-action` white on raw `magenta` (3.79:1): the light button is white on `light-action`, never on the logo magenta.
- `light-line` as the only boundary of anything interactive.
- The wordmark SVG on any light background: its "later" is `#FFFFFF` and its underscore `#88FF38` (1.18:1 on `light-bg`). It only ever sits on the nav and footer, which are `night` in both themes, so no dark-ink variant is needed and the artwork is never recoloured.

### Named rules

- **Colour means something.** Magenta = act. Neon = a terminal printed it, or you are focused here. Amber = a job. Don't use any of them as decoration outside those meanings.
- **No gradients on text.** The sky can carry one quiet radial glow (see Elevation); type never does.

## Typography

All three faces are free (SIL Open Font License) and self-hosted as WOFF2 subsets (Latin), `font-display: swap`. No Google Fonts CDN request.

- **Display: Archivo** (variable, `wght` 100–900, `wdth` 62–125, with italics). Headings use weight 800 at `wdth` 112, which gets close to the logo's wide, heavy, forward-leaning wordmark. `h1` and `h2` are *italic*, echoing the wordmark; `h3` is upright 700 at `wdth` 100.
  We do not set the word "laterq" in Archivo anywhere: the wordmark is the logo artwork, always.
- **Body: Atkinson Hyperlegible Next** (variable `wght`). Built for legibility, with distinct `l`/`I`/`1` and `0`/`O`, which matters in prose full of paths, flags and folder names.
- **Mono: JetBrains Mono** (variable `wght`). For code, commands, file paths, job-type identifiers, tool names and the pipeline stage labels (which are the logo's tagline).

### Scale and line heights

Base: `html { font-size: 100% }`, body text 17px.

| Role | Face | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Hero headline (`h1` on home) | Archivo italic, wdth 112 | `clamp(2.25rem, 1rem + 5vw, 4rem)` (36→64px) | 800 | 1.05 | -0.02em |
| Page `h1` (Install, FAQ) | Archivo italic, wdth 112 | `clamp(2.25rem, 1rem + 4vw, 3.5rem)` | 800 | 1.05 | -0.02em |
| `h2` | Archivo italic, wdth 112 | `clamp(1.75rem, 1rem + 2.5vw, 2.75rem)` (28→44px) | 800 | 1.1 | -0.015em |
| `h3` | Archivo, wdth 100 | 1.375rem (22px) | 700 | 1.25 | 0 |
| Lede (hero subhead, page intros) | Atkinson Next | 1.25rem (20px) | 400 | 1.5 | 0 |
| Body | Atkinson Next | 1.0625rem (17px) | 400 | 1.6 | 0 |
| Bold in body | Atkinson Next | inherit | 700 | inherit | 0 |
| Small (footer, captions) | Atkinson Next | 0.875rem (14px) | 400 | 1.5 | 0 |
| Code block | JetBrains Mono | 0.9375rem (15px) | 400 | 1.6 | 0 |
| Inline code | JetBrains Mono | 0.9em of parent | 450 | inherit | 0 |
| Stage label | JetBrains Mono, uppercase | 0.875rem (14px) | 500 | 1.4 | 0.14em |

- Prose measure: `max-width: 68ch`.
- `text-wrap: balance` on `h1`–`h3`; `text-wrap: pretty` on paragraphs.
- Space above a heading is 2× the space below it (`h2`: 64px above / 24px below on desktop; `h3`: 40px / 12px).
- Times and durations ("21:15", "60 seconds", "$2") use `font-variant-numeric: tabular-nums` where they sit in mono.
- The copy writes one sentence per line in Markdown. Those lines join into normal paragraphs; blank lines are paragraph breaks.

### Named rules

- **Mono is for things you could type.** Commands, paths, flags, job types, tool names, and the tagline's three stage words. Never for labels, eyebrows or decoration.
- **No eyebrows.** No small label above any heading.

## Layout

### Grid and breakpoints

Mobile-first. Three breakpoints:

| Name | Min width | Columns | Gutter | Side margin |
|---|---|---|---|---|
| base (mobile) | 0 | 4 | 16px | 20px |
| `md` (tablet) | 640px | 8 | 24px | 32px |
| `lg` (desktop) | 1024px | 12 | 32px | 48px |
| `xl` cap | 1280px | 12 | 32px | auto, content max 1184px |

Section vertical padding: 64px base, 96px from `lg`.
Prose columns never exceed 68ch even inside a wide grid area.
Check every page at 360px, 768px, 1024px and 1440px with the real copy: the longest unbroken strings are the commands and `~/.config/laterq/policy.json`; code blocks scroll horizontally, inline code may break (`overflow-wrap: anywhere` on inline `code` only).

Surfaces alternate by section on the home page (`night`, then `dusk`, then `night`…) so the `---` boundaries in the copy read without rules. FAQ and Install stay on `night` throughout.

### Home (`index.html`, from home.md)

1. **Nav** (component below).
2. **Hero.** Mobile: the art-directed logo crop (see Assets) full width; below it the headline as `h1`, the subhead as a lede in `ink`, then the primary button "Read the code on GitHub" and "MIT licensed." in `haze` small text beside it (below it on mobile).
   Desktop (`lg`): the full banner (2:1) spans the 12 columns at the top of the viewport (never wider than 1280 CSS px), the headline and subhead sit below it in columns 1–8, the button and licence line in columns 9–12, bottom-aligned with the subhead.
   In light mode the art sits in a `night` panel (`rounded.lg`, `overflow: hidden`, the sky glow inside it) on the light page: the art is never recoloured, filtered or inverted. The headline, subhead and button below it take the light roles.
   The headline, not the art, must be readable in the first viewport at 1440×900: logo height ≈ 590px at 1184px wide, so cap the logo at `max-height: 56vh` with `object-fit: cover; object-position: 30% 50%` (keeps the wordmark and main robot), leaving room for the headline.
3. **What it does** (`h2`, surface `dusk`). Two paragraphs of prose. The first paragraph's four problem sentences stay as one paragraph. Single column, 68ch, left-aligned in columns 1–8 on desktop. No illustration.
4. **How it works** (`h2`, surface `night`). Directly under the `h2`, the line "**Schedule → queue → dispatch.**" is rendered as the stage rail: the three words in the stage-label style (uppercase JetBrains Mono, `haze`), arrows as SVG in `violet`, exactly like the logo's tagline. It is the bold paragraph from the copy, restyled, not new text.
   Then the three stages, `h3` Schedule / Queue / Dispatch. Desktop: each stage is a row, `h3` in columns 1–3 (set in the stage-label style at 1.125rem, `ink`, so it reads as the rail's step), content in columns 4–11. A 1px `violet` vertical line runs down the left of columns 1–3, connecting the three stages. Mobile: stacked, the line runs down the left edge with the `h3` beside a 10px `violet` dot.
   The `later --at 21:15 …` command is a terminal block inside Schedule.
5. **Job types** (`h2`, surface `dusk`). Job-type cards (component below), laid out by content weight, not as an equal grid:
   - "Prompt jobs": full width card. Its prose in columns 1–7, the limits list ("Each prompt job runs with a fixed limit set:" and its six bullets) in columns 8–12 on desktop; stacked on mobile. The two-sentence hooks warning closes the card full width.
   - "Kinds: web-test and web-accounts": full width card, same split (prose left, the two kind bullets right), gate paragraph full width below.
   - "merge-pr", "push-prs", "deploy": three cards in one row at `lg` (4 columns each), two-up at `md` with deploy wrapping, stacked on mobile. Equal height per row is fine here: the three are siblings of similar length.
   - "Push hours": not a card. A plain `h3` plus its three sentences directly under the row of three, full width, `ink` text, with a 1px `line` top border, because it qualifies those three cards.
6. **The inbox approval step** (`h2`, surface `night`). Desktop: two columns. Left (1–6): the opening two paragraphs and "Why it exists" paragraph. Right (7–12): the "These always wait in the inbox:" sentence and its four bullets inside an inbox panel: `dusk` background, `rounded.lg`, 1px `line` border, a 24px amber inbox icon (SVG) at top left, bullets marked with small amber squares (`rounded.sm`, 6px). Mobile: stacked, panel second.
7. **The MCP door** (`h2`, surface `dusk`). Opening paragraphs (door, `later` stays the only producer) in 68ch.
   "What protects it:" and its four bullets become the request path: a vertical ordered stack of four layers, each a `night` panel with 1px `line` border, joined by a 1px `violet` connector with a small downward arrow between layers, in the copy's order (Cloudflare Access → door → container → intake). Each layer's bold lead-in ("**Cloudflare Access**") is its title in `ink` 700; the rest of the sentence follows in body text. The order is real (a request passes through them in sequence), so the stack is an `<ol>`.
   The five tool names render as inline code in the sentence as written. The last three paragraphs follow in 68ch.
8. **End call to action** (surface `night`): the closing "Read the code on GitHub" link as a primary button, centred, 96px vertical padding, with the stage rail (decorative, `aria-hidden`) above it at 50% opacity.
9. **Footer.**

### Install (`install.html`, from install.md)

Single column, prose in 68ch, the whole page on `night`. Steps are a real sequence, so their numbers stay.

1. **Nav.**
2. **Header.** `h1` "Install"; the two intro sentences as a lede in `ink`. "(see the FAQ)" links to `faq.html#can-i-use-it-as-is`, the question that lists the owner-specific parts.
3. **Before you start** (`h2`). "You need:" then the six-item list. Each item's leading noun stays as written; tool names (`jq`, `gh`) are inline code. No icons per item.
4. **Steps 1–5** (`h2` each, keeping the copy's "1. Get the code" numbering as text). Desktop: the step number is pulled into the left margin in Archivo 800 italic, `violet`, at `h2` size, hanging outside the 68ch column, so the column edge stays clean. The `h2` still contains the full text "1. Get the code" for screen readers and copy-paste; the hang is CSS (`::first-letter` is not enough for two-digit numbers, so wrap the number in a `<span>` at build).
   Commands are terminal blocks. The "It does three things:" list in step 2 is an `<ol>`, in body style. The `policy.json` keys in step 3 are a definition-style list: key in inline code, `ink` 700 weight, then its description.
5. **Run the tests** (`h2`), terminal block, then "Full reference:" line with the path as inline code.
6. **End call to action:** "Open the repo on GitHub" as the primary button, left-aligned to the column.
7. **Footer.**

Mobile: margin numbers move inline before the heading text; nothing hangs.

### FAQ (`faq.html`, from faq.md)

The page exists to state limits plainly, so **every answer is visible**: no accordion, no `<details>`. Hiding the answers would hide exactly the limits the page is for, and the answers are short.

1. **Nav.**
2. **Header.** `h1` "FAQ". Below it, an on-page index: the eleven questions as a plain list of anchor links in `orchid`, two columns at `lg`, one below. No JS.
3. **Questions.** Each `##` question is an `h2` with an `id` slug (e.g. `does-it-run-on-linux-or-windows`) and a hover-revealed `#` anchor link in `haze` after it.
   Answers that open with a one-word verdict ("No.", "MIT.", "It fails or stalls.", "The commit fails.", "It was not built for that.") render that first line in Archivo 700, 1.25rem, `ink`, as the answer's first paragraph; the rest follows in body text. This is styling the existing first sentence, not adding a label.
   "Can I use it as is?" carries the longest list (seven owner-specific parts): render it as a list with the bold lead-ins in `amber` 700, since each one is a thing in the scripts the reader must change.
   Questions are separated by 1px `line` rules with 48px above and below.
4. **End call to action:** "Read the code on GitHub" primary button.
5. **Footer.**

## Elevation & Depth

Depth comes from the night: surfaces step lighter as they come forward (`night` → `dusk`), with 1px `line` borders. Not from heavy shadows.
In light mode the steps run `light-surface` → `light-card` (white comes forward) and the card shadow lightens to `0 12px 32px -12px rgb(15 14 46 / 0.14)`.

- **Card shadow** (job cards, inbox panel, terminal blocks): `0 12px 32px -8px rgb(5 3 20 / 0.6)`. Offset and soft, never a zero-offset halo.
- **Sky glow:** the hero section only, a single radial gradient behind the logo from `rgb(240 0 200 / 0.10)` at 0% to transparent at 60%, so the logo's edge melts into `night` instead of cutting off. Nowhere else.
- **Neon glow**, the one licensed halo, because the logo's clock and underscore glow: `text-shadow: 0 0 12px rgb(136 248 56 / 0.45)` on the terminal cursor only. Not on text, buttons or cards.

## Shapes

- Radii: `sm` 4px (inline code, list squares), `md` 8px (buttons, nav focus), `lg` 12px (cards, panels, terminal blocks). The logo's cards and screens are softly rounded; nothing is pill-shaped and nothing is sharp.
- Borders are 1px. No thick coloured side borders on cards, list items or callouts.
- Icons: one set, [Lucide](https://lucide.dev) (ISC licence), inline SVG, 1.75px stroke, 20px (24px for the inbox icon), `currentColor`. Used: `arrow-right` (stage rail), `arrow-down` (door path), `play` (job card), `inbox`, `copy`, `check`, `external-link`, `hash`. Nothing else.

## Components

### Nav

- A bar 64px tall, `night` background in both themes (it is the wordmark's plate), sticky at the top with a 1px `line` bottom border that appears only once the page has scrolled (CSS `animation-timeline: scroll()` where supported; otherwise always on). No blur.
- Left: `assets/laterq-logo.svg` (556×118 vector wordmark: "later" `#FFFFFF`, "q" `#F000C5`, "_" `#88FF38`), 28px tall, as an `<img>` linking to `index.html`, `alt="laterq home"`.
- Right: three text links: "Install", "FAQ", "GitHub" (GitHub with the `external-link` icon, `aria-hidden`). Body face, 1rem, 500 weight, `ink` (dark tokens in both themes, like the bar); the current page gets `aria-current="page"` and a 2px `magenta` underline 6px below the text.
- They should fit at 320px wide (wordmark 132px at 28px tall + three links ~170px + gaps); verify at build. If they do not, drop the wordmark to 22px before adding a menu button. No JS.
- A "Skip to content" link is the first focusable element, visible on focus.

### Hero with the logo

- The art is an `<img>` inside a `<picture>`, from the master `assets/laterq-banner-1774.png`: AVIF, then WebP, then PNG; mobile crop below `md`, full art from `md`, with `srcset` offering the 1280w and 1774w exports.
- `alt`: "laterq: a robot points a queue of timed job cards toward its crew, who carry the cards to be dispatched." The wordmark in the art is the site name, so the `alt` starts with it.
- `width`/`height` attributes set (1774×887, and the crop's 1053×887) so nothing shifts on load; `fetchpriority="high"`, no lazy loading.
- The image is never overlaid with text: its detail is too busy to hold readable type.
- Headline, subhead, primary button and "MIT licensed." as described under Home.

### Primary button

The only button style. Used for the GitHub calls to action.

- Dark: `magenta` fill, `night` text (4.93:1). Light: `light-action` fill, white text (6.12:1). Body face 1.0625rem 700, padding 14px 24px, `rounded.md`, trailing `external-link` icon.
- Hover: `hotpink` fill (5.26:1); light: `light-action-hover` (8.01:1). Active: translateY(1px). Focus: the focus ring below.
- It is a link (`<a>`), not a `<button>`, because it navigates.

### Links

- Inline links: `orchid` text, underline in `magenta` at 1px thickness, `text-underline-offset: 3px`. Hover: underline thickens to 2px. Visited: same as unvisited.

### Focus ring

- Every focusable element: `outline: 2px solid var(--focus); outline-offset: 3px; border-radius` matching the element. Dark `neon`: 13.84:1 on `night`, 12.82:1 on `dusk`. Light `light-focus`: 5.50:1 on `light-bg`, 4.97:1 on `light-surface`, 5.98:1 on `light-card`. Inside the always-dark nav, footer and terminal blocks the ring is `neon` in both themes. `:focus-visible` only.

### Job-type cards

Echo the logo's job cards: a dark card with an amber edge, a play mark, a name.

- `--card` background (dark: `night`, one step darker than the `dusk` section, like the logo's cards against the sky; light: white on `light-surface`); 1px `amber` border at 40% opacity (`rgb(248 184 56 / 0.4)`), `rounded.lg`, padding 32px (24px on mobile), card shadow.
- Header row: a 16px `amber` `play` icon (`aria-hidden`), then the `h3`. Job-type identifiers in the `h3` text (`merge-pr`, `push-prs`, `deploy`, `web-test`, `web-accounts`) are set in JetBrains Mono 600 because they are names you type; plain words ("Prompt jobs", "Kinds:", "and") stay in Archivo.
- Bulleted lists inside cards: bullets are 6px `amber` squares. The bold lead-ins in the kind list ("**web-test**") are mono 600, `amber`.
- The cards are not links and have no hover state.

### Terminal block (install commands and the `later` example)

Looks like the laptop screen in the logo. Dark in both themes: in light mode it reads as a dark screen set into the light page, and every colour inside it keeps its dark-table contrast.

- Container: `terminal` background, 1px `line` border, `rounded.lg`, card shadow.
- Title bar: 32px tall, three 10px dots at left in `magenta`, `amber`, `neon` (the logo's terminal has exactly these three), `aria-hidden`. At right, the copy button. No title text.
- Body: `<pre><code>`, JetBrains Mono 15px / 1.6, padding 20px 24px, `overflow-x: auto`, no wrapping (commands must not reflow).
- Each command line starts with a `$ ` prompt in `haze`, generated with CSS `::before` so it is neither selected nor copied. The command itself is `neon`. Placeholders such as `<worktree>`, `<repo>`, `<slug>` and `<prompt>` are wrapped in a `<span>` and set in `amber`, so the reader sees what to replace.
- The test loop (`for t in scripts/test-*.sh; do …`) is one command on one line: one `$`.
- No syntax-highlighting library: the commands are short and the three colours above are the whole highlighting scheme.
- **Copy button:** a `<button>` with the `copy` icon and visible text "Copy", `haze`, small text; on click it copies the block's text (without prompts) via `navigator.clipboard.writeText`, swaps to the `check` icon and "Copied" for 2 s, and announces "Copied" through an `aria-live="polite"` region. The button is inserted by the JS, so with JS off there is no dead control.
- Keyboard: the `<pre>` gets `tabindex="0"` when it overflows, so it can be scrolled with arrow keys.

### Inline code

- JetBrains Mono 0.9em weight 450, `ink` on `dusk` (on `dusk` sections: `night` background), padding 1px 6px, `rounded.sm`, `overflow-wrap: anywhere`.

### FAQ

As specified under the FAQ page: an anchor index, every answer open, `h2` questions with `id`s and hover `#` anchors, verdict-first first lines, `line` dividers. No accordion and no JS.

### Footer

- `night` background in both themes, 1px `line` top border, padding 48px top / 64px bottom. Footer text uses the dark tokens in both themes.
- Left: `assets/laterq-logo-with-subtitle.svg` (the wordmark with its "SCHEDULE → QUEUE → DISPATCH" tagline), 48px tall, `alt="laterq"`. The tagline is part of the artwork, so no separate stage rail is drawn here.
- Right: the same three links as the nav, in small text.
- Bottom line: "MIT licensed." in small `haze` text (the copy's own licence line).
- Nothing else: no newsletter, no social icons, no "made with".

### Browser surfaces

- `color-scheme: dark light` on `:root` (dark first, so a browser with no preference gets dark), with `<meta name="color-scheme" content="dark light">`.
- `::selection`: dark `magenta` background, `night` text (4.93:1); light `light-action` background, white text (6.12:1).
- `caret-color: var(--focus)`.
- `scrollbar-color`: dark `violet` on `night`; light `light-rail` on `light-bg`.
- `accent-color: var(--action)`.
- `theme-color`: two meta tags, `media="(prefers-color-scheme: dark)"` and `media="(prefers-color-scheme: light)"`, both `#0F0E2E`, because the browser chrome meets the nav bar, which is `night` in both themes.
- Favicon: see Assets.

### Motion

Minimal. One authored moment, plus state feedback.

- **The moment:** the first terminal block on each page ends with a block cursor (`▍` drawn as an 0.6em × 1.1em `neon` box via `::after`, with the licensed neon glow), blinking with `steps(1)` at a 1.1s period, echoing the "laterq_" underscore and the logo's "> █". Only the first terminal block on the page gets it.
- **State feedback:** links, buttons and the copy button transition `color`, `background-color` and `text-decoration-thickness` over 120ms `cubic-bezier(0.16, 1, 0.3, 1)`. The primary button's active state moves 1px.
- **Anchors:** `scroll-behavior: smooth` for the FAQ index, with `scroll-margin-top: 80px` on headings so they clear the sticky nav.
- Nothing animates on page load or on scroll-into-view. Content is visible from the first paint.

`@media (prefers-reduced-motion: reduce)`:

- The cursor is solid, not blinking.
- `scroll-behavior: auto`.
- All transitions are `0s` (state changes still happen, instantly).

### Assets

Committed in `assets/` (the sources; derived exports are made at build):

- `assets/laterq-banner-1774.png`: the hero master, 1774×887, the logo art with the laptop's third-party mark painted out.
- `assets/laterq-logo.svg`: the vector wordmark "laterq_", 556×118. Nav.
- `assets/laterq-logo-with-subtitle.svg`: the wordmark plus the "SCHEDULE → QUEUE → DISPATCH" tagline, 556×160. Footer.

**No Apple mark or any other third-party mark may appear in any asset**, now or later. Not used, and not to be added: `laterq-cyberpunk-banner.svg` (a 2.7 MB pixel trace that still shows the Apple logo).

The SVGs' colours differ from the tokens by a shade: `#88FF38` against `neon` `#88F838`, `#F000C5` against `magenta` `#F000C8` (the subtitle SVG also uses `#F5F0FF` for the tagline and `#DB34E9` for its arrows). Keep the artwork as it is; the tokens stay as sampled. The difference is not visible side by side.

To produce at build, or by hand:

1. **Hero, web formats.** From the 1774 master: 1280w and 1774w (the master is a 1.39× retina source; there is no 2560 master, and nothing is upscaled), each as AVIF, WebP (cwebp, q 82) and PNG.
2. **Mobile hero crop.** The box x 0–760, y 0–640 from the 1280 version, scaled ×1.3859 onto the master: x 0–1053, y 0–887 (1053×887). Wordmark, tagline, terminal and the main robot with its job list. Same artwork, cropped, not redrawn; AVIF/WebP/PNG.
3. **Wordmark:** use the committed SVGs as they are, no export needed.
4. **Favicon:** a hand-written SVG, the "q_" pair: a `neon` "q" and underscore on a `night` rounded square (the wordmark's last letter and its cursor). Plus a 180×180 PNG `apple-touch-icon` rendered from it.
5. **Open Graph / social card:** the 1280w PNG export of the banner (1280×640, 2:1) with `og:image:alt` matching the hero `alt`. No separate card.
6. **Icons:** the eight Lucide icons listed under Shapes, inlined as SVG.
7. **Fonts:** WOFF2 Latin subsets of Archivo (roman + italic), Atkinson Hyperlegible Next and JetBrains Mono, self-hosted with their OFL licence files.

Leave out:

- New robot characters, mascot poses or illustrations per section. The logo's cast stays in the logo; drawing new ones invites off-model art.
- Stock photos, screenshots of the terminal, video, Lottie or animated mascots.
- The logos or marks of Claude, Codex, Cursor, Cloudflare, GitHub or Apple: the copy names them in text, and text is enough.
- Emoji and Unicode symbols standing in for icons (the `→` arrows in the stage rail are SVG, not glyphs).
- Testimonials, star counts, badges, usage metrics: none are in the copy.
- Any Apple or other third-party mark in any image.
- Third-party scripts, font CDNs, and analytics (none were asked for; add analytics later as a separate decision).

## Do's and Don'ts

### Do

- Render the approved copy verbatim; restyle a sentence, never reword it.
- Keep colours to their meanings: magenta acts, neon is terminal output and focus, amber is a job.
- Keep every answer and every limit visible: this site earns trust by not hiding anything.
- Use mono only for things a reader could type.
- Test the real copy at 360, 768, 1024 and 1440px; commands scroll, prose never does.

### Don't

- Don't put white text on raw magenta (3.57:1 dark, 3.79:1 on the light button's white): dark buttons are `night` on `magenta`, light buttons are white on `light-action`.
- Don't use the raw neon accents as text on the light theme's backgrounds; use their light variants.
- Don't recolour, invert or filter the hero art or the wordmark for light mode.
- Don't put any text on the logo art.
- Don't use eyebrows, kickers or section numbers (the install steps keep their numbers because they are a sequence).
- Don't make the job-type section an equal grid of identical cards; size cards by their content.
- Don't add glow beyond the terminal cursor, gradients on text, glassmorphism or hard offset shadows.
- Don't add animation on load or on scroll.
