import React from 'react';
import { Facebook, Instagram, Phone } from 'lucide-react';
import './FloatingSocials.css';

const FloatingSocials: React.FC = () => {
    return (
        <div className="floating-socials animate-fade-in delay-300">

            {/* WhatsApp Main Button */}
            <a
                href="https://wa.me/260964319530?text=Hello%20Easy%20Cash,%20I%20would%20like%20to%20apply%20for%20a%20loan."
                target="_blank"
                rel="noopener noreferrer"
                className="social-fab whatsapp-fab"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
            >
                <Phone size={28} /> {/* Using Phone as generic icon if Whatsapp isn't in lucide default, or ideally we'd use a specific whatsapp SVG */}
            </a>

            {/* Secondary Buttons */}
            <div className="secondary-fabs">
                <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-fab fb-fab"
                    aria-label="Visit Facebook Page"
                >
                    <Facebook size={20} />
                </a>
                <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-fab ig-fab"
                    aria-label="Visit Instagram Page"
                >
                    <Instagram size={20} />
                </a>
            </div>

        </div>
    );
};

export default FloatingSocials;
