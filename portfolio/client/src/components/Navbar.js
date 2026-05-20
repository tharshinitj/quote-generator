import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" }
];

function Navbar({
  activeSection,
  mobileMenuOpen,
  onNavClick,
  onThemeToggle,
  setMobileMenuOpen,
  theme
}) {
  return (
    <header className="navbar">
      <button className="brand-mark brand-button" onClick={() => onNavClick("home")}>
        <span>MyPortfolio</span>
      </button>

      <nav className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={activeSection === item.id ? "nav-link active" : "nav-link"}
            onClick={() => onNavClick(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <button className="icon-button" onClick={onThemeToggle} aria-label="Toggle color theme">
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>
        <button
          className="icon-button mobile-toggle"
          onClick={() => setMobileMenuOpen((currentState) => !currentState)}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
