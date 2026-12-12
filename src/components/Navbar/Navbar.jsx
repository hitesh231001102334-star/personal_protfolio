import { useState } from "react";
import { navLinks, profile } from "../../data/portfolioData.jsx";
import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    function handleLinkClick() {
        setMenuOpen(false);
    }

    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <a href="#home" className="navbar-brand" onClick={handleLinkClick}>
                    {profile.name}
                </a>

                <button
                    type="button"
                    className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-expanded={menuOpen}
                    aria-label="Toggle navigation menu"
                >
                    <span className="toggle-bar" />
                    <span className="toggle-bar" />
                    <span className="toggle-bar" />
                </button>

                <ul className={`navbar-links ${menuOpen ? "is-open" : ""}`}>
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="navbar-link" onClick={handleLinkClick}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
