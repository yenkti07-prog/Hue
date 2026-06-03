// events.jsx — "Featured this month": brown band, three flat event cards.
function EventCard({ item, lang, more }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ cursor: "pointer" }}>
      <div style={{ overflow: "hidden" }}>
        <img src={item.img} alt="" style={{ width: "100%", height: 220, objectFit: "cover", display: "block",
          transform: hover ? "scale(1.04)" : "none", transition: "transform .4s ease" }} />
      </div>
      <div style={{ fontFamily: "Archivo, serif", fontStyle: "italic", fontWeight: 300, color: "#fff", marginTop: 20 }}>
        <div style={{ fontSize: 22, lineHeight: 1.3 }}>
          {item.title[lang]} <span style={{ opacity: .65, fontSize: 18 }}>({item.date})</span>
        </div>
        <p style={{ fontSize: 18, lineHeight: 1.5, opacity: .82, margin: "12px 0 16px" }}>{item.teaser[lang]}</p>
        <span style={{ fontFamily: 'DTMeman', fontStyle: "normal", fontWeight: 400, fontSize: 15, letterSpacing: ".14em",
          borderBottom: "1px solid", paddingBottom: 2, opacity: hover ? 1 : .85 }}>{more}</span>
      </div>
    </article>
  );
}

function EventsSection({ lang }) {
  return (
    <section style={{ background: "#554539", padding: "96px 0 110px" }}>
      <h2 style={{ fontFamily: 'DTMeman', fontWeight: 400, fontSize: 100, color: "#fff", textAlign: "center", margin: "0 0 64px", letterSpacing: ".01em" }}>
        {EVENTS.title[lang]}
      </h2>
      <div style={{ maxWidth: 1632, margin: "0 auto", padding: "0 64px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 48 }}>
        {EVENTS.items.map((it, i) => <EventCard key={i} item={it} lang={lang} more={EVENTS.more[lang]} />)}
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 72 }}>
        <button style={{ height: 64, padding: "0 56px", border: 0, borderRadius: 999, background: "#fff", color: "#554539",
          fontFamily: 'DTMeman', fontSize: 24, cursor: "pointer" }}>{EVENTS.all[lang]}</button>
      </div>
    </section>
  );
}
window.EventsSection = EventsSection;
