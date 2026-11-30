import { NAV_ITEMS } from "../data/content";

export default function Navbar({ activeTab, onSelectTab }) {
  return (
    <header className="navbar">
      <div
        className="navbar__logo"
        onClick={() => onSelectTab("home")}
        role="button"
        tabIndex={0}
      >
        atelier 08
      </div>

      <nav className="navbar__links">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`navbar__link ${activeTab === item.id ? "active" : ""}`}
            onClick={() => onSelectTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="btn-primary navbar__cta"
        onClick={() => onSelectTab("start")}
      >
        Начать
      </button>
    </header>
  );
}
