import { LIME, BORDER, ZINC400, ZINC500 } from "../styles/tokens";
import { Icon } from "./UI";

export default function Footer({ navigate }) {
  return (
    <footer style={{ background: "rgba(8,4,18,0.85)", borderTop: `1px solid ${BORDER}` }}>
      <div className="footer-pad" style={{ maxWidth: 1440, margin: "0 auto", padding: "80px 40px 40px" }}>

        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 64, marginBottom: 64 }}>
          {/* Brand col */}
          <div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, textTransform: "uppercase", letterSpacing: "-.04em", marginBottom: 20 }}>
              Nexbee<span style={{ color: LIME }}>Labs</span>
            </div>
            <p style={{ color: ZINC400, fontSize: 14, lineHeight: 1.7, maxWidth: 300, marginBottom: 28 }}>
              A premier digital engineering agency focused on performance, precision, and direct results. Based in Dhaka, operating globally.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { icon: "work",   label: "LinkedIn" },
                { icon: "public", label: "Twitter"  },
                { icon: "code",   label: "GitHub"   },
              ].map(({ icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  style={{ width: 40, height: 40, border: `1px solid ${BORDER}`, background: "none", color: ZINC400, display: "flex", alignItems: "center", justifyContent: "center", transition: "all .25s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = LIME; e.currentTarget.style.color = LIME; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = ZINC400; }}
                >
                  <Icon name={icon} />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {[
            { title: "Services", items: [["Web Development","services"],["Brand Identity","services"],["Mobile Apps","services"],["SEO Strategy","services"]] },
            { title: "Company",  items: [["Work","work"],["About","about"],["Contact","contact"]] },
            { title: "Contact",  items: [["hello@nexbeelabs.com",null],["Dhaka, Bangladesh",null],["Mon–Fri, 9–18 BST",null]] },
          ].map(col => (
            <div key={col.title}>
              <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".1em", color:LIME, marginBottom:20 }}>
                {col.title}
              </p>
              <ul style={{ listStyle: "none" }}>
                {col.items.map(([label, pg]) => (
                  <li key={label} style={{ marginBottom: 12 }}>
                    {pg ? (
                      <button
                        onClick={() => navigate(pg)}
                        style={{ background:"none", border:"none", color:ZINC400, fontSize:14, fontFamily:"'Work Sans',sans-serif", transition:"color .2s", padding:0 }}
                        onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                        onMouseLeave={e => e.currentTarget.style.color = ZINC400}
                      >
                        {label}
                      </button>
                    ) : (
                      <span style={{ color: ZINC500, fontSize: 14 }}>{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop:`1px solid ${BORDER}`, paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <p style={{ color:ZINC500, fontSize:12, fontFamily:"'Space Grotesk',sans-serif", letterSpacing:".06em" }}>© 2025 NEXBEELABS. ALL RIGHTS RESERVED.</p>
          <p style={{ color:ZINC500, fontSize:12 }}>BUILT FOR PERFORMANCE.</p>
        </div>
      </div>
    </footer>
  );
}
