import React from 'react';

const Education = ({ education }) => (
    <section className="page-section">
        <div className="section-heading">
            <p className="eyebrow">Academic foundation</p>
            <h1>Education</h1>
            <p>Formal training across computer science, networking, and software engineering fundamentals.</p>
        </div>
        <div className="education-grid">
            {education.map((edu) => (
                <article className="education-card" key={`${edu.degree}-${edu.school}`}>
                    <h2>{edu.degree}</h2>
                    <p>{edu.school}</p>
                    <span>{edu.location}</span>
                </article>
            ))}
        </div>
    </section>
);

export default Education;
