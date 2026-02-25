import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import logoUrl from '../assets/logo.png';
import './Navbar.css';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
            <div className="container navbar-container">
                <a href="#" className="logo">
                    <img src={logoUrl} alt="Easy Cash" className="navbar-logo-img" />
                </a>

                <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                    <a href="#calculator" onClick={() => setIsMobileMenuOpen(false)}>Calculator</a>
                    <a href="#collateral" onClick={() => setIsMobileMenuOpen(false)}>Collateral</a>
                    <a href="#locations" onClick={() => setIsMobileMenuOpen(false)}>Locations</a>
                    <a href="tel:+260964319530" className="btn btn-primary d-mobile-only">
                        <PhoneCall size={18} />
                        Call Now
                    </a>
                </div>

                <a href="tel:+260964319530" className="btn btn-primary d-desktop-only nav-cta">
                    <PhoneCall size={18} />
                    Call Now
                </a>

                <button
                    className="mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
