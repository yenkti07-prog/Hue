// icons.jsx — inline single-weight line icons (Lucide-style) + brand social glyphs.
// Self-contained so the kit needs no CDN. Stroke 2px, rounded — matches the source.
const Ico = ({ d, size = 24, sw = 2, fill = "none", children, vb = 24, style }) => (
  <svg width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} fill={fill} stroke={fill === "none" ? "currentColor" : "none"}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {d ? <path d={d} /> : children}
  </svg>
);

const ArrowUpRight = (p) => <Ico {...p}><path d="M7 17 17 7" /><path d="M7 7h10v10" /></Ico>;
const SearchIcon  = (p) => <Ico {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></Ico>;
const UserIcon    = (p) => <Ico {...p} sw={1.8}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Ico>;
const ChevLeft    = (p) => <Ico {...p}><path d="m15 18-6-6 6-6" /></Ico>;
const ChevRight   = (p) => <Ico {...p}><path d="m9 18 6-6-6-6" /></Ico>;
const PlayIcon    = (p) => <Ico {...p} fill="currentColor"><path d="M8 5v14l11-7z" /></Ico>;

// Filled social glyphs
const Facebook = (p) => <Ico {...p} fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" /></Ico>;
const Instagram = (p) => <Ico {...p} sw={2}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" /></Ico>;
const Youtube = (p) => <Ico {...p} sw={2}><rect x="2.5" y="6" width="19" height="12" rx="3.5" /><path d="M10.5 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" /></Ico>;
const Twitter = (p) => <Ico {...p} fill="currentColor"><path d="M18.2 3h3.3l-7.2 8.3L23 21h-6.7l-5.2-6.8L5.1 21H1.8l7.7-8.8L1.4 3h6.8l4.7 6.2zm-1.2 16h1.8L7.1 4.9H5.2z" /></Ico>;

Object.assign(window, { ArrowUpRight, SearchIcon, UserIcon, ChevLeft, ChevRight, PlayIcon, Facebook, Instagram, Youtube, Twitter });
