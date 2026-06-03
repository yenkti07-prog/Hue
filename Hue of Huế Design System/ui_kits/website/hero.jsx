// hero.jsx — "Về Huế" opening banner with the Perfume River image + social.
function Hero({ lang }) {
  return (
    <section id="top" style={{ position: "relative", padding: "40px 64px 64px", overflow: "hidden" }}>
      {/* faint horizontal rules behind the headline */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, height: 360, zIndex: 0 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ position: "absolute", left: 64, right: 64, top: i * 95, height: 1, background: "#ededed" }} />
        ))}
      </div>
      <div style={{ position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1fr 0.85fr", gap: 48, alignItems: "start" }}>
        <div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18, lineHeight: .9 }}>
            <span style={{ fontFamily: 'DTMeman', fontWeight: 400, fontSize: 100 }}>{HERO.pre[lang]}</span>
            <span style={{ fontFamily: 'DTMeman', fontWeight: 500, fontSize: 200, letterSpacing: "-.01em" }}>{HERO.word}</span>
          </div>
          <p style={{ fontFamily: 'DTMeman', fontWeight: 400, fontSize: 24, lineHeight: 1.5, maxWidth: 480, margin: "28px 0 40px", color: "#000" }}>
            {HERO.blurb[lang]}
          </p>
          <HohButton variant="gold">{HERO.cta[lang]}</HohButton>
          <div style={{ display: "flex", gap: 16, marginTop: 56, color: "#9d9d9d" }}>
            <a href="#" onClick={(e)=>e.preventDefault()} style={{ color: "inherit" }}><Facebook size={34} /></a>
            <a href="#" onClick={(e)=>e.preventDefault()} style={{ color: "inherit" }}><Instagram size={34} /></a>
          </div>
        </div>
        <div style={{ position: "relative", aspectRatio: "3/4", minHeight: 520 }}>
          <img src={`${A}/images/hero-huong-river.png`} alt="Sông Hương"
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          {/* gold play badge */}
          <button aria-label="play" style={{
            position: "absolute", right: -18, bottom: -18, width: 88, height: 88,
            background: "#C99A3A", border: 0, color: "#fff", display: "grid", placeItems: "center", cursor: "pointer",
          }}><PlayIcon size={30} /></button>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
