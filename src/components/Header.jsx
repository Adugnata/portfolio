import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
    ['/about', 'About'],
    ['/experience', 'Experience'],
    ['/skills', 'Skills'],
    ['/education', 'Education'],
    ['/blog', 'Blog'],
    ['/contactMe', 'Contact']
];

export default function Header({ name }) {
    return (
        <header className="site-header">
            <div className="site-width header-inner">
                <Link to="/" className="brand">
                    <span className="monogram" aria-hidden="true">TA</span>
                    <span>{name}</span>
                </Link>
                <nav aria-label="Main navigation">
                    {links.map(([path, label]) => (
                        <NavLink key={path} to={path}>{label}</NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
}
