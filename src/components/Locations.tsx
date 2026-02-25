import React from 'react';
import { MapPin, Building } from 'lucide-react';
import './Locations.css';

const Locations: React.FC = () => {
    return (
        <section className="section bg-light" id="locations">
            <div className="container">

                <div className="text-center mb-5">
                    <h2>Our Locations</h2>
                    <p className="subtitle text-light mx-auto">Visit any of our offices in Lusaka</p>
                </div>

                <div className="locations-wrapper">

                    <div className="location-card bg-white shadow-sm animate-fade-in delay-100">
                        <div className="loc-icon-wrapper">
                            <Building size={24} className="text-red" />
                        </div>
                        <div className="loc-details">
                            <h3>Corporate Office</h3>
                            <p className="text-light">
                                8TH Floor ZEP-Re Business Park,<br />
                                Alick Nkhata Road, Mass Media.<br />
                                Lusaka, Zambia.
                            </p>
                            <a
                                href="https://maps.google.com/?q=ZEP-Re+Business+Park+Lusaka"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="loc-link text-red"
                            >
                                View on Map &rarr;
                            </a>
                        </div>
                    </div>

                    <div className="location-card bg-white shadow-sm animate-fade-in delay-200">
                        <div className="loc-icon-wrapper">
                            <MapPin size={24} className="text-red" />
                        </div>
                        <div className="loc-details">
                            <h3>Site Address</h3>
                            <p className="text-light">
                                Number 13 Chindo Road,<br />
                                Woodlands.<br />
                                Lusaka, Zambia.
                            </p>
                            <a
                                href="https://maps.google.com/?q=13+Chindo+Road+Woodlands+Lusaka"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="loc-link text-red"
                            >
                                View on Map &rarr;
                            </a>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Locations;
