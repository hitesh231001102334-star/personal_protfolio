import { educationList } from "../../data/portfolioData.jsx";
import "./Education.css";

function Education() {
    return (
        <section id="education" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="section-kicker">02 / Education</span>
                    <h2 className="section-title">Academic background</h2>
                </div>

                <div className="education-list">
                    {educationList.map((entry) => (
                        <article key={entry.id} className="education-card">
                            <div className="education-top">
                                <div>
                                    <h3 className="education-degree">{entry.degree}</h3>
                                    <p className="education-school">{entry.institution}</p>
                                </div>
                                <div className="education-meta">
                                    <span className="education-period">{entry.period}</span>
                                    <span className="education-grade">{entry.grade}</span>
                                </div>
                            </div>
                            <p className="education-coursework">
                                <span>Key Subjects:</span> {entry.coursework}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Education;
