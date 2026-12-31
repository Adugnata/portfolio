import React from 'react';

export default function Experience({ experience }) {
    return (
        <section className="page">
            <h1>Recent Experience</h1>
            <div className="timeline">
                {experience.map(job => (
                    <article className="job" key={job.company}>
                        <div className="job-meta">
                            <p className="eyebrow">{job.date}</p>
                            {job.location && <p>{job.location}</p>}
                        </div>
                        <div>
                            <h2>{job.position}</h2>
                            <p className="company">{job.company}{job.Client && ` · Client — ${job.Client}`}</p>
                            <ul className="responsibilities">
                                {job.responsibilities.map(item => <li key={item}>{item}</li>)}
                            </ul>
                            <ul className="tags" aria-label="Technologies">
                                {job.technologies.map(technology => <li key={technology}>{technology}</li>)}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
