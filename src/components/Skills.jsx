import React from 'react';
import '../css/Skills.css';

export default function Skills({ groups, certifications, github }) {
    return (
        <section className="page skills-page" aria-labelledby="skills-title">
            <h1 id="skills-title">Skills</h1>
            <div className="skill-groups">
                {groups.map(({ title, items }) => (
                    <section className="skill-group" key={title}>
                        <h2>{title}</h2>
                        <ul className="tags">
                            {items.map(skill => <li key={skill}>{skill}</li>)}
                        </ul>
                    </section>
                ))}
            </div>

            <div className="skills-credentials">
                <section aria-labelledby="certifications-title">
                    <h2 id="certifications-title">Certifications</h2>
                    <ul className="certification-list">
                        {certifications.map(({ title, issuer }) => (
                            <li key={title}>
                                <span className="certification-name">{title}</span>
                                <span className="certification-issuer">{issuer}</span>
                            </li>
                        ))}
                    </ul>
                </section>
                <aside className="github-card" aria-labelledby="github-title">
                    <h2 id="github-title">GitHub</h2>
                    <p>@{new URL(github).pathname.slice(1)}</p>
                    <a className="button button-primary" href={github}>
                        View GitHub profile <span aria-hidden="true">↗</span>
                    </a>
                </aside>
            </div>
        </section>
    );
}
