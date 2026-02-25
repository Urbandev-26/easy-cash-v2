import React from 'react';
import { EyeOff, Zap, Lock } from 'lucide-react';
import './Features.css';

const featuresList = [
    {
        icon: <EyeOff size={36} />,
        title: 'No Credit Checks',
        description: 'We believe in your collateral, not your past credit history. Everyone is welcome.'
    },
    {
        icon: <Zap size={36} />,
        title: 'Instant Approval',
        description: 'Walk in with collateral, walk out with cash in under 20 minutes.'
    },
    {
        icon: <Lock size={36} />,
        title: 'Secure Handling',
        description: 'Your assets are insured and stored in a high-security facility during the loan period.'
    }
];

const Features: React.FC = () => {
    return (
        <section className="section bg-dark text-white text-center" id="features">
            <div className="container">

                <h2 className="mb-5">
                    Why Choose <span className="text-red">Easy Cash?</span>
                </h2>

                <div className="features-grid">
                    {featuresList.map((feature, index) => (
                        <div
                            key={index}
                            className={`feature-card animate-fade-in delay-${(index + 1) * 100}`}
                        >
                            <div className="feature-icon text-red mb-3">
                                {feature.icon}
                            </div>
                            <h3 className="feature-title mb-3">{feature.title}</h3>
                            <p className="feature-desc text-light-gray">{feature.description}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Features;
