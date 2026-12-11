import { useCallback, useState } from "react";
import PropTypes from "prop-types";
import ContactPopup from "./ContactPopup.jsx";

const pages = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];

function NavBar({ activeTab, setActiveTab }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const closeContact = useCallback(() => setIsContactOpen(false), []);

  function navigateTo(page) {
    setActiveTab(page);
    setIsMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-container">
        <button className="nav-brand" onClick={() => navigateTo("home")}>
          Luigi <span>Di Emidio</span>
        </button>
        <button
          className="nav-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <nav
          className={`nav-items${isMenuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {pages.map((page) => (
            <button
              className="nav-button"
              type="button"
              key={page.id}
              aria-current={
                activeTab === page.id || (page.id === "projects" && activeTab === "game")
                  ? "page"
                  : undefined
              }
              onClick={() => navigateTo(page.id)}
            >
              {page.label}
            </button>
          ))}
          <button
            className="nav-button"
            type="button"
            onClick={() => {
              setIsContactOpen(true);
              setIsMenuOpen(false);
            }}
          >
            Contact
          </button>
        </nav>
      </div>
      {isContactOpen && <ContactPopup onClose={closeContact} />}
    </header>
  );
}

NavBar.propTypes = {
  activeTab: PropTypes.oneOf([...pages.map((page) => page.id), "game"]).isRequired,
  setActiveTab: PropTypes.func.isRequired,
};

export default NavBar;