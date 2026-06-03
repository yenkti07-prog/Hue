// footer.jsx — gray footer: org info, newsletter, app badges, social.
function StoreBadge({ top, bottom }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 16px",
      border: "1px solid rgba(255,255,255,.5)", borderRadius: 8, color: "#fff" }}>
      <PlayIcon size={18} />
      <span style={{ lineHeight: 1.1 }}><span style={{ fontSize: 9, opacity: .8, display: "block" }}>{top}</span>
        <b style={{ fontSize: 14, fontWeight: 500 }}>{bottom}</b></span>
    </span>
  );
}

function Footer({ lang }) {
  return (
    <footer style={{ background: "#8c8c8c", color: "#fff", padding: "44px 64px" }}>
      <div style={{ maxWidth: 1632, margin: "0 auto", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 56, alignItems: "start" }}>
        <div>
          <img src={`${A}/logo/hue-of-hue-logo-white.png`} alt="Hue of Huế" style={{ height: 64, marginBottom: 16 }} />
          <div style={{ fontFamily: 'DTMeman', fontSize: 14, fontWeight: 500, letterSpacing: ".06em" }}>{FOOTER.org[lang]}</div>
          <p style={{ fontFamily: 'DTMeman', fontWeight: 300, fontSize: 13, lineHeight: 1.6, opacity: .85, maxWidth: 460, margin: "10px 0 14px" }}>{FOOTER.addr[lang]}</p>
          <div style={{ fontFamily: 'DTMeman', fontWeight: 300, fontSize: 12, opacity: .7 }}>{FOOTER.rights[lang]}</div>
        </div>
        <div>
          <div style={{ fontFamily: 'DTMeman', fontSize: 13, fontWeight: 500, letterSpacing: ".08em", marginBottom: 16 }}>{FOOTER.newsletter[lang]}</div>
          <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
            <input placeholder={FOOTER.emailPh[lang]} style={{ flex: 1, height: 40, border: "1px solid rgba(255,255,255,.6)", background: "transparent",
              borderRadius: 6, padding: "0 12px", color: "#fff", fontFamily: 'DTMeman', fontSize: 14, outline: 0 }} />
            <button style={{ height: 40, padding: "0 18px", border: 0, borderRadius: 6, background: "#C99A3A", color: "#fff", fontFamily: 'DTMeman', fontSize: 14, cursor: "pointer" }}>{FOOTER.send[lang]}</button>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <StoreBadge top="Download on the" bottom="App Store" />
            <StoreBadge top="GET IT ON" bottom="Google Play" />
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'DTMeman', fontSize: 13, fontWeight: 500, letterSpacing: ".08em", marginBottom: 16 }}>{FOOTER.connect[lang]}</div>
          <div style={{ display: "flex", gap: 14, color: "#fff" }}>
            <Facebook size={28} /><Youtube size={28} /><Instagram size={28} /><Twitter size={26} />
          </div>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
