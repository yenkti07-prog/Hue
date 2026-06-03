// nav.jsx — sticky top navigation: logo, links, search, account, VN|EN toggle.
function TopNav({ lang, setLang }) {
  const [q, setQ] = React.useState("");
  const link = { fontFamily: 'DTMeman', fontWeight: 300, fontSize: 20, color: "#000", textDecoration: "none", cursor: "pointer", whiteSpace: "nowrap" };
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      display: "flex", alignItems: "center", gap: 40,
      padding: "18px 64px", background: "rgba(255,255,255,.94)",
      backdropFilter: "saturate(1.2) blur(8px)",
      borderBottom: "1px solid #eee",
    }}>
      <a href="#top"><img src={`${A}/logo/hue-of-hue-logo.png`} alt="Hue of Huế" style={{ height: 56, display: "block" }} /></a>
      <nav style={{ display: "flex", gap: 32 }}>
        {NAV.links[lang].map((l) => <a key={l} href="#" style={link} onClick={(e) => e.preventDefault()}>{l}</a>)}
      </nav>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 300, height: 38, border: "1px solid #000", borderRadius: 19, padding: "0 16px" }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={NAV.search[lang]}
          style={{ border: 0, outline: 0, background: "transparent", fontFamily: 'DTMeman', fontWeight: 300, fontSize: 15, width: "100%", color: "#000" }} />
        <SearchIcon size={16} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 50, height: 50, borderRadius: "50%", border: "1.5px solid #000", display: "grid", placeItems: "center" }}><UserIcon size={24} /></span>
        <span style={{ fontFamily: 'DTMeman', fontWeight: 300, fontSize: 16, textDecoration: "underline" }}>{NAV.user}</span>
      </div>
      <button onClick={() => setLang(lang === "vi" ? "en" : "vi")}
        style={{ border: 0, background: "none", cursor: "pointer", fontFamily: 'DTMeman', fontSize: 18 }}>
        <b style={{ fontWeight: lang === "vi" ? 600 : 300 }}>VN</b> <span style={{ color: "#c1c1c1" }}>|</span> <b style={{ fontWeight: lang === "en" ? 600 : 300 }}>EN</b>
      </button>
    </header>
  );
}
window.TopNav = TopNav;
