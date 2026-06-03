// chapter.jsx — the reusable color "chapter" band. The heart of the site.
// Renders 3 treatments seen in the source:
//   • magazine     (cuisine): two-row editorial with a hue corner block
//   • sealPanel     (heritage): a big chamfered hue panel holding the copy
//   • photoPanel    (spirituality / traditions / future): white chamfered panel
//                    holding a photo + copy, floating on hue corner blocks
const CHAMFER = 56;
const sealClip = `polygon(${CHAMFER}px 0, calc(100% - ${CHAMFER}px) 0, 100% ${CHAMFER}px, 100% calc(100% - ${CHAMFER}px), calc(100% - ${CHAMFER}px) 100%, ${CHAMFER}px 100%, 0 calc(100% - ${CHAMFER}px), 0 ${CHAMFER}px)`;

function Title({ lines, c1, c2, size = 100, nowrap }) {
  const sp = nowrap ? { whiteSpace: "nowrap" } : null;
  return (
    <h2 style={{ fontFamily: 'DTMeman', fontWeight: 400, fontSize: size, lineHeight: 1.1, letterSpacing: ".01em", margin: 0 }}>
      <span style={{ color: c1, ...sp }}>{lines[0]}</span><br />
      <span style={{ color: c2 || c1, ...sp }}>{lines[1]}</span>
    </h2>
  );
}
const Body = ({ children, color = "#000" }) => (
  <p style={{ fontFamily: 'DTMeman', fontWeight: 400, fontSize: 24, lineHeight: 1.5, color, maxWidth: 560, margin: "32px 0 40px" }}>{children}</p>
);
const wrap = { maxWidth: 1632, margin: "0 auto", padding: "0 64px" };

function HueChapter({ c, lang }) {
  const t = c.title[lang], body = c.body[lang];

  if (c.layout === "blockTopRight") { // CUISINE — magazine
    return (
      <section style={{ padding: "0 0 120px" }}>
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <img src={c.imageWide} alt="" style={{ width: "100%", height: 500, objectFit: "cover", display: "block" }} />
          <div style={{ background: c.hue, display: "flex", alignItems: "center", padding: "0 72px" }}>
            <Title lines={t} c1="#C99A3A" c2="#F2D290" size={76} nowrap />
          </div>
        </div>
        <div style={{ ...wrap, marginTop: 80, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <Body>{body}</Body>
            <HohButton variant="gold" color={c.titleColor}>{lang === "vi" ? "Khám phá ngay" : "Explore now"}</HohButton>
          </div>
          <img src={c.image} alt="" style={{ width: "100%", height: 360, objectFit: "cover" }} />
        </div>
      </section>
    );
  }

  if (c.panel) { // HERITAGE — gold seal panel
    return (
      <section style={{ padding: "60px 0 120px" }}>
        <div style={wrap}>
          <Title lines={t} c1={c.titleColor} c2="#fff" />
        </div>
        <div style={{ ...wrap, marginTop: 28 }}>
          <div style={{ background: c.hue, clipPath: sealClip, padding: "80px 96px", minHeight: 420, display: "flex", alignItems: "center" }}>
            <div style={{ maxWidth: 620 }}>
              <Body color={c.onPanelText}>{body}</Body>
              <HohButton variant="onColor" color={c.hue}>{lang === "vi" ? "Khám phá ngay" : "Explore now"}</HohButton>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // PHOTO PANEL — spirituality / traditions / future
  const imgLeft = c.layout === "imageLeft";
  const ground = c.hue;
  return (
    <section style={{ position: "relative", padding: "90px 0 110px", overflow: "hidden" }}>
      {/* hue corner blocks behind the panel */}
      <div style={{ position: "absolute", top: 0, right: 0, width: "55%", height: 360, background: ground, opacity: .95 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, width: "42%", height: 300, background: ground, opacity: .95 }} />
      <div style={{ ...wrap, position: "relative" }}>
        <div style={{ background: "#fff", clipPath: sealClip, boxShadow: "0 30px 80px -50px rgba(0,0,0,.45)",
          display: "grid", gridTemplateColumns: imgLeft ? "0.92fr 1.08fr" : "1.08fr 0.92fr",
          minHeight: 520, overflow: "hidden" }}>
          {imgLeft && <img src={c.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
          <div style={{ padding: "64px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Title lines={t} c1={c.titleColor} size={52} />
            <Body>{body}</Body>
            <div><HohButton variant="gold" color={c.titleColor}>{lang === "vi" ? "Khám phá ngay" : "Explore now"}</HohButton></div>
          </div>
          {!imgLeft && <img src={c.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
        </div>
      </div>
    </section>
  );
}
window.HueChapter = HueChapter;
