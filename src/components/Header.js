import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header = ({ name }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const navItems = [
        { to: '/about', label: 'About' },
        { to: '/skills', label: 'Skills' },
        { to: '/experience', label: 'Experience' },
        { to: '/education', label: 'Education' },
        { to: '/blog', label: 'Blog' },
        { to: '/contactMe', label: 'Contact' }
    ];

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    return (
        <header className="site-header">
            <NavLink to="/about" className="brand" onClick={() => setIsDropdownOpen(false)}>
                <span className="brand-mark">TA</span>
                <span>{name}</span>
            </NavLink>
            <button
                type="button"
                onClick={toggleDropdown}
                className="nav-toggle"
                aria-label="Toggle navigation"
                aria-expanded={isDropdownOpen}
            >
                <span />
                <span />
                <span />
            </button>
            <nav className={`site-nav ${isDropdownOpen ? 'is-open' : ''}`}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setIsDropdownOpen(false)}
                        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </header>
    );
};

export default Header;
