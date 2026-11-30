import React from 'react';
import { Link } from 'react-router-dom';
import '../css/About.css';

const About = ({ data }) => {
    return (
        <section className="hero-section">
            <div className="hero-copy">
                <p className="eyebrow">{data.location} based {data.title}</p>
                <h1>Building reliable cloud-native systems with clean product thinking.</h1>
                <p className="hero-summary">{data.bio}</p>
                <div className="hero-actions">
                    <Link className="primary-action" to="/contactMe">Start a conversation</Link>
                    <a className="secondary-action" href={data.linkedin} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                </div>
            </div>
            <aside className="hero-panel" aria-label="Professional highlights">
                <div>
                    <span className="metric">10+</span>
                    <span className="metric-label">Years engineering experience</span>
                </div>
                <div>
                    <span className="metric">3</span>
                    <span className="metric-label">Cloud platforms delivered on</span>
                </div>
                <div>
                    <span className="metric">2</span>
                    <span className="metric-label">Computer Science master's degrees</span>
                </div>
            </aside>
        </section>
    );
};

export default About;
