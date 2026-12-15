import React from 'react';

export default function Education({ education, research }) {
    return (
        <section className="page">
            <h1>Education</h1>
            <div className="education-grid">
                {education.map(degree => (
                    <article className="education-card" key={degree.degree}>
                        <h2>{degree.degree}</h2>
                        <p>{degree.school}</p>
                        <p className="muted">{degree.location}</p>
                    </article>
                ))}
            </div>
            <section className="academic-research" aria-labelledby="research-title">
                <h2 id="research-title">Research</h2>
                <article className="research-card">
                    <p className="eyebrow">Master’s thesis · {research.institution} · {research.year}</p>
                    <h3>{research.title}</h3>
                    <p className="research-summary">{research.summary}</p>
                    <p>Advised by {research.advisors}</p>
                    <a className="button button-secondary" href={research.url}>
                        View thesis in the university repository <span aria-hidden="true">↗</span>
                    </a>
                </article>
            </section>
        </section>
    );
}
