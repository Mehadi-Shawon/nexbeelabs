import { useState, useEffect, useRef } from "react";
import { LIME, SURFACE, BORDER, ZINC400, ZINC500 } from "../styles/tokens";
import { useReveal, useCountUp, useTypewriter } from "../hooks";
import { Icon, SectionLabel, RevealDiv, LimeBtn, GhostBtn, Stars } from "../components/UI";

export default function HomePage({ navigate }) {
  useReveal();

  const statsRef               = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [heroLoaded, setHeroLoaded]     = useState(false);
  const [faqOpen, setFaqOpen]           = useState(null);

  const typedText = useTypewriter(["That Actually Work","That Scale Globally","With Precision","At Lightning Speed"]);
  const c1 = useCountUp(140, 1400, statsVisible);
  const c2 = useCountUp(98,  1200, statsVisible);
  const c3 = useCountUp(12,  1000, statsVisible);

  useEffect(() => { setTimeout(() => setHeroLoaded(true), 100); }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: .4 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const faqs = [
    { q: "How long does a typical project take?",    a: "Usually 6–12 weeks depending on complexity. We work in 2-week sprints with clear milestones and transparent roadmaps." },
    { q: "Do you provide maintenance after launch?", a: "Yes. All projects include a 60-day post-launch support window. Long-term retainer plans are available." },
    { q: "What tech stack do you use?",              a: "React, Next.js, TypeScript, Node.js, PostgreSQL, AWS, Docker. We choose the right tool for each project, not the fashionable one." },
    { q: "Do you work with startups?",               a: "Absolutely. From seed-stage products to enterprise-scale platforms — we scale our process to match your stage." },
  ];

  const services = [
    { icon: "web",           title: "Web Development",  desc: "Fast, scalable, and secure applications built with modern frameworks." },
    { icon: "brush",         title: "Brand Identity",   desc: "Visual systems that communicate authority and technical prowess." },
    { icon: "monitoring",    title: "SEO Strategy",     desc: "Data-driven optimization to dominate search rankings." },
    { icon: "shopping_cart", title: "E-Commerce",       desc: "High-conversion checkout flows for frictionless global transactions." },
    { icon: "smartphone",    title: "Mobile Apps",      desc: "Native-feel performance across iOS and Android." },
    { icon: "terminal",      title: "Custom Software",  desc: "Bespoke internal tools and automation for complex workflows." },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="hero-pad"
        style={{ maxWidth: 1440, margin: "0 auto", padding: "80px 40px 100px", minHeight: "90vh", display: "flex", alignItems: "center" }}
      >
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 480px", gap: 64, alignItems: "center", width: "100%" }}>

          {/* Copy */}
          <div style={{ opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "none" : "translateY(32px)", transition: "all .8s cubic-bezier(.2,.8,.2,1)" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:10, border:`1px solid rgba(204,255,0,.4)`, padding:"6px 14px", marginBottom:32 }}>
              <span style={{ width:6, height:6, background:LIME, borderRadius:"50%", animation:"pulse 2s infinite" }} />
              <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".1em", color:LIME }}>Digital Agency · Dhaka</span>
            </div>

            <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(40px,6vw,88px)", fontWeight:700, lineHeight:1.05, letterSpacing:"-.04em", color:"#fff", marginBottom:0 }}>
              We Build<br />Digital Products
            </h1>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(40px,6vw,88px)", fontWeight:700, lineHeight:1.05, letterSpacing:"-.04em", color:LIME, marginBottom:28, minHeight:"1.1em" }}>
              {typedText}
              <span style={{ animation:"blink 1s infinite", borderRight:`3px solid ${LIME}`, marginLeft:2 }}>&nbsp;</span>
            </div>

            <p style={{ fontFamily:"'Work Sans',sans-serif", fontSize:"clamp(16px,2vw,20px)", lineHeight:1.6, color:ZINC400, maxWidth:520, marginBottom:44 }}>
              High-performance engineering meets direct digital strategy. We don't do fluff — we deliver measurable results for industry leaders.
            </p>

            <div className="hero-btns" style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
              <LimeBtn onClick={() => navigate("contact")}>
                Start a Project <Icon name="arrow_forward" style={{ fontSize:18 }} />
              </LimeBtn>
              <GhostBtn onClick={() => navigate("work")}>View Our Work</GhostBtn>
            </div>

            <div className="hero-stats" style={{ display:"flex", gap:40, marginTop:56, paddingTop:40, borderTop:`1px solid ${BORDER}` }}>
              {[["7+","Years Experience"],["140+","Projects Delivered"],["98%","Client Retention"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:28, fontWeight:700, color:"#fff", letterSpacing:"-.03em" }}>{n}</div>
                  <div style={{ fontSize:12, color:ZINC500, fontFamily:"'Space Grotesk',sans-serif", textTransform:"uppercase", letterSpacing:".08em", marginTop:4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard card — hidden on tablet/mobile via CSS class */}
          <div className="hero-card" style={{ position:"relative", opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "none" : "translateY(32px)", transition:"all 1s cubic-bezier(.2,.8,.2,1) .2s" }}>
            <div style={{ background:SURFACE, border:`1px solid ${BORDER}`, padding:32, position:"relative", zIndex:2, animation:"floatY 5s ease-in-out infinite" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
                <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".1em", color:LIME }}>Live Build Feed</span>
                <span style={{ width:8, height:8, borderRadius:"50%", background:LIME, boxShadow:`0 0 12px ${LIME}`, animation:"pulse 2s infinite" }} />
              </div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:80, fontWeight:700, lineHeight:1, color:"#fff", marginBottom:8 }}>98</div>
              <div style={{ fontSize:13, color:ZINC500, marginBottom:28 }}>Performance Score · Lighthouse</div>

              {[
                { label:"Page Speed",    val:"98%"  },
                { label:"Accessibility", val:"96%"  },
                { label:"SEO",           val:"100%" },
                { label:"Best Practices",val:"95%"  },
              ].map(({ label, val }) => (
                <div key={label} style={{ marginBottom:14 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontSize:12, color:ZINC400 }}>{label}</span>
                    <span style={{ fontSize:12, fontFamily:"'Space Grotesk',sans-serif", color:"#fff", fontWeight:600 }}>{val}</span>
                  </div>
                  <div style={{ height:2, background:BORDER, position:"relative" }}>
                    <div style={{ position:"absolute", top:0, left:0, height:"100%", width:val, background:LIME, transition:"width 1.5s cubic-bezier(.2,.8,.2,1) .5s" }} />
                  </div>
                </div>
              ))}

              <div style={{ marginTop:24, paddingTop:20, borderTop:`1px solid ${BORDER}` }}>
                {[
                  { text:"Design system implementation", active:true,  ping:true  },
                  { text:"Homepage responsive build",    active:true,  ping:false },
                  { text:"Brand identity finalization",  active:false, ping:false },
                ].map(({ text, active, ping }) => (
                  <div key={text} style={{ display:"flex", gap:12, alignItems:"center", paddingBottom:12, borderBottom:`1px solid ${BORDER}`, marginBottom:12 }}>
                    <div style={{ position:"relative", width:8, height:8, flexShrink:0 }}>
                      <div style={{ width:8, height:8, borderRadius:"50%", background: active ? LIME : BORDER }} />
                      {ping && <div style={{ position:"absolute", inset:0, borderRadius:"50%", background:LIME, animation:"ping 1.5s infinite" }} />}
                    </div>
                    <span style={{ fontSize:13, color: active ? "#e5e2e1" : ZINC500 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position:"absolute", bottom:-10, right:-10, left:10, top:10, background:"#18142a", border:`1px solid ${BORDER}`, zIndex:1 }} />
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div ref={statsRef} style={{ background:"rgba(8,4,18,0.85)", borderTop:`1px solid ${BORDER}`, borderBottom:`1px solid ${BORDER}`, padding:"56px 40px" }}>
        <div className="stats-grid" style={{ maxWidth:1440, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:40 }}>
          {[
            { num: c1,   suffix: "+",  label: "Projects Shipped"       },
            { num: c2,   suffix: "%",  label: "Lighthouse Score Avg"   },
            { num: c3,   suffix: "ms", label: "Avg API Latency"        },
            { num: "24/7", suffix:"",  label: "System Uptime"          },
          ].map(({ num, suffix, label }) => (
            <div key={label} style={{ animation: statsVisible ? "counterUp .6s cubic-bezier(.2,.8,.2,1) both" : "none" }}>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(36px,5vw,64px)", fontWeight:700, color:"#fff", letterSpacing:"-.04em", lineHeight:1 }}>
                {num}{suffix}
              </div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".1em", color:ZINC500, marginTop:8 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TICKER ── */}
      <div style={{ borderBottom:`1px solid ${BORDER}`, padding:"20px 0", overflow:"hidden" }}>
        <div className="ticker-inner">
          {["Fintech Solutions","Global E-Commerce","Tech Startups","Industrial SaaS","Healthcare Systems","Real Estate Portals",
            "Fintech Solutions","Global E-Commerce","Tech Startups","Industrial SaaS","Healthcare Systems","Real Estate Portals"].map((t,i) => (
            <span key={i} style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(20px,3vw,28px)", fontWeight:700, textTransform:"uppercase", letterSpacing:"-.03em", color: i%6===0 ? LIME : BORDER, marginRight:64 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* ── SERVICES TEASER ── */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"120px 40px" }}>
        <RevealDiv>
          <SectionLabel>What We Do</SectionLabel>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(28px,4vw,56px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", marginBottom:16, maxWidth:600, lineHeight:1.15 }}>
            Everything your digital presence needs
          </h2>
          <p style={{ color:ZINC400, maxWidth:480, marginBottom:64, lineHeight:1.7 }}>Specialized services that focus on conversion, speed, and engineering excellence.</p>
        </RevealDiv>
        <div className="services-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, background:BORDER }}>
          {services.map(({ icon, title, desc }) => (
            <RevealDiv key={title} className="card" style={{ padding:40, border:"none", borderRadius:0 }}>
              <Icon name={icon} className="service-icon" style={{ marginBottom:24, display:"block" }} />
              <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:600, color:"#fff", marginBottom:12, letterSpacing:"-.02em" }}>{title}</h3>
              <p style={{ color:ZINC400, fontSize:15, lineHeight:1.6 }}>{desc}</p>
            </RevealDiv>
          ))}
        </div>
        <div style={{ marginTop:40, textAlign:"center" }}>
          <LimeBtn onClick={() => navigate("services")}>Explore All Services <Icon name="east" style={{ fontSize:18 }} /></LimeBtn>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={{ background:"rgba(8,4,18,0.85)", borderTop:`1px solid ${BORDER}`, padding:"120px 40px" }}>
        <div style={{ maxWidth:1440, margin:"0 auto" }}>
          <RevealDiv style={{ marginBottom:64 }}>
            <SectionLabel>Why NexbeeLabs</SectionLabel>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(28px,4vw,56px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", maxWidth:500, lineHeight:1.15 }}>
              Built different.<br />Delivers different.
            </h2>
          </RevealDiv>
          <div className="why-grid" style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:1, background:BORDER }}>
            {[
              { icon:"bolt",       title:"Extreme Speed",    desc:"Optimized for sub-second responses and lightning-fast interactions." },
              { icon:"target",     title:"Direct Results",   desc:"Every pixel and line of code serves a business KPI." },
              { icon:"shield",     title:"Ironclad Security",desc:"Enterprise-grade protection built into the foundation." },
              { icon:"groups",     title:"Senior Talent",    desc:"No juniors. You work directly with specialists." },
              { icon:"visibility", title:"Full Clarity",     desc:"Transparent roadmaps and real-time tracking throughout." },
            ].map(({ icon, title, desc }) => (
              <RevealDiv key={title} className="card" style={{ padding:32, border:"none", borderRadius:0 }}>
                <Icon name={icon} style={{ fontSize:32, color:LIME, marginBottom:24, display:"block" }} />
                <h4 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:600, color:"#fff", marginBottom:10, letterSpacing:"-.02em" }}>{title}</h4>
                <p style={{ fontSize:14, color:ZINC500, lineHeight:1.6 }}>{desc}</p>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"120px 40px" }}>
        <RevealDiv style={{ marginBottom:64 }}>
          <SectionLabel>Client Feedback</SectionLabel>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(28px,4vw,56px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", lineHeight:1.15 }}>Trusted by leaders.</h2>
        </RevealDiv>
        <div className="testimonials-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, background:BORDER }}>
          {[
            { q:"NexbeeLabs transformed our checkout. Conversions jumped 40% in the first month.", name:"Arif Ahmed",    title:"CEO, Fintech Flow"        },
            { q:"The most professional engineering team I've worked with. Direct, honest, and fast.", name:"Tasnim Jahan", title:"Founder, LuxeRetail"      },
            { q:"Their attention to technical detail is unmatched. Our platform is finally stable.", name:"Sadia Rahman",  title:"CTO, HealthSync"          },
            { q:"They didn't just build what we asked; they built what we actually needed.", name:"Nusrat Karim",  title:"Director, GreenTech"      },
            { q:"Minimalism that packs a punch. Our brand finally feels as premium as our product.", name:"Rezwan Kabir",  title:"VP Design, Aura Labs"    },
            { q:"No fluff. Just high-end delivery. The only agency we trust with our core product.", name:"Imran Hossain", title:"Founder, Urban Logistics" },
          ].map(({ q, name, title }) => (
            <RevealDiv key={name} className="testimonial-card" style={{ borderRadius:0 }}>
              <Stars />
              <p style={{ color:"#e5e2e1", lineHeight:1.7, marginBottom:24, fontStyle:"italic" }}>"{q}"</p>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, color:"#fff", fontSize:14 }}>{name}</div>
              <div style={{ fontSize:12, color:ZINC500, textTransform:"uppercase", letterSpacing:".06em", marginTop:4 }}>{title}</div>
            </RevealDiv>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background:"rgba(8,4,18,0.85)", borderTop:`1px solid ${BORDER}`, padding:"120px 40px" }}>
        <div style={{ maxWidth:800, margin:"0 auto" }}>
          <RevealDiv style={{ marginBottom:64 }}>
            <SectionLabel>FAQ</SectionLabel>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(28px,4vw,52px)", fontWeight:700, letterSpacing:"-.03em", color:"#fff", lineHeight:1.15 }}>Frequently asked.</h2>
          </RevealDiv>
          {faqs.map(({ q, a }, i) => (
            <div key={q} className="faq-item">
              <button onClick={() => setFaqOpen(faqOpen===i ? null : i)} style={{ width:"100%", textAlign:"left", background:"none", border:"none", padding:"24px 0", display:"flex", justifyContent:"space-between", alignItems:"center", gap:16 }}>
                <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(15px,2vw,18px)", fontWeight:600, color: faqOpen===i ? LIME : "#fff", transition:"color .2s" }}>{q}</span>
                <Icon name={faqOpen===i ? "remove" : "add"} style={{ color:LIME, flexShrink:0 }} />
              </button>
              <div className={`faq-answer ${faqOpen===i ? "open" : ""}`}>
                <p style={{ color:ZINC400, lineHeight:1.7, paddingBottom:24, fontSize:15 }}>{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section style={{ padding:"0 40px 120px", maxWidth:1440, margin:"0 auto" }}>
        <RevealDiv>
          <div className="cta-block" style={{ background:LIME, padding:"80px 64px", display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", animation:"limeGlow 3s ease infinite" }}>
            <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".1em", color:"rgba(0,0,0,.5)", marginBottom:20 }}>Let's Build Something</p>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(40px,7vw,96px)", fontWeight:700, color:"#000", letterSpacing:"-.04em", lineHeight:1.0, marginBottom:32 }}>Ready to build?</h2>
            <p style={{ color:"rgba(0,0,0,.65)", fontSize:"clamp(15px,2vw,18px)", maxWidth:480, lineHeight:1.6, marginBottom:40 }}>Let's discuss your next digital product. We're ready to engineer something exceptional.</p>
            <button className="lime-btn" style={{ background:"#000", color:"#fff", fontSize:16, padding:"18px 48px" }} onClick={() => navigate("contact")}>
              Start a Project <Icon name="arrow_forward" style={{ fontSize:20 }} />
            </button>
          </div>
        </RevealDiv>
      </section>
    </div>
  );
}
