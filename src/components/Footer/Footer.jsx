import { navLinks, profile } from "../../data/portfolioData.jsx";
import "./Footer.css";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-inner">
                <p className="footer-copy">
                    &copy; {currentYear} {profile.name}. Built with React.
                </p>

                <ul className="footer-links">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="footer-link">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}

export default Footer;
