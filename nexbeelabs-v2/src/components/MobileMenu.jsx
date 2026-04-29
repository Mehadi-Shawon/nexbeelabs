import { ZINC400, LIME } from "../styles/tokens";
import { Icon } from "./UI";

export default function MobileMenu({ open, navigate, page, onClose }) {
  const links = ["home", "services", "work", "about", "contact"];
  return (
    <div className={`mobile-menu ${open ? "" : "closed"}`}>
      <button
        onClick={onClose}
        style={{ position: "absolute", top: 32, right: 40, background: "none", border: "none", color: ZINC400 }}
      >
        <Icon name="close" style={{ fontSize: 32 }} />
      </button>
      {links.map(l => (
        <a
          key={l}
          className={page === l ? "active" : ""}
          onClick={() => { navigate(l); onClose(); }}
        >
          {l}
        </a>
      ))}
    </div>
  );
}
