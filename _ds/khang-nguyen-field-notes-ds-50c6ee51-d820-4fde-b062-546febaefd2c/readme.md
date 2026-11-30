# Khang Nguyen — Field Notes Design System

Personal brand + portfolio system for **Khang Nguyen**, a UX and business-analytics student at Purdue University. The site presents case studies that mix user research with data analysis, so the system pairs a **scrapbook / field-journal aesthetic** with a **hand-inked data-viz kit**.

## Sources
Built from three inspiration screenshots only (no codebase, no Figma, no logo). They are *not* Khang's brand — used purely as a mood reference:
- `uploads/Screenshot 2026-11-05 at 15.35.20.png` — "Field Notes" journal shop: kraft torn paper, taped photos, lined to-do list, handwritten headline.
- `uploads/Screenshot 2026-11-05 at 15.35.25.png` — collage template: grid paper, butterfly collage, sky-blue marquee band, serif headlines.
- `uploads/Screenshot 2026-11-05 at 15.39.52.png` — "Sapphic Bar Index": condensed caps hero, ticket + vinyl stickers in pink/orange/mustard/cobalt/sage, numbered index rows with circled scores.

The user asked to keep it **colorful** (not just brown/cream) and to add **graphics for visualizing data**.

## Products
- **Portfolio website** — `ui_kits/portfolio/` (home, case study, about, contact).

---

## CONTENT FUNDAMENTALS
- **Voice:** first person ("I"), warm, curious, a little self-deprecating. Talks *to* the reader as "you" only in CTAs. Reads like a researcher's notebook, not a résumé.
- **Framing device:** everything is "field notes", an "index", "issue 004", "the key". Projects are *investigations*; findings are *evidence*.
- **Humor:** dry asides in small print — "Ranked by a highly qualified team of one (me)", "Made with paper, tape & SQL", "too much boba".
- **Numbers are characters:** lead with a concrete stat ("1,204 swipes", "52% → 88%"). Always real units.
- **Casing:** hero titles UPPERCASE (Bebas); labels/buttons mono UPPERCASE with tracking; serif headlines in sentence case; handwriting lowercase-ish and casual ("users skipped step 2 !!").
- **Length:** headlines ≤ 8 words; body 1–3 short sentences; field-note bullets ≤ 6 words.
- **Emoji:** never. Use ✳ / → / ✓ unicode and Phosphor icons instead.
- Examples: "Half spreadsheet, half sketchbook." · "Good data is meant to be shared." · "Grab a coffee?" · "Round 3 = when I killed the calendar picker. Huge jump!"

