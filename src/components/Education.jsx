import React from 'react';

export default function Education({ education }) {
    return (
        <section className="page">
            <h1>Education</h1>
            <div className="education-grid">
                {education.map(degree => (
                    <article className="education-card" key={degree.school}>
                        <h2>{degree.degree}</h2>
                        <p>{degree.school}</p>
                        <p className="muted">{degree.location}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
