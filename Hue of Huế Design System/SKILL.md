---
name: hue-of-hue-design
description: Use this skill to generate well-branded interfaces and assets for Hue of Huế (a digital tourism & cultural brand for Huế, Vietnam's former imperial capital), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# Hue of Huế — design skill

**Hue of Huế** tells Vietnam's old imperial capital as a spectrum of colours: every *hue* opens
onto a facet of the city — red cuisine, gold heritage, purple spirituality, green traditions,
blue future. Monumental DTMeman type, flat saturated colour fields, a signature chamfered
"imperial seal" panel, warm documentary photography, and a calm/premium feel.

## Start here

1. Read **`README.md`** — full brand context, the Five Hues, content fundamentals (voice,
   Vietnamese-first copy, casing), visual foundations, and iconography.
2. Read **`colors_and_type.css`** — every design token (colors, the DTMeman type scale, spacing,
   radii incl. the chamfer, elevation) plus `@font-face` and semantic helper classes. Link it
   (adjust the relative path) and the brand fonts come with it.
3. Browse **`ui_kits/website/`** — a working hi-fi recreation of the homepage with small,
   reusable React components (nav, hero, the `HueChapter` colour band, buttons, event cards,
   footer). See its README for the component map.
4. Reuse **`assets/`** — logo (gold / white / black), warm photography, social glyphs.

## How to work

- **Visual artifacts** (slides, mocks, throwaway prototypes): copy the assets you need and the
  components from `ui_kits/website/`, link `colors_and_type.css`, and produce static HTML the
  user can open. Honour the rules in the README — Vietnamese-first, ALL-CAPS monumental titles,
  flat colour bands, chamfered panels, pill CTAs with a circled arrow, no shadow-heavy cards.
- **Production code**: read the rules and tokens here to become an expert in the brand, then
  apply them in the target codebase.

If invoked with no other guidance, ask the user what they want to build or design, ask a few
focused questions (surface, audience, which of the Five Hues, VN/EN), then act as an expert
brand designer who outputs HTML artifacts **or** production code as appropriate.

## Watch-outs

- The brand face is **DTMeman** (self-hosted in `/fonts`), *not* Inter — the Figma reconstruction
  reported Inter as a fallback guess.
- The detailed engraving illustrations in the source don't ship as clean assets (documented in
  the README); don't hand-redraw them — use colour blocks + photography as the kit does.
- Don't invent new colours; use the Five Hues + gold + neutrals. Keep it minimal and premium.