## VISUAL FOUNDATIONS
- **Color:** cream paper page (`--paper-100`) + ink (`--ink-900`) do the structure; **five saturated sticker colors** — tomato, cobalt, mustard, pink, sage (+ sky, peach) — carry all the joy. Every viewport should show at least 2–3 sticker colors. Kraft brown is a supporting surface, never dominant. Tints (200) for fills, 700 for text on tints. Chart series follow `--chart-1…6`.
- **Type:** Bebas Neue (hero caps, big numbers) · Young Serif (section headlines) · Courier Prime (body, labels, buttons) · Instrument Sans (long prose, forms) · Gochi Hand (annotations, captions, sticky notes). Handwriting never for paragraphs.
- **Backgrounds:** subtle SVG paper grain on everything (`--tex-noise`); grid paper and lined paper for "working" panels (charts, forms). No gradients, no full-bleed photography — imagery is always a *print* (polaroid or vintage) taped onto the page.
- **Collage layout:** elements overlap, tilt (`--tilt-*`, ±1–10°), and are held by tape. Structure underneath is strict: 1200px max, ink horizontal rules (1.5px) divide sections, index rows use a fixed 4-column grid. Chaos on top, grid underneath.
- **Torn paper:** `clip-path` tokens (`--torn-all/top/bottom/right/soft`) with `drop-shadow` so the shadow follows the rip.
- **Shadows:** `--shadow-paper` (resting sheet), `--shadow-lift` (photos/dialogs), `--shadow-sticker` (tight vinyl), `--shadow-hard` (3px ink offset — KPI cards, toasts, hover). No inner shadows except the vintage photo vignette.
- **Borders:** 1.5px ink is the standard keyline. Stickers get a 4px white die-cut edge + inner keyline in the 700 shade.
- **Radii:** paper is square (0). Inputs/buttons 2px, stickers 8–14px, ovals/circles 50%. Pills only for switches.
- **Cards:** paper sheet, no border, grain, paper shadow, optional tape + tilt. Data cards (StatCard) are the exception: ink border + hard shadow, like an index card.
- **Hover:** lift −1px with a hard offset shadow (primary button's shadow is tomato); icon buttons wiggle −8°; arrows nudge right 3px. Links go tomato-700.
- **Press:** translate +1px,+1px (pressed into paper). No color flash.
- **Animation:** small and springy (`--ease-paper` overshoot, 120–420ms). Marquee band is the only continuous motion. No fades on scroll, no parallax.
- **Transparency/blur:** only tape (semi-opaque) and the dialog backdrop (ink 45%). No backdrop-blur.
- **Imagery vibe:** warm, slightly desaturated + sepia (filter on Photo), film grain; vintage prints get a dark border and burnt vignette.
- **Data viz:** charts look hand-inked: SVG displacement filter wobbles strokes, 1.8px ink outlines, sticker fills, pencil-hatch areas, handwritten value labels and arrow annotations. One story per chart (`highlight` + `note`).

## ICONOGRAPHY
- **Phosphor Icons** (regular / bold / fill) loaded from CDN (`unpkg.com/@phosphor-icons/web@2.1.1`) via `tokens/fonts.css`; use `<Icon name="map-pin" />` or `<i class="ph ph-map-pin">`. Chosen because its thin, rounded line matches the simple line icons in the references. **Substitution — no icon set was provided.**
- Fill weight for map pins/hearts/push-pins; bold at ≤14px and inside buttons.
- Unicode: ✳ (separator/asterisk notes), → (arrows in copy), ™ (playful). No emoji.
- No logo exists. The wordmark is the name set in type: Gochi Hand two-line stack (nav) or a Bebas "KHANG NGUYEN™" block (see `guidelines/wordmark.html`). Don't draw a mark.
- No illustrations/photos were provided; `Photo` renders striped placeholders. Supply real photos (portrait, campus, process shots) and doodle illustrations (e.g. pressed-flower line art like the reference) to `assets/`.

## Fonts (substitutions)
All from Google Fonts via `@import` (no font binaries supplied): Bebas Neue, Young Serif, Gochi Hand, Courier Prime, Instrument Sans. Nearest matches to the references, not exact.

---

## Index
- `styles.css` — entry; imports `tokens/fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `textures.css` (also defines helper classes `.kn-page .kn-hero .kn-h1 .kn-h2 .kn-h3 .kn-hand .kn-body .kn-prose .kn-label .kn-grid .kn-lined .kn-torn`).
- `guidelines/` — foundation specimen cards (colors, type, spacing, radii, shadows, tilt, textures, torn edges, tape, wordmark).
- `components/` — React primitives (each with `.d.ts`, `.prompt.md`, and a directory card).
- `ui_kits/portfolio/` — portfolio click-through.
- `thumbnail.html`, `SKILL.md`.

## Components
- **core/** — Button, IconButton, Icon, Tag, Tabs
- **forms/** — Input, Checkbox, Switch, Select
- **paper/** — PaperCard, Photo, Tape, StickyNote, Ticket, NoteList
- **stickers/** — Sticker, ScoreBadge
- **dataviz/** — BarChart, LineChart, DonutChart, StatCard, Meter
- **feedback/** — Dialog, Toast, Tooltip
- **navigation/** — NavBar, Marquee

No source component library existed, so this is an authored set. Intentional additions beyond the standard set: Paper/Sticker families (core of the aesthetic) and the dataviz family (user requested graphics to visualize data).
