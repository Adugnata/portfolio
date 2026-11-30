import React from 'react';
import '../css/Experience.css';

const Experience = ({ experience }) => (
    <section className="page-section">
        <div className="section-heading">
            <p className="eyebrow">Delivery record</p>
            <h1>Recent Experience</h1>
            <p>Engineering roles focused on enterprise services, cloud platforms, and dependable delivery.</p>
        </div>
        <div className="experience-list">
            {experience.map((job) => (
                <article key={`${job.company}-${job.date}`} className="experience-card">
                    <div className="job-header">
                        <div>
                            <h2>{job.position}</h2>
                            <p>{job.company}{job.Client ? ` / ${job.Client}` : ''}</p>
                        </div>
                        <span>{job.date}</span>
                    </div>
                    <p className="job-location">{job.location}</p>
                    <ul>
                        {job.responsibilities.map((responsibility) => (
                            <li key={responsibility}>{responsibility}</li>
                        ))}
                    </ul>
                    <div className="tech-list">
                        {job.technologies.slice(0, 12).map((technology) => (
                            <span key={technology}>{technology}</span>
                        ))}
                    </div>
                </article>
            ))}
        </div>
    </section>
);

export default Experience;
