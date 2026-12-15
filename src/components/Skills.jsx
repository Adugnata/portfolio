import React from 'react';

export default function Skills({ skills }) {
    return (
        <section className="page">
            <h1>Skills</h1>
            <ul className="skills-grid">
                {skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
        </section>
    );
}
