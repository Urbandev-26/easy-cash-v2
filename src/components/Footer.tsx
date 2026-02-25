import React from 'react';
import logoUrl from '../assets/logo.png';
import './Footer.css';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer bg-dark">
            <div className="container">

                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="logo mb-3">
                            <img src={logoUrl} alt="Easy Cash" className="navbar-logo-img" />
                        </div>
                        <p className="footer-desc">
                            Your trusted partner for instant, collateral-based short-term loans in Zambia.
                        </p>
                    </div>

                    <div className="footer-links-group">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#calculator">Loan Calculator</a></li>
                            <li><a href="#collateral">Accepted Collateral</a></li>
                            <li><a href="#features">Why Choose Us</a></li>
                            <li><a href="#locations">Locations</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h4>Legal</h4>
                        <ul className="footer-links">
                            <li><a href="#terms">Terms of Service</a></li>
                            <li><a href="#privacy">Privacy Policy</a></li>
                            <li><a href="#disclosures">Financial Disclosures</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom text-center">
                    <p className="disclaimer">
                        All loans subject to collateral assessment. Licensed and Registered in Zambia.
                        <br />
                        Representative APR: 20% interest for 14 days, 35% interest for 28 days. Terms and conditions apply.
                    </p>
                    <p className="copyright">
                        &copy; {currentYear} Easy Cash Zambia. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
