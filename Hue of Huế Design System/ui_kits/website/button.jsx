// button.jsx — the signature pill CTA with a circled arrow.
// variant: "gold" (default, on light) | "onColor" (white pill + hue label, on a hue ground)
function HohButton({ children = "Khám phá ngay", variant = "gold", color = "#C99A3A", onClick }) {
  const [hover, setHover] = React.useState(false);
  const onCol = variant === "onColor";
  const bg = onCol ? "#fff" : color;
  const fg = onCol ? color : "#fff";
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: 22,
        height: 64, padding: "0 12px 0 30px", border: 0, borderRadius: 999,
        background: bg, color: fg, fontFamily: "DTMeman, sans-serif",
        fontSize: 24, lineHeight: 1, cursor: "pointer",
        filter: hover ? "brightness(1.07)" : "none",
        transform: hover ? "translateY(-1px)" : "none",
        transition: "filter .18s ease, transform .15s ease",
        boxShadow: hover && !onCol ? "0 12px 28px -16px rgba(0,0,0,.5)" : "none",
        whiteSpace: "nowrap",
      }}>
      <span>{children}</span>
      <span style={{
        width: 41, height: 41, flex: "none", borderRadius: "50%",
        border: `2px solid ${fg}`, display: "grid", placeItems: "center",
        transform: hover ? "rotate(0deg) scale(1.05)" : "none",
        transition: "transform .2s ease",
      }}>
        <ArrowUpRight size={18} sw={2.2} />
      </span>
    </button>
  );
}
window.HohButton = HohButton;
