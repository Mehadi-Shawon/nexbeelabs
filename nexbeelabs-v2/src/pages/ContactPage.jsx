import { useState } from "react";
import { LIME, BORDER, ZINC400, ZINC500, SURFACE } from "../styles/tokens";
import { useReveal } from "../hooks";
import { Icon, SectionLabel, RevealDiv } from "../components/UI";

// ⚠️  Replace with your actual Formspree form ID from https://formspree.io
const FORMSPREE_ID = "YOUR_FORM_ID";

export default function ContactPage() {
  useReveal();

  const [form, setForm]       = useState({ name:"", email:"", company:"", service:"", budget:"", message:"" });
  const [sent, setSent]       = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError]     = useState(null);

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method:  "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body:    JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
      } else {
        const data = await res.json();
        setError(data?.errors?.[0]?.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="section-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"100px 40px 80px" }}>
        <RevealDiv>
          <SectionLabel>Contact</SectionLabel>
          <div style={{ borderLeft:`3px solid ${LIME}`, paddingLeft:32, marginTop:16 }}>
            <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(32px,6vw,80px)", fontWeight:700, letterSpacing:"-.04em", color:"#fff", lineHeight:1.1, marginBottom:20 }}>
              Let's talk about<br />what you're building.
            </h1>
            <p style={{ fontSize:"clamp(15px,2vw,18px)", color:ZINC400, lineHeight:1.7, maxWidth:520 }}>
              We partner with forward-thinking companies to build high-performance digital products. Your journey from vision to execution starts with one conversation.
            </p>
          </div>
        </RevealDiv>
      </section>

      {/* Main grid */}
      <section className="inner-pad" style={{ maxWidth:1440, margin:"0 auto", padding:"0 40px 120px" }}>
        <div className="contact-grid" style={{ display:"grid", gridTemplateColumns:"5fr 7fr", gap:80 }}>

          {/* Left info panel */}
          <div>
            <RevealDiv>
              {/* Contact details */}
              <div style={{ background:SURFACE, border:`1px solid ${BORDER}`, padding:40, marginBottom:24 }}>
                <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:28, fontWeight:700, color:"#fff", letterSpacing:"-.03em", marginBottom:12 }}>Get in touch</h2>
                <p style={{ color:ZINC400, fontSize:15, lineHeight:1.7, marginBottom:36 }}>
                  Whether you have a fully scoped RFP or just a spark of an idea, we're ready to provide technical insight and strategic direction.
                </p>

                {[
                  { icon:"location_on", label:"Location",      val:"Dhaka, Bangladesh"          },
                  { icon:"mail",        label:"Email",         val:"hello@nexbeelabs.com"        },
                  { icon:"schedule",    label:"Working Hours", val:"Mon – Fri · 09:00–18:00 BST" },
                  { icon:"bolt",        label:"Response Time", val:"Within 12–24 hours"          },
                ].map(({ icon, label, val }) => (
                  <div key={label} style={{ display:"flex", gap:16, alignItems:"flex-start", marginBottom:24 }}>
                    <Icon name={icon} style={{ color:LIME, fontSize:22, flexShrink:0, marginTop:2 }} />
                    <div>
                      <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".08em", color:LIME, marginBottom:4 }}>{label}</p>
                      <p style={{ color:"#e5e2e1", fontSize:15 }}>{val}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Process box */}
              <div style={{ background:LIME, padding:32 }}>
                <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, color:"#000", marginBottom:24, textTransform:"uppercase", letterSpacing:"-.02em" }}>What happens next</h3>
                {[
                  "We review your brief and respond in <24h",
                  "Discovery call to scope the engagement",
                  "Technical proposal + timeline in 3 days",
                  "Project kickoff and sprint planning",
                ].map((step, i) => (
                  <div key={i} style={{ display:"flex", gap:16, alignItems:"flex-start", marginBottom: i<3 ? 20 : 0 }}>
                    <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:12, fontWeight:700, color:"rgba(0,0,0,.5)", minWidth:20, marginTop:1 }}>0{i+1}</span>
                    <p style={{ fontSize:14, color:"#000", lineHeight:1.5 }}>{step}</p>
                  </div>
                ))}
              </div>
            </RevealDiv>
          </div>

          {/* Right: Form */}
          <RevealDiv delay={2}>
            {sent ? (
              <div style={{ background:SURFACE, border:`1px solid ${LIME}`, padding:64, textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:400 }}>
                <Icon name="check_circle" style={{ color:LIME, fontSize:64, marginBottom:24 }} />
                <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:32, fontWeight:700, color:"#fff", marginBottom:12, letterSpacing:"-.03em" }}>Message Sent.</h3>
                <p style={{ color:ZINC400, fontSize:16, lineHeight:1.7 }}>We'll be in touch within 24 hours. Check your inbox.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ background:SURFACE, border:`1px solid ${BORDER}`, padding:"clamp(24px,4vw,48px)" }}>
                <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, color:"#fff", marginBottom:36, letterSpacing:"-.02em" }}>Tell us about your project</h3>

                <div className="form-row-2col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 32px" }}>
                  <div className="form-row">
                    <input type="text"  placeholder=" " value={form.name}  onChange={set("name")}  required />
                    <label>Full Name *</label>
                  </div>
                  <div className="form-row">
                    <input type="email" placeholder=" " value={form.email} onChange={set("email")} required />
                    <label>Email Address *</label>
                  </div>
                </div>

                <div className="form-row">
                  <input type="text" placeholder=" " value={form.company} onChange={set("company")} />
                  <label>Company / Organization</label>
                </div>

                <div className="form-row">
                  <select value={form.service} onChange={set("service")} style={{ color: form.service ? "#e5e2e1" : ZINC500 }}>
                    <option value="">— Select a service</option>
                    <option>Web Development</option>
                    <option>Brand Identity</option>
                    <option>E-Commerce</option>
                    <option>Mobile App</option>
                    <option>Custom Software</option>
                    <option>SEO &amp; Growth</option>
                  </select>
                  <label>Service Needed</label>
                </div>

                <div className="form-row">
                  <select value={form.budget} onChange={set("budget")} style={{ color: form.budget ? "#e5e2e1" : ZINC500 }}>
                    <option value="">— Select budget range</option>
                    <option>$5k – $15k</option>
                    <option>$15k – $50k</option>
                    <option>$50k – $100k</option>
                    <option>$100k+</option>
                  </select>
                  <label>Budget Range</label>
                </div>

                <div className="form-row">
                  <textarea rows={5} placeholder=" " value={form.message} onChange={set("message")} required />
                  <label>Project Brief *</label>
                </div>

                {error && (
                  <div style={{ background:"rgba(255,60,60,.1)", border:"1px solid rgba(255,60,60,.3)", color:"#ff6b6b", padding:"12px 16px", marginBottom:20, fontSize:14 }}>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="lime-btn"
                  style={{ width:"100%", justifyContent:"center", marginTop:8, fontSize:15, padding:"18px 0", opacity: sending ? 0.7 : 1 }}
                >
                  {sending ? (
                    <>
                      <span style={{ display:"inline-block", width:16, height:16, border:"2px solid #000", borderTopColor:"transparent", borderRadius:"50%", animation:"spin .7s linear infinite", marginRight:8 }} />
                      Sending…
                    </>
                  ) : (
                    <>Send Message <Icon name="send" style={{ fontSize:18 }} /></>
                  )}
                </button>
              </form>
            )}
          </RevealDiv>
        </div>
      </section>
    </div>
  );
}
