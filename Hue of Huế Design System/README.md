# Hue of Huế — Design System

> **Hue of Huế** is a digital tourism & cultural brand for **Huế**, the former imperial
> capital of Vietnam. The name is a bilingual pun: *hue* (a color) of *Huế* (the city).
> The whole identity is built on that idea — the city is told as a spectrum of colors,
> and each **hue** opens onto a facet of its culture.

The flagship product is a long-scroll **marketing homepage** (`Hompage – 5`, 1920px wide)
that walks the visitor down through five color-coded "chapters," each a full-bleed band in
one of the brand's signature hues, plus a featured-events section and footer.

## The Five Hues (Ngũ Sắc) — the organising idea

| Hue | Color | Chapter (VN) | Theme |
|---|---|---|---|
| 🔴 Đỏ — Red | `#B7352A` | **Ẩm thực phong phú** | Cuisine — street food to royal court dishes |
| 🟡 Vàng — Gold | `#C99A3A` | **Thếp vàng di sản** | Heritage — 8 UNESCO world heritage sites |
| 🟣 Tím — Purple | `#6E4A7E` | **Bề dày tín ngưỡng** | Spirituality — 300+ temples & pagodas |
| 🟢 Lục — Green | `#4F6B4A` | **Phong tục tập quán** | Customs & traditions |
| 🔵 Lam — Blue | `#5F8FA3` | **Giao thoa di sản & tương lai** | Where heritage meets the future |

Gold is the **master brand color** (the logo, the hero, the first CTA); the other four are
chapter accents. A warm **brown** `#554539` grounds the "Featured this month" events band.

---

## Sources

- **Figma file:** `HueofHue.fig` (mounted read-only). The single meaningful frame is
  `HueofHue_01---06-02-2026 › Hompage – 5` (node `1:1216`, 1920 × 7784). `Page-1` is empty.
- **Logo:** `uploads/Hueof Hue Logo.png` → copied to `assets/logo/`.
- This README, `colors_and_type.css`, and the UI kit are all reconstructed from that frame.
  The reader is not assumed to have Figma access; everything needed is captured here.

---

## CONTENT FUNDAMENTALS

**Language.** Primary copy is **Vietnamese**, with a `VN | EN` toggle in the nav — the brand
is bilingual but Vietnamese-first. Vietnamese diacritics are integral; never strip them.

**Voice — evocative, literary, proud.** Copy reads like cultural travel writing, not ad
copy. Sentences are long, image-rich and a little poetic, leaning on heritage vocabulary
("Cố đô" / the Old Capital, "sơn son thếp vàng" / lacquered-and-gilded, "di sản" / heritage).
It addresses the reader warmly and invites ("Ẩm thực Huế chiêu đãi bạn…" — *Huế's cuisine
treats you…*) — second person, hospitable, never salesy.

**Casing.**
- **Section titles: ALL CAPS**, short and monumental — `THẾP VÀNG DI SẢN`, `BỀ DÀY TÍN NGƯỠNG`,
  `GIAO THOA DI SẢN & TƯƠNG LAI`, often broken across two lines.
- The hero mixes case for rhythm: lowercase script-feel `Về` over a huge `Huế`.
- **Nav & UI in sentence/Title case:** `Trải nghiệm`, `Blog`, `Passport`.
- **Buttons:** sentence case `Khám phá ngay` (*Explore now*) or caps for list actions
  `XEM TẤT CẢ` (*See all*), `XEM THÊM` (*See more*).

**Numbers as proof points.** Concrete cultural figures carry weight — "8 di sản thế giới
UNESCO", "hơn 300 đền chùa". Used sparingly, always tied to heritage.

**Tone words:** imperial, refined, warm, rooted, contemplative, contemporary-meets-ancient.
Avoid: hype, exclamation marks, emoji in body copy, jokey tone.

**Editorial captions** (event teasers, photo captions) switch to **Archivo Light _Italic_** —
a quieter, magazine-like voice distinct from the DTMeman UI text.

---

## VISUAL FOUNDATIONS

**Layout.** A single tall page, 1920px design width, **240px side gutters** (12.5%). Content is
organised as full-width horizontal **color bands** stacked vertically; the eye descends through
the spectrum. Within a band, a two-column rhythm alternates side to side (text left / image
right, then reversed) to keep the long scroll lively. Generous vertical air (~1000px+ per band).

**Color.** See the Five Hues above. Each band is built from **flat blocks of solid color** — no
gradients on grounds. Color does the heavy lifting; the palette is saturated but earthy
(muted reds, ochre gold, dusty purple, sage green, slate blue). White is the connective tissue
between bands.

**The signature shape — the chamfered "imperial seal" panel.** The brand's most distinctive
device: a rectangle with all four corners cut at ~45° (an elongated octagon), echoing a royal
seal / lacquer plaque. Hero content panels and chapter cards sit inside this shape on a hue
ground. Implemented via `clip-path` (`.hoh-panel`).

**Typography.** Monumental and tight. **DTMeman** — a clean, wide geometric grotesque with
full Vietnamese diacritics and nine weights (Thin → Black) — is the brand typeface and does
everything structural: a colossal 200px Medium hero word, 100px Regular ALL-CAPS section titles
set at ~1.1 line-height, and 24px/36px Regular body. **Archivo Light Italic** is the single
editorial accent for captions and event
teasers. Type is high-contrast in scale (200 → 24) with little in between — drama comes from
the jump.

