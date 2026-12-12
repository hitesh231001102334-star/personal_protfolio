import { aboutData } from "../../data/portfolioData.jsx";
import "./About.css";

function About() {
    return (
        <section id="about" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="section-kicker">01 / About Me</span>
                    <h2 className="section-title">A quick introduction</h2>
                </div>

                <div className="about-grid">
                    <div className="about-copy">
                        {aboutData.paragraphs.map((text, idx) => (
                            <p key={idx} className="about-paragraph">
                                {text}
                            </p>
                        ))}
                    </div>

                    <dl className="about-facts">
                        {aboutData.highlights.map((item) => (
                            <div key={item.label} className="about-fact-row">
                                <dt className="about-fact-label">{item.label}</dt>
                                <dd className="about-fact-value">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}

export default About;
