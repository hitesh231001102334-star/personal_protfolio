import { skillGroups } from "../../data/portfolioData.jsx";
import "./Skills.css";

function Skills() {
    return (
        <section id="skills" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="section-kicker">03 / Skills</span>
                    <h2 className="section-title">Tools and technologies</h2>
                </div>

                <div className="skills-grid">
                    {skillGroups.map((group) => (
                        <div key={group.category} className="skills-card">
                            <h3 className="skills-category">{group.category}</h3>
                            <ul className="skills-list">
                                {group.items.map((skill) => (
                                    <li key={skill.name} className="skill-item">
                                        <span className="skill-name">{skill.name}</span>
                                        <span className="skill-level">{skill.level}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
