import React from 'react';

export default function Footer({ name, linkedin }) {
    return (
        <footer className="site-footer">
            <div className="site-width footer-inner">
                <p>© {new Date().getFullYear()} {name}</p>
                <a href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
        </footer>
    );
}
