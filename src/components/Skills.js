import React from 'react';
import '../css/Skills.css';

const Skills = ({ skills }) => {
    const sortedSkills = [...skills].sort();

    return (
        <section className="page-section">
            <div className="section-heading">
                <p className="eyebrow">Core toolkit</p>
                <h1>Skills</h1>
                <p>Technologies I use to build, ship, observe, and operate production software.</p>
            </div>
            <div className="skills-container">
                {sortedSkills.map((skill) => (
                    <div key={skill} className="skill-item">
                        {skill}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
