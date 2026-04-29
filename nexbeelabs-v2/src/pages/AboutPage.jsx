import { LIME, BORDER, ZINC400, ZINC500 } from "../styles/tokens";
import { useReveal } from "../hooks";
import { Icon, SectionLabel, RevealDiv, LimeBtn, TechPill, Stars } from "../components/UI";

const TEAM = [
  { name:"Md. Niamul Islam Tanay", role:"Founder & Principal Engineer", bio:"Architecting high-scale distributed systems and driving the technical vision.", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face" },
  { name:"Farhan Khan",       role:"Head of Frontend",             bio:"Bridging design and development with deep focus on React ecosystems.",         img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop&crop=face" },
  { name:"Saima Islam",       role:"Lead UI/UX Strategist",        bio:"Defining user journeys and aesthetic precision for our global clientele.",     img:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop&crop=face" },
  { name:"Nadia Rahman",      role:"Operations Lead",              bio:"Ensuring seamless project delivery and maintaining our core standards.",       img:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop&crop=face" },
];

const STACK  = ["React","Next.js","TypeScript","Node.js","PostgreSQL","Tailwind CSS","Docker","AWS","GraphQL","Rust","Redis","Kubernetes"];
const VALUES = [
  { n:"01", title:"Quality",     desc:"Code that is tested, resilient, and built to scale under heavy load." },
  { n:"02", title:"Honesty",     desc:"Direct communication — no technical jargon, no hidden costs."         },
  { n:"03", title:"Craft",       desc:"Meticulous attention to typography, spacing, and micro-interactions."  },
  { n:"04", title:"Partnership", desc:"We don't just build for you; we build with you as your technical arm." },
];

export default function AboutPage({ navigate }) {
  useReveal();

  return (
    <div>
      {/* Hero */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"100px 40px 80px" }}>
        <RevealDiv>
          <SectionLabel>Our Story</SectionLabel>
          <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(48px,8vw,112px)", fontWeight:700, letterSpacing:"-.05em", color:"#fff", lineHeight:1.0, marginBottom:24 }}>
            Who<br />we are.
          </h1>
          <p style={{ fontSize:"clamp(16px,2vw,20px)", color:ZINC400, lineHeight:1.7, maxWidth:560 }}>
            A high-performance digital laboratory engineering solutions for the modern web from the heart of Dhaka.
          </p>
        </RevealDiv>
      </section>

      {/* Story */}
      <section style={{ borderTop:`1px solid ${BORDER}`, borderBottom:`1px solid ${BORDER}`, padding:"80px 0" }}>
        <div className="about-grid inner-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"0 40px", display:"grid", gridTemplateColumns:"1fr 440px", gap:80, alignItems:"center" }}>
          <RevealDiv>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(24px,4vw,48px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", marginBottom:32, lineHeight:1.15 }}>
              We started to solve a fundamental problem.
            </h2>
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              {[
                "NexbeeLabs was founded on the belief that technical excellence shouldn't be a premium accessory, but the baseline for every digital product. In an industry often cluttered with fluff and over-promising, we built a sanctuary for direct engineering and pure functional design.",
                "Based in Dhaka but operating with a global mindset, we bridge the gap between regional talent and international standards. Our team specializes in high-availability systems and pixel-perfect interfaces.",
                "Today, we serve partners ranging from local startups to global enterprises, all unified by a single demand: software that actually works when the pressure is on.",
              ].map((p,i) => <p key={i} style={{ color:ZINC400, lineHeight:1.7, fontSize:16 }}>{p}</p>)}
            </div>
            <div style={{ marginTop:40 }}>
              <LimeBtn onClick={() => navigate("contact")}>Work With Us <Icon name="arrow_forward" style={{ fontSize:18 }} /></LimeBtn>
            </div>
          </RevealDiv>

          <RevealDiv delay={2} className="about-img">
            <div style={{ position:"relative" }}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=880&h=1100&fit=crop"
                alt="Team collaborating"
                style={{ width:"100%", aspectRatio:"4/5", objectFit:"cover", filter:"grayscale(1)", transition:"filter .6s" }}
                onMouseEnter={e => e.target.style.filter = "grayscale(0)"}
                onMouseLeave={e => e.target.style.filter = "grayscale(1)"}
              />
              <div style={{ position:"absolute", bottom:-16, right:-16, width:"60%", height:3, background:LIME }} />
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"100px 40px" }}>
        <RevealDiv style={{ marginBottom:56 }}>
          <SectionLabel>Core Values</SectionLabel>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(24px,4vw,48px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", lineHeight:1.15 }}>
            The principles we don't compromise on.
          </h2>
        </RevealDiv>
        <div className="values-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:1, background:BORDER }}>
          {VALUES.map(({ n, title, desc }) => (
            <RevealDiv key={n} className="card" style={{ padding:40, border:"none", borderRadius:0 }}>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:48, fontWeight:700, color:LIME, letterSpacing:"-.04em", lineHeight:1, marginBottom:20 }}>{n}</div>
              <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:600, color:"#fff", marginBottom:12 }}>{title}</h3>
              <p style={{ color:ZINC400, fontSize:14, lineHeight:1.7 }}>{desc}</p>
            </RevealDiv>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ background:"rgba(8,4,18,0.85)", borderTop:`1px solid ${BORDER}`, padding:"100px 40px" }}>
        <div style={{ maxWidth:1440, margin:"0 auto" }}>
          <RevealDiv style={{ marginBottom:56 }}>
            <SectionLabel>Engineering Leadership</SectionLabel>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(24px,4vw,48px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", lineHeight:1.15 }}>The people behind the code.</h2>
          </RevealDiv>
          <div className="team-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:24 }}>
            {TEAM.map(({ name, role, bio, img }) => (
              <RevealDiv key={name} className="card" style={{ padding:0, overflow:"hidden" }}>
                <div className="img-hover" style={{ overflow:"hidden", aspectRatio:"1" }}>
                  <img src={img} alt={name} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
                </div>
                <div style={{ padding:24 }}>
                  <h4 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:600, color:"#fff", marginBottom:4 }}>{name}</h4>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".08em", color:LIME, marginBottom:12 }}>{role}</p>
                  <p style={{ fontSize:13, color:ZINC400, lineHeight:1.6 }}>{bio}</p>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"100px 40px" }}>
        <RevealDiv style={{ marginBottom:48 }}>
          <SectionLabel>Our Capabilities</SectionLabel>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(24px,4vw,48px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", lineHeight:1.15 }}>A stack optimized for speed.</h2>
        </RevealDiv>
        <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
          {STACK.map(t => <TechPill key={t} label={t} />)}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background:"rgba(8,4,18,0.85)", borderTop:`1px solid ${BORDER}`, padding:"100px 40px" }}>
        <div style={{ maxWidth:1440, margin:"0 auto" }}>
          <RevealDiv style={{ marginBottom:56 }}>
            <SectionLabel>What Clients Say</SectionLabel>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(24px,4vw,48px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", lineHeight:1.15 }}>Trusted by leaders.</h2>
          </RevealDiv>
          <div className="testimonials-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, background:BORDER }}>
            {[
              { q:"The engineering precision NexbeeLabs brought to our fintech platform was beyond anything we've seen. Pure technical mastery.", name:"John Doe",    title:"CTO, FinStream"      },
              { q:"They delivered a complex SaaS dashboard in record time with zero compromise on quality. A rare partner in today's market.",  name:"Jane Smith",  title:"Product Lead, Velocity"},
              { q:"Working with NexbeeLabs felt like having our own high-stakes engineering team. Direct, honest, and effective.",             name:"Arif Rahman", title:"CEO, Dhaka Tech"      },
            ].map(({ q, name, title }) => (
              <RevealDiv key={name} className="testimonial-card" style={{ borderRadius:0 }}>
                <Stars />
                <p style={{ color:"#e5e2e1", lineHeight:1.7, marginBottom:24, fontStyle:"italic" }}>"{q}"</p>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, color:"#fff", fontSize:14 }}>{name}</div>
                <div style={{ fontSize:12, color:ZINC500, textTransform:"uppercase", letterSpacing:".06em", marginTop:4 }}>{title}</div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
