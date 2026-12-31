import React from 'react';
import '../css/Skills.css';
import '../css/Education.css';

export default function Education({ education, research }) {
    return (
        <section className="page engineering-page" aria-labelledby="education-title">
            <h1 id="education-title">Education</h1>
            {education.map(({ school, website, partner, location, degrees }) => (
                <section className="engineering-row" key={school}>
                    <div>
                        <h2 className="school-name">
                            {website ? <a href={website}>{school}</a> : school}
                            {partner && (
                                <>
                                    <span> and </span>
                                    <a href={partner.website}>{partner.school}</a>
                                </>
                            )}
                        </h2>
                        <p className="school-location">{location}</p>
                    </div>
                    <div>
                        {degrees.map(({ title, courses, honor, hasThesis }) => (
                            <article key={title} className="degree">
                                <h3>{title}</h3>
                                {partner && <p className="joint-degree">Joint master’s degree</p>}
                                {honor && <p className="degree-honor">{honor}</p>}
                                {courses && (
                                    <div className="coursework">
                                        <h4>Selected coursework</h4>
                                        <ul>
                                            {courses.map(({ name, url }) => (
                                                <li key={name}>{url ? <a href={url}>{name}</a> : name}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {hasThesis && (
                                    <div className="thesis">
                                        <a href={research.url} className="work-link">
                                            {research.title} <span aria-hidden="true">↗</span>
                                        </a>
                                        <p>{research.summary}</p>
                                        <p className="thesis-advisors">Advised by {research.advisors}</p>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </section>
            ))}
        </section>
    );
}
