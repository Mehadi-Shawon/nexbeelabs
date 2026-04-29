import { LIME, BORDER, ZINC400, ZINC500 } from "../styles/tokens";
import { useReveal } from "../hooks";
import { Icon, SectionLabel, RevealDiv, LimeBtn, Badge } from "../components/UI";

const SERVICES = [
  { icon:"terminal",      title:"Web Design & Dev",  tags:["Next.js","TypeScript","Vercel"],       desc:"We engineer immersive web experiences that prioritize functional clarity and technical performance. Every layout is a balance of aesthetic intent and mathematical precision, ensuring lightning-fast load times." },
  { icon:"token",         title:"Brand Identity",    tags:["Strategy","Motion","Print"],            desc:"Strategic visual systems designed for longevity. We define your brand's DNA through rigorous color theory, typographic architecture, and iconic symbology that resonates across every touchpoint." },
  { icon:"shopping_cart", title:"E-Commerce",        tags:["Shopify","Custom","Headless"],          desc:"End-to-end commerce solutions from product catalog architecture to high-conversion checkout flows. We optimize for friction-free global transactions and scalable inventory systems." },
  { icon:"smartphone",    title:"Mobile Apps",       tags:["React Native","iOS","Android"],         desc:"Native-feel mobile experiences built with React Native. We deliver cross-platform apps that maintain performance parity with platform-native solutions." },
  { icon:"monitoring",    title:"SEO & Growth",      tags:["Technical SEO","CRO","Analytics"],      desc:"Data-driven optimization to ensure your brand dominates search rankings. We combine technical SEO fundamentals with content strategy and conversion rate optimization." },
  { icon:"build",         title:"Custom Software",   tags:["SaaS","APIs","Automation"],             desc:"Bespoke internal tools and automation systems tailored for complex workflows. From CRM integrations to custom SaaS platforms — we build the operational backbone of modern businesses." },
];

const PROCESS = [
  { n:"01", title:"Discovery",    desc:"Deep-dive into your business, audience, and competitive landscape. We define success metrics before writing a single line of code." },
  { n:"02", title:"Architecture", desc:"Technical blueprint and design system creation. We establish the foundation so everything built on top is solid and scalable." },
  { n:"03", title:"Build",        desc:"2-week sprint cycles with live build tracking and weekly demos. You see progress, not promises." },
  { n:"04", title:"Launch",       desc:"Staged rollout with performance validation. 60-day post-launch support included on all engagements." },
];

export default function ServicesPage({ navigate }) {
  useReveal();

  return (
    <div>
      {/* Hero */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"100px 40px 80px" }}>
        <RevealDiv>
          <SectionLabel>Services</SectionLabel>
          <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(48px,8vw,112px)", fontWeight:700, letterSpacing:"-.05em", color:"#fff", lineHeight:1.0, marginBottom:24 }}>
            What we<br />build.
          </h1>
          <p style={{ fontSize:"clamp(16px,2vw,20px)", color:ZINC400, lineHeight:1.7, maxWidth:560 }}>
            High-performance digital products engineered for precision and scale. We don't just build features; we architect competitive advantages.
          </p>
        </RevealDiv>
      </section>

      {/* Service Cards */}
      <section style={{ maxWidth:1440, margin:"0 auto", padding:"0 40px 100px" }}>
        <div className="services-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, background:BORDER }}>
          {SERVICES.map(({ icon, title, tags, desc }) => (
            <RevealDiv key={title} className="card" style={{ padding:48, border:"none", borderRadius:0, display:"flex", flexDirection:"column" }}>
              <Icon name={icon} className="service-icon" style={{ marginBottom:28, display:"block" }} />
              <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(18px,2vw,24px)", fontWeight:600, color:"#fff", letterSpacing:"-.02em", marginBottom:16 }}>{title}</h3>
              <p style={{ color:ZINC400, fontSize:15, lineHeight:1.7, marginBottom:28, flexGrow:1 }}>{desc}</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {tags.map(t => <Badge key={t}>{t}</Badge>)}
              </div>
            </RevealDiv>
          ))}
        </div>
      </section>

      {/* Process */}
      <section style={{ background:"rgba(8,4,18,0.85)", borderTop:`1px solid ${BORDER}`, borderBottom:`1px solid ${BORDER}`, padding:"100px 40px" }}>
        <div style={{ maxWidth:1440, margin:"0 auto" }}>
          <RevealDiv style={{ marginBottom:64 }}>
            <SectionLabel>Our Process</SectionLabel>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(24px,4vw,48px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", lineHeight:1.15 }}>
              From zero to launch.<br />Every time.
            </h2>
          </RevealDiv>
          <div className="process-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:40 }}>
            {PROCESS.map(({ n, title, desc }, i) => (
              <RevealDiv key={n} delay={i + 1}>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(48px,6vw,72px)", fontWeight:700, color:BORDER, lineHeight:1, marginBottom:24, letterSpacing:"-.04em" }}>{n}</div>
                <div style={{ width:40, height:2, background:LIME, marginBottom:20 }} />
                <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:600, color:"#fff", marginBottom:12 }}>{title}</h3>
                <p style={{ color:ZINC400, fontSize:14, lineHeight:1.7 }}>{desc}</p>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"100px 40px" }}>
        <RevealDiv>
          <div style={{ background:LIME, padding:"64px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:32, animation:"limeGlow 3s ease infinite" }}>
            <div>
              <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(28px,5vw,64px)", fontWeight:700, letterSpacing:"-.04em", color:"#000", lineHeight:1.1, marginBottom:12 }}>
                Let's build<br />something great.
              </h2>
              <p style={{ color:"rgba(0,0,0,.6)", fontSize:16 }}>Tell us about your project — we respond in 24h.</p>
            </div>
            <button className="lime-btn" style={{ background:"#000", color:"#fff", fontSize:16, padding:"20px 48px", whiteSpace:"nowrap" }} onClick={() => navigate("contact")}>
              Get in Touch <Icon name="arrow_forward" style={{ fontSize:20 }} />
            </button>
          </div>
        </RevealDiv>
      </section>
    </div>
  );
}