**Imagery.** Lush, **warm, saturated documentary photography** of Huế — bowls of bún bò Huế,
temple courtyards, the Perfume River at golden hour, lacquer (pháp lam) craft, modern skyline.
Photos are full-bleed rectangles (no rounding, no border) butted directly against color
blocks. Color grade runs warm and golden; nothing black-and-white.

**Decorative illustrations.** Each chapter carries a large, single-color **engraving-style line
illustration** of a Huế subject (a noodle bowl, a palace gate, bonsai trees, a citadel gate),
rendered in the band's hue at low opacity as a watermark behind or beside the photo. _(These
are composed of dozens of vector paths in the Figma and do not extract as clean single SVGs, so
they are documented here rather than shipped as assets — recreate from the Figma if needed.)_

**Buttons & controls.**
- **Primary CTA:** fully-rounded **pill**, 64px tall, label `Khám phá ngay` in 24px white, with
  a 41px **outlined circle containing an arrow** on the right. The pill takes the band's hue
  (gold on white sections, white on colored sections with hue-colored text).
- **Search:** thin 1px-outlined pill, 29px tall, 15px radius, magnifier glyph at right.
- **Avatar:** 50px circle with a 1.5px ring + small user glyph + underlined username.
- **Language toggle:** plain text `VN | EN`.

**Borders & rules.** Hairlines are 1px `#707070`. The avatar ring is 1.5px; the button arrow
ring is 2px. Otherwise borders are rare — color edges define structure, not strokes.

**Corner radii.** Two worlds: **fully-rounded** pills/circles for interactive controls
(buttons, search, avatar), and **hard 0px corners** for everything structural (color blocks,
photos, panels) — except the deliberate **chamfer** on the seal panel. No "soft" 8–16px card
rounding anywhere; it would read as generic.

**Cards.** Event cards are flat: a hard-cornered photo above an Archivo-italic title + teaser +
`XEM THÊM` link, on the brown ground. No drop shadow, no border, no rounding — separation comes
from spacing and the ground color. (`--shadow-card` exists for rare floating cases only.)

**Elevation.** The system is **flat by default**. There is essentially no shadow language;
depth and grouping come from solid color fields and white space.

**Motion.** The static source implies a restrained motion language: gentle fades / rises as
bands enter, hue buttons brightening on hover (`brightness(1.08)`), a subtle press scale
(`scale(.98)`). No bounce, no parallax-heavy theatrics — calm and premium.

**Transparency & blur.** Used only for the watermark illustrations (low opacity, ~0.4–0.8).
No glassmorphism / backdrop blur in the source.

---

## ICONOGRAPHY

The source uses a small set of **thin-line, single-weight icons**: a magnifier (search), a
simple person glyph (avatar), a right-arrow inside a circle (CTA), and play-control chevrons,
plus **filled social glyphs** (Facebook, Instagram, YouTube, Twitter/X) in the footer.

- The brand's own **filled social glyphs** were extracted and live in `assets/icons/`
  (`facebook.svg`, `instagram.svg`) — recolor with `currentColor`.
- The line UI icons (search, arrow, avatar) are stroke-based outlines that did not extract
  cleanly from the Figma. **Substitution:** the UI kit uses **[Lucide](https://lucide.dev)**
  via CDN — a thin, single-weight, slightly-rounded line set that closely matches the source
  stroke style (`search`, `user`, `arrow-up-right`, `chevron-left/right`). ⚠️ _If you have the
  original icon SVGs, drop them into `assets/icons/` and swap them in._
- **No icon font.** **No emoji** in product UI (the 🔴🟡 markers in this README are
  documentation aids only). Unicode pipe `|` is used literally in the `VN | EN` toggle.

---

## INDEX — what's in this system

```
README.md                  ← you are here: context, content & visual rules, iconography
colors_and_type.css        ← design tokens (CSS vars) + @font-face + semantic helper classes
SKILL.md                   ← Agent-Skill manifest for reuse in Claude Code
fonts/                     ← DTMeman brand typeface (9 weights, self-hosted .ttf)
assets/
  logo/                    ← hue-of-hue-logo.png (gold), + -white / -black variants
  images/                  ← 6 brand photographs (cuisine, temple, craft, skyline, river)
  icons/                   ← extracted social glyphs (facebook, instagram, avatar)
preview/                   ← Design-System-tab cards (type, color, spacing, components, brand)
ui_kits/
  website/                 ← hi-fi recreation of the Hue of Huế homepage
    index.html             ← interactive long-scroll page
    *.jsx                  ← Nav, Hero, HueChapter, Button, EventCard, Footer, …
    README.md              ← how to use the kit
redesign/                  ← MODERN redesign exploration (3 directions to compare)
    index.html             ← launcher comparing the three
    direction-a-cinematic.html    ← full-bleed parallax imagery
    direction-b-editorial.html    ← asymmetric Swiss grid, chamfer-as-accent
    direction-c-colorfield.html   ← full-screen snap panels, kinetic type
    data.js · motion.js    ← shared content + reveal/parallax engine
```

See `ui_kits/website/README.md` for the component list, and `colors_and_type.css` for every
token. The Design System tab renders the cards in `preview/`.
