import React from 'react';
import '../css/Skills.css';

export default function Certifications({ issuers }) {
    return (
        <section className="page engineering-page" aria-labelledby="certifications-title">
            <h1 id="certifications-title">Certifications</h1>
            {issuers.map(({ issuer, credentials }) => (
                <section className="engineering-row" key={issuer}>
                    <h2>{issuer}</h2>
                    <ul className="credential-list">
                        {credentials.map(({ title, dates }) => (
                            <li key={title}>
                                {title}
                                {dates && <small>{dates}</small>}
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </section>
    );
}
