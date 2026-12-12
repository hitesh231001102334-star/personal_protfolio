import { profile } from "../../data/portfolioData.jsx";
import "./Header.css";

function Header() {
    return (
        <header id="home" className="hero-header">
            <div className="container hero-grid">
                <div className="hero-content">
                    <p className="hero-role">{profile.role}</p>
                    <h1 className="hero-title">{profile.name}</h1>
                    <p className="hero-tagline">{profile.tagline}</p>

                    <div className="hero-actions">
                        <a href="#contact" className="btn-primary">
                            Contact Me
                        </a>
                        <a href="#about" className="btn-secondary">
                            Read About Me
                        </a>
                    </div>

                    <div className="hero-socials">
                        {profile.socials.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                className="hero-social-link"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="hero-photo-wrap">
                    <img
                        src={profile.photo}
                        alt={profile.name}
                        className="hero-photo"
                    />
                </div>
            </div>
        </header>
    );
}

export default Header;
