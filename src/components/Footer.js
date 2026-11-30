import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <p>&copy; {currentYear} Tesfamichael Adugna. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
