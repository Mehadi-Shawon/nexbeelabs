import { useState, useEffect } from "react";
import { LIME, BORDER, ZINC500 } from "../styles/tokens";
import { Icon } from "./UI";

export default function Header({ page, navigate, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = ["home", "services", "work", "about", "contact"];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100,
      background: scrolled ? "rgba(7,5,15,.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${BORDER}` : "1px solid transparent",
      transition: "all .4s cubic-bezier(.2,.8,.2,1)",
    }}>
      <div style={{
        maxWidth: 1440, margin: "0 auto",
        padding: "0 40px", height: 80,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <button
          onClick={() => navigate("home")}
          style={{ background: "none", border: "none", fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, textTransform: "uppercase", letterSpacing: "-.04em", color: "#fff", lineHeight: 1 }}
        >
          Nexbee<span style={{ color: LIME }}>Labs</span>
        </button>

        {/* Desktop nav */}
        <nav className="hide-mobile" style={{ display: "flex", gap: 36 }}>
          {links.map(l => (
            <button key={l} className={`nav-link ${page === l ? "active" : ""}`} onClick={() => navigate(l)}>
              {l}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            className="lime-btn nav-cta-btn"
            style={{ padding: "10px 24px", fontSize: 13 }}
            onClick={() => navigate("contact")}
          >
            Start a Project
          </button>
          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            style={{ background: "none", border: `1px solid ${BORDER}`, color: "#fff", padding: "8px 12px", display: "flex", alignItems: "center" }}
          >
            <Icon name="menu" style={{ fontSize: 22 }} />
          </button>
        </div>
      </div>
    </header>
  );
}
