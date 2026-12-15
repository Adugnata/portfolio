import React from 'react';
import { Link } from 'react-router-dom';

export default function About({ data }) {
    const [currentRole] = data.experience;

    return (
        <>
            <section className="hero" aria-labelledby="hero-title">
                <div className="hero-copy">
                    <p className="eyebrow">{data.title}</p>
                    <h1 id="hero-title">Tesfamichael{' '}<br /><em>Adugna</em></h1>
                    <p className="hero-intro">{data.bio}</p>
                    <div className="hero-actions">
                        <Link to="/experience" className="button button-primary">View experience <span aria-hidden="true">↗</span></Link>
                        <a href={data.linkedin} className="button button-secondary">LinkedIn <span aria-hidden="true">↗</span></a>
                        <a href={data.github} className="button button-secondary">GitHub <span aria-hidden="true">↗</span></a>
                    </div>
                </div>
                <aside className="role-card" aria-labelledby="current-company">
                    <p className="eyebrow role-label"><span aria-hidden="true" /> Current role</p>
                    <div className="role-art" aria-hidden="true">
                        <span /><span /><span /><span /><span /><span />
                    </div>
                    <div className="role-details">
                        <h2 id="current-company">{currentRole.company}</h2>
                        <p>{currentRole.position}</p>
                        <p className="role-date">{currentRole.date}</p>
                    </div>
                </aside>
            </section>
            <section className="focus-grid" aria-label="Engineering focus">
                <div><h2>Backend engineering</h2><p>Java · Spring Boot · TypeScript</p></div>
                <div><h2>Distributed systems</h2><p>Microservices · Apache Kafka</p></div>
                <div><h2>Cloud infrastructure</h2><p>Kubernetes · Azure · AWS · GCP</p></div>
            </section>
        </>
    );
}
