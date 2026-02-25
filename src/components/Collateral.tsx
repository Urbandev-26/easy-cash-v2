import React from 'react';
import { Diamond, Home, Laptop, Car, Layers } from 'lucide-react';
import './Collateral.css';

const collateralTypes = [
    { icon: <Layers size={28} />, name: 'Gold' },
    { icon: <Home size={28} />, name: 'Plots/Land' },
    { icon: <Diamond size={28} />, name: 'Property' },
    { icon: <Laptop size={28} />, name: 'Computers' },
    { icon: <Car size={28} />, name: 'Motor Vehicles' }
];

const Collateral: React.FC = () => {
    return (
        <section className="section bg-light" id="collateral">
            <div className="container">
                <div className="text-center mb-5">
                    <h2>Accepted Collateral</h2>
                    <p className="subtitle text-light mx-auto">We accept a wide range of assets for instant short-term loan approval.</p>
                </div>

                <div className="collateral-grid">
                    {collateralTypes.map((item, index) => (
                        <div
                            key={index}
                            className={`collateral-item bg-white shadow-sm animate-fade-in delay-${(index % 3 + 1) * 100}`}
                        >
                            <div className="collateral-icon">
                                {item.icon}
                            </div>
                            <h4 className="collateral-name">{item.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collateral;
