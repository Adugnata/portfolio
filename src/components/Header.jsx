import summit from '../image/summit.svg';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navigation = [
    ['About', '/about'],
    ['Engineering', [
        ['Experience', '/experience'],
        ['Skills', '/skills'],
        ['Education', '/education'],
        ['Certifications', '/certifications']
    ]],
    ['Writing', '/blog'],
    ['Life', [
        ['Body', '/body'],
        ['Mind', '/mind'],
        ['Spirit', '/spirit']
    ]]
];

export default function Header({ night, onToggleSky }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openGroup, setOpenGroup] = useState(null);
    const header = useRef(null);
    const menuButton = useRef(null);
    const location = useLocation();
    const { pathname, hash } = location;
    const current = pathname === '/' ? '/about' : pathname;
    const isCurrent = to => current === to;

    function close() {
        setMenuOpen(false);
        setOpenGroup(null);
    }

    useEffect(() => {
        close();
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView?.();
    }, [location]);

    useEffect(() => {
        if (!menuOpen && !openGroup) return;
        function dismiss(event) {
            if (!header.current.contains(event.target)) close();
            else if (!event.target.closest('.nav-group')) setOpenGroup(null);
        }
        document.addEventListener('pointerdown', dismiss);
        document.addEventListener('focusin', dismiss);
        return () => {
            document.removeEventListener('pointerdown', dismiss);
            document.removeEventListener('focusin', dismiss);
        };
    }, [menuOpen, openGroup]);

    function escape(event) {
        if (event.key !== 'Escape') return;
        if (openGroup) {
            header.current.querySelector('.nav-group button[aria-expanded="true"]')?.focus();
            setOpenGroup(null);
        } else if (menuOpen) {
            close();
            menuButton.current.focus();
        }
    }

    function link([label, to]) {
        const active = isCurrent(to);
        return <Link key={label} to={to} aria-current={active ? 'page' : undefined} onClick={close}>{label}</Link>;
    }

    return (
        <header className="site-header" ref={header} onKeyDown={escape}>
            <div className="site-width header-inner">
                <a className="skip" href="#content">Skip to content</a>
                <Link to="/" className="brand" aria-label="Home" onClick={close}>
                    <img src={summit} width="46" height="36" alt="" aria-hidden="true" />
                </Link>
                <button ref={menuButton} type="button" className="menu-toggle"
                    aria-expanded={menuOpen} aria-controls="site-navigation"
                    onClick={() => menuOpen ? close() : setMenuOpen(true)}>
                    <span className="menu-icon" aria-hidden="true"><span /></span>
                    Menu
                </button>
                <nav id="site-navigation" aria-label="Main navigation" className={menuOpen ? 'is-open' : undefined}>
                    {navigation.map(([label, items]) => {
                        if (typeof items === 'string') return link([label, items]);
                        const expanded = openGroup === label;
                        const active = items.some(([, to]) => isCurrent(to));
                        return (
                            <div key={label} className="nav-group">
                                <button type="button" aria-expanded={expanded} aria-controls={'links-' + label}
                                    className={active ? 'active' : undefined}
                                    onClick={() => setOpenGroup(expanded ? null : label)}>
                                    {label}
                                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                                        <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" />
                                    </svg>
                                </button>
                                <div className="nav-links" id={'links-' + label} hidden={!expanded}>
                                    {items.map(link)}
                                </div>
                            </div>
                        );
                    })}
                </nav>
                {current === '/about' && (
                    <button type="button" className="sky-toggle" onClick={onToggleSky}
                        aria-label={night ? 'Switch to daylight' : 'Switch to night'}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                            {night ? <>
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>
                            </> : <path d="M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3ZM19 2v6m-3-3h6"/>}
                        </svg>
                        {night ? 'Day' : 'Night'}
                    </button>
                )}
            </div>
        </header>
    );
}
