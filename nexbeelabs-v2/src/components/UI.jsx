import { LIME, ZINC400, ZINC500, SURFACE, BORDER } from "../styles/tokens";

/* ── Material Icon ── */
export function Icon({ name, style, className = "" }) {
  return <span className={`icon ${className}`} style={style}>{name}</span>;
}

/* ── Section label with lime dash ── */
export function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>;
}

/* ── Scroll-reveal wrapper ── */
export function RevealDiv({ children, className = "", delay = 0, style = {} }) {
  return (
    <div className={`reveal ${delay ? `reveal-delay-${delay}` : ""} ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ── Lime CTA button ── */
export function LimeBtn({ children, onClick, style = {}, type = "button", disabled = false }) {
  return (
    <button type={type} className="lime-btn" onClick={onClick} style={style} disabled={disabled}>
      {children}
    </button>
  );
}

/* ── Ghost / outline button ── */
export function GhostBtn({ children, onClick }) {
  return <button className="ghost-btn" onClick={onClick}>{children}</button>;
}

/* ── Tech / skill pill ── */
export function TechPill({ label }) {
  return (
    <span
      style={{
        fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 600,
        textTransform: "uppercase", letterSpacing: ".06em",
        padding: "10px 20px", border: `1px solid ${BORDER}`, color: ZINC400,
        cursor: "default", transition: "all .25s", display: "inline-block",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = LIME; e.currentTarget.style.color = LIME; e.currentTarget.style.background = "rgba(204,255,0,.06)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = ZINC400; e.currentTarget.style.background = "none"; }}
    >
      {label}
    </span>
  );
}

/* ── Small tag badge ── */
export function Badge({ children, lime = false }) {
  return <span className={lime ? "lime-badge badge" : "badge"}>{children}</span>;
}

/* ── Star row for testimonials ── */
export function Stars({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: 2, marginBottom: 20 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="star" style={{ fontSize: 16, color: LIME }} />
      ))}
    </div>
  );
}
