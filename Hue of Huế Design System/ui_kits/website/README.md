# Hue of Huế — Website UI Kit

A high-fidelity, interactive recreation of the **Hue of Huế** tourism homepage — the brand's
single flagship product. Open `index.html`. It is a faithful long-scroll page, not a storybook.

## What it demonstrates

- **Sticky top nav** with logo, links, search field, account chip and a working **VN | EN
  language toggle** — flip it to see the whole page switch between Vietnamese and English copy.
- **Hero** — the monumental "Về Huế" headline, blurb, primary CTA, the Perfume-River image
  with its gold play badge, and social links.
- **Five colour "chapters"** (`HueChapter`) — cuisine / heritage / spirituality / traditions /
  future — each rendered in one of three layout treatments seen in the source:
  - *magazine* (cuisine): photo butted to a hue block, then body + photo row;
  - *seal panel* (heritage): copy inside a big chamfered gold "imperial seal" panel;
  - *photo panel* (the rest): a white chamfered panel holding photo + copy, floating on
    offset hue corner blocks.
- **Featured events** — brown band with three flat `EventCard`s (Archivo-italic titles).
- **Footer** — org info, newsletter, app-store badges, social.

## Files

| File | Exports | Notes |
|---|---|---|
| `index.html` | `App` | Loads everything, holds the `lang` state, composes the page |
| `icons.jsx` | line icons + social glyphs | Self-contained inline SVGs (Lucide-style). No CDN |
| `content.jsx` | `NAV HERO CHAPTERS EVENTS FOOTER` | All copy (vi/en) + asset paths in one place |
| `button.jsx` | `HohButton` | Pill CTA + circled arrow; `variant="gold" | "onColor"` |
| `nav.jsx` | `TopNav` | Sticky header; props `{ lang, setLang }` |
| `hero.jsx` | `Hero` | Opening banner; prop `{ lang }` |
| `chapter.jsx` | `HueChapter` | The reusable colour band; props `{ c, lang }` |
| `events.jsx` | `EventsSection` | + internal `EventCard` |
| `footer.jsx` | `Footer` | Org / newsletter / social |

## Conventions

- **Fonts & tokens** come from the root `colors_and_type.css` (linked from `index.html` as
  `../../colors_and_type.css`). The brand face is **DTMeman**; editorial italics use **Archivo**.
- Components export to `window` (Babel-in-browser scopes each `<script>` separately), so load
  order in `index.html` matters: icons → content → button → the rest.
- Each component is small and mostly cosmetic — copy any one into a new design and feed it
  props. To add a chapter, push another object onto `CHAPTERS` in `content.jsx`.

## Known simplifications

- The detailed single-colour **engraving illustrations** from the source (a noodle bowl, a
  palace gate, bonsai, a citadel gate) are **not** reproduced — they are composed of dozens of
  vector paths in the Figma and don't extract as clean assets. Their compositional role (offset
  hue colour blocks behind each panel) is preserved; drop the real artwork in if you have it.
- UI line icons are **Lucide-style** substitutes (search, user, arrow). The brand's own
  Facebook/Instagram glyphs live in `assets/icons/` if you prefer them.
- The play button, store badges and search are visual only (no real media/store/search).
