import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Chapters } from './Life';
import Terrain from './Terrain';
import '../css/Home.css';

export default function About({ data, night }) {
    const { search, hash } = useLocation();
    const params = new URLSearchParams(search);
    const section = params.get('section');
    if (['body', 'mind', 'spirit'].includes(section)) {
        params.delete('section');
        return <Navigate replace to={{ pathname: '/' + section, search: params.toString(), hash }} />;
    }

    return (
        <>
            <section className="hero" data-sky={night ? 'night' : 'day'} aria-labelledby="hero-title">
                <div className="hero-copy">
                    <h1 id="hero-title">{data.title}</h1>
                    <p className="hero-intro">{data.bio}</p>
                    <p className="hero-intro">
                        I run distances from 5K to ultramarathons. I also enjoy swimming, cycling,
                        rock climbing, strength training, and tennis.
                    </p>
                    <p className="hero-intro">
                        I study Ethiopian Orthodox chant (Zema) as part of my spiritual life.
                    </p>
                    <div className="hero-actions">
                        <Link className="button button-primary" to="/experience">View experience <span aria-hidden="true">→</span></Link>
                        <a href={data.github}>GitHub <span aria-hidden="true">↗</span></a>
                        <a href={data.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
                    </div>
                </div>
                <Terrain night={night} />
            </section>
            <Chapters />
            <section className="home-focus" aria-labelledby="focus-title">
                <div className="section-heading">
                    <h2 id="focus-title" className="section-title">Engineering focus</h2>
                    <Link className="work-link" to="/skills">All skills <span aria-hidden="true">→</span></Link>
                </div>
                <div className="focus-grid">
                    {data.skills.filter(group => group.highlight).map(({ title, tools }) => (
                        <div key={title}>
                            <h3>{title}</h3>
                            <p>{tools.slice(0, 4).join(' · ')}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
