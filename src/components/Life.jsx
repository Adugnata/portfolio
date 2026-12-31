import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const chapters = [
    ['body', 'Body', 'Running, training & sports', 'M2 13h5l3-9 4 16 3-9 1 2h4'],
    ['mind', 'Mind', 'Research & publications', 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
    ['spirit', 'Spirit', 'Ethiopian Orthodox Zema', 'M12 2v20M2 12h20M9 4h6M9 20h6M4 9v6M20 9v6M8 8l8 8M8 16l8-8']
];

export function Chapters() {
    const { pathname } = useLocation();
    return (
        <nav className="chapters" aria-label="Explore my portfolio">
            {chapters.map(([id, title, description, path]) => (
                <Link key={id} to={'/' + id}
                    aria-current={pathname === '/' + id ? 'page' : undefined}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
                    <span>{title}<small>{description}</small></span>
                </Link>
            ))}
        </nav>
    );
}

export function Life() {
    return (
        <>
            <Chapters />
            <Outlet />
        </>
    );
}

const distances = ['5K', '10K', 'Half marathon', 'Marathon', 'Ultramarathon'];
const activities = [
    ['Swimming & cycling', 'Between runs, I swim laps and ride my bike.'],
    ['Strength & outdoors', 'I combine calisthenics and gym workouts with rock climbing and hiking.'],
    ['Sports & games', 'I play tennis, table tennis, foosball and pool. I also enjoy bowling.']
];

export function Body() {
    return (
        <section className="selected-work life-body">
            <div className="running">
                <div>
                    <h1 className="section-title">Running &amp; training</h1>
                    <p className="work-summary">I run distances from 5K to ultramarathons and share my training on Strava.</p>
                    <a className="button button-primary" href="https://www.strava.com/athletes/36017722">
                        View my Strava profile <span aria-hidden="true">↗</span>
                    </a>
                </div>
                <svg viewBox="0 0 360 180" className="track" aria-hidden="true">
                    <g transform="rotate(-12 180 90)" stroke="currentColor" strokeWidth="1.5" fill="none">
                        {Array.from({ length: 8 }, (_, lane) => (
                            <rect key={lane} x={32 + lane * 6} y={25 + lane * 6}
                                width={296 - lane * 12} height={130 - lane * 12} rx={65 - lane * 6}/>
                        ))}
                        <path d="M202 25v42m7-42v42m-66 46v42m-8-42v42"/>
                        <circle cx="242" cy="43" r="7" fill="#c46338" stroke="var(--background)" strokeWidth="2"/>
                    </g>
                </svg>
            </div>
            <ul className="distances" aria-label="Distances I run">
                {distances.map(distance => <li key={distance}>{distance}</li>)}
            </ul>
            <div className="activities">
                {activities.map(([title, description]) => (
                    <section key={title}>
                        <h2>{title}</h2>
                        <p>{description}</p>
                    </section>
                ))}
            </div>
        </section>
    );
}

export function Mind({ data }) {
    return (
        <section className="selected-work" aria-labelledby="selected-work-title">
            <h1 id="selected-work-title" className="section-title">Research &amp; Publications</h1>
            <div className="work-grid">
                <article className="work-entry">
                    <p className="eyebrow">ISSA Journal · Manuscript submitted</p>
                    <h2>Deterministic Guardrails for Probabilistic Orchestrators: Enterprise Security Architecture for Tool-Enabled Large Language Models</h2>
                    <p className="work-summary">
                        I explore how enterprises can set enforceable limits on the actions a language model can take through connected tools.
                    </p>
                </article>
                <article className="work-entry">
                    <p className="eyebrow">{data.research.institution} · Master’s thesis</p>
                    <h2>Machine learning for epidemic modeling</h2>
                    <p className="work-summary">
                        Used supervised learning to compare simulated epidemic behavior
                        across stochastic network configurations.
                    </p>
                    <a href={data.research.url} className="work-link">View thesis <span aria-hidden="true">↗</span></a>
                </article>
            </div>
        </section>
    );
}
