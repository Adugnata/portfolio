import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Skills.css';

export default function Skills({ groups }) {
    return (
        <section className="page engineering-page" aria-labelledby="skills-title">
            <h1 id="skills-title">Skills</h1>
            {groups.map(({ title, summary, tools }) => (
                <section className="engineering-row" key={title}>
                    <h2>{title}</h2>
                    <div>
                        <p>{summary}</p>
                        <p className="skill-tools">{tools.join(' · ')}</p>
                    </div>
                </section>
            ))}
            <Link className="work-link" to="/experience">View recent experience →</Link>
        </section>
    );
}
