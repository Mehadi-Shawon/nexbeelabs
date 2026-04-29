import { useState, useRef, useCallback, useEffect } from "react";
import { useCursor } from "./hooks";
import Header     from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import Footer     from "./components/Footer";
import HomePage     from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import WorkPage     from "./pages/WorkPage";
import AboutPage    from "./pages/AboutPage";
import ContactPage  from "./pages/ContactPage";
import "./styles/global.css";

const PAGES = {
  home:     HomePage,
  services: ServicesPage,
  work:     WorkPage,
  about:    AboutPage,
  contact:  ContactPage,
};

export default function App() {
  const [page, setPage]           = useState("home");
  const [pageKey, setPageKey]     = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cursorRef, ringRef }    = useCursor();

  const navigate = useCallback((p) => {
    setPage(p);
    setPageKey(k => k + 1);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const PageComponent = PAGES[page];

  return (
    <div style={{ minHeight: "100vh", position: "relative", zIndex: 1 }}>
      {/* Ambient FX */}
      <div className="grain-overlay" />
      <div className="scanline" />
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef}   className="cursor-ring" />

      {/* Navigation */}
      <MobileMenu open={mobileOpen} navigate={navigate} page={page} onClose={() => setMobileOpen(false)} />
      <Header     page={page}       navigate={navigate} setMobileOpen={setMobileOpen} />

      {/* Page content — key forces re-mount + animation on route change */}
      <main key={pageKey} className="page-enter" style={{ position: "relative", zIndex: 3 }}>
        <PageComponent navigate={navigate} />
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}
