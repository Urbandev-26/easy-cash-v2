import React from 'react';
import { ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section className="hero bg-light" id="hero">
            <div className="container hero-container">

                <div className="hero-content animate-fade-in">
                    <div className="badge">
                        <span className="star">★</span> AVAILABLE 24/7 IN LUSAKA
                    </div>

                    <h1 className="hero-title">
                        Instant Cash, <br />
                        <span className="text-red">Less Paperwork</span>
                    </h1>

                    <p className="hero-description">
                        Secure collateral-based loans from <strong className="text-navy">ZMW 2,000</strong> to <strong className="text-navy">ZMW 100,000</strong> within minutes.
                    </p>

                    <div className="hero-actions">
                        <a href="#calculator" className="btn btn-primary hero-btn">
                            Get Started Now
                        </a>
                    </div>

                    <div className="trust-indicators">
                        <div className="avatars">
                            <div className="avatar bg-1"></div>
                            <div className="avatar bg-2"></div>
                            <div className="avatar bg-3"></div>
                        </div>
                        <p className="trust-text">Trusted by 5,000+ Zambians</p>
                    </div>
                </div>

                <div className="hero-image-wrapper animate-fade-in delay-200">
                    <div className="hero-image-card glass-dark">
                        <div className="card-icon-wrapper">
                            <ShieldCheck size={48} color="var(--primary-gold)" />
                        </div>
                        <h3 className="card-quote">
                            "The fastest way to get liquidity for my business in Lusaka."
                        </h3>
                        <div className="card-features">
                            <div className="feature-item">
                                <Clock size={16} className="text-red" />
                                <span>20 Min Approval</span>
                            </div>
                            <div className="feature-item">
                                <CheckCircle2 size={16} className="text-red" />
                                <span>No Credit Check</span>
                            </div>
                        </div>
                    </div>
                    {/* Decorative Elements */}
                    <div className="blob blob-1"></div>
                    <div className="blob blob-2"></div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
