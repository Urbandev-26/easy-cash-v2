import React from 'react';
import { PhoneCall, Mail } from 'lucide-react';
import './Contact.css';

const Contact: React.FC = () => {
    return (
        <section className="section bg-white" id="contact">
            <div className="container">

                <div className="contact-banner bg-light border-radius-lg text-center animate-fade-in">
                    <h2>Have a Question?</h2>
                    <p className="subtitle mx-auto text-light mb-4">
                        Our agents are ready to help you get the cash you need today. Available 24/7.
                    </p>

                    <div className="contact-methods">
                        <a href="tel:+260964319530" className="contact-btn btn-dark">
                            <PhoneCall size={20} className="text-red" />
                            <span>+260 964 319 530</span>
                        </a>
                        <a href="tel:+260977138899" className="contact-btn btn-dark">
                            <PhoneCall size={20} className="text-red" />
                            <span>+260 977 138 899</span>
                        </a>
                        <a href="mailto:info@easycash.zm" className="contact-btn btn-outline">
                            <Mail size={20} className="text-dark-navy" />
                            <span>info@easycash.zm</span>
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Contact;
