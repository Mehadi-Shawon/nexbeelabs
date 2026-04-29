import { useState } from "react";
import { LIME, BORDER, ZINC400, ZINC500, SURFACE } from "../styles/tokens";
import { useReveal } from "../hooks";
import { Icon, SectionLabel, RevealDiv, LimeBtn, Badge } from "../components/UI";

const PROJECTS = [
  {
    client:"NexaStore", title:"High-Performance E-Commerce Engine", tag:"Retail Tech", filter:"Web",
    result:"45% increase in conversion",
    desc:"Architected a headless commerce solution focusing on sub-100ms interaction latency and extreme modularity for global scaling.",
    stack:["React","Node.js","AWS"],
    img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop",
    wide: true,
  },
  {
    client:"Orbit", title:"SaaS Analytics Platform", tag:"SaaS", filter:"SaaS",
    result:"3× faster reporting",
    desc:"Real-time data visualization platform handling 50k+ concurrent users.",
    stack:["Next.js","PostgreSQL","Redis"],
    img:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    wide: false,
  },
  {
    client:"Aura Labs", title:"Brand Identity System", tag:"Branding", filter:"Brand",
    result:"Brand recognition +80%",
    desc:"Complete brand overhaul: logo, design system, motion guidelines and brand book.",
    stack:["Figma","Motion","Print"],
    img:"https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
    wide: false,
  },
  {
    client:"HealthSync", title:"Mobile Health Platform", tag:"Mobile", filter:"Mobile",
    result:"4.9★ App Store rating",
    desc:"Patient-facing mobile app with secure HIPAA-compliant data flows.",
    stack:["React Native","GraphQL","AWS"],
    img:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop",
    wide: true,
  },
];

const FILTERS = ["All","Web","Mobile","Brand","SaaS"];

export default function WorkPage({ navigate }) {
  useReveal();
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter(p => p.filter === active);

  return (
    <div>
      {/* Hero */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"100px 40px 64px", borderBottom:`1px solid ${BORDER}` }}>
        <RevealDiv>
          <SectionLabel>Our Work</SectionLabel>
          <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(48px,8vw,112px)", fontWeight:700, letterSpacing:"-.05em", color:"#fff", lineHeight:1.0, marginBottom:24 }}>
            Selected<br />projects.
          </h1>
          <p style={{ fontSize:"clamp(16px,2vw,20px)", color:ZINC400, lineHeight:1.7, maxWidth:560 }}>
            A showcase of high-performance digital products built with technical precision and industrial minimalism.
          </p>
        </RevealDiv>
      </section>

      {/* Filter bar */}
      <div className="inner-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"32px 40px", display:"flex", gap:12, borderBottom:`1px solid ${BORDER}`, flexWrap:"wrap" }}>
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className="filter-row"
            style={{
              fontFamily:"'Space Grotesk',sans-serif", fontSize:12, fontWeight:600,
              textTransform:"uppercase", letterSpacing:".08em",
              padding:"8px 20px",
              border:`1px solid ${active===f ? LIME : BORDER}`,
              background: active===f ? LIME : "none",
              color: active===f ? "#000" : ZINC400,
              transition:"all .25s",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Project grid */}
      <div className="inner-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"64px 40px 100px" }}>
        <div className="work-grid" style={{ display:"grid", gridTemplateColumns:"repeat(12,1fr)", gap:24 }}>
          {filtered.map(({ client, title, tag, result, desc, stack, img, wide }) => (
            <div
              key={title}
              className={`project-card reveal ${wide ? "work-card-wide" : "work-card-narrow"}`}
              style={{ gridColumn: wide ? "span 8" : "span 4", padding:32, display:"flex", flexDirection:"column" }}
            >
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24, flexWrap:"wrap", gap:12 }}>
                <div>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".1em", color:ZINC500, marginBottom:6 }}>Client: {client}</p>
                  <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(16px,2vw,24px)", fontWeight:700, color:"#fff", textTransform:"uppercase", letterSpacing:"-.02em", lineHeight:1.15 }}>{title}</h3>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span className="lime-badge badge">{tag}</span>
                  <Icon name="arrow_outward" className="project-arrow" style={{ color:ZINC500, fontSize:20 }} />
                </div>
              </div>

              <div className="img-hover" style={{ overflow:"hidden", marginBottom:24, flexGrow:1 }}>
                <img src={img} alt={title} style={{ width:"100%", height: wide ? 340 : 200, objectFit:"cover", display:"block" }} />
              </div>

              <p style={{ color:ZINC400, fontSize:14, lineHeight:1.7, marginBottom:20 }}>{desc}</p>

              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:20, borderTop:`1px solid ${BORDER}`, flexWrap:"wrap", gap:12 }}>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {stack.map(s => <Badge key={s}>{s}</Badge>)}
                </div>
                <div>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".08em", color:LIME, marginBottom:2 }}>Result</p>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:14, fontWeight:600, color:"#fff" }}>{result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom invite */}
        <div style={{ textAlign:"center", marginTop:64, padding:"clamp(32px,5vw,64px)", border:`1px solid ${BORDER}`, background:SURFACE }}>
          <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(22px,4vw,32px)", fontWeight:700, color:"#fff", marginBottom:16, letterSpacing:"-.03em" }}>Have a project in mind?</h3>
          <p style={{ color:ZINC400, marginBottom:32, fontSize:16 }}>We'd love to add it to this list.</p>
          <LimeBtn onClick={() => navigate("contact")}>Start a Conversation <Icon name="arrow_forward" style={{ fontSize:18 }} /></LimeBtn>
        </div>
      </div>
    </div>
  );
}
