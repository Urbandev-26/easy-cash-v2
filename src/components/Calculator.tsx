import React, { useState, useEffect } from 'react';
import './Calculator.css';

const Calculator: React.FC = () => {
    const [amount, setAmount] = useState<number>(15000);
    const [period, setPeriod] = useState<2 | 4>(2);
    const [total, setTotal] = useState<number>(18000);

    // Interest Rates: 2 Weeks @ 20%, 4 Weeks @ 35%
    const calculateTotal = (amt: number, per: number) => {
        const interestRate = per === 2 ? 0.20 : 0.35;
        return amt + (amt * interestRate);
    };

    useEffect(() => {
        setTotal(calculateTotal(amount, period));
    }, [amount, period]);

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAmount(Number(e.target.value));
    };

    const formatCurrency = (num: number) => {
        return new Intl.NumberFormat('en-ZM', {
            style: 'currency',
            currency: 'ZMW',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(num).replace('ZMW', 'ZMW ');
    };

    return (
        <section className="section bg-white" id="calculator">
            <div className="container calc-container">

                <div className="calc-header text-center">
                    <h2>Loan Calculator</h2>
                    <p className="text-light">Know your repayment before you apply.</p>
                </div>

                <div className="calc-card shadow-lg animate-fade-in delay-100">

                    {/* Amount Slider Area */}
                    <div className="calc-section">
                        <div className="calc-flex-between">
                            <label className="calc-label">LOAN AMOUNT</label>
                            <h3 className="calc-value text-red">{formatCurrency(amount)}</h3>
                        </div>

                        <div className="slider-wrapper">
                            <input
                                type="range"
                                min="2000"
                                max="100000"
                                step="1000"
                                value={amount}
                                onChange={handleAmountChange}
                                className="calc-slider"
                                style={{
                                    background: `linear-gradient(to right, var(--primary-red) ${((amount - 2000) / 98000) * 100}%, var(--border-color) ${((amount - 2000) / 98000) * 100}%)`
                                }}
                            />
                        </div>

                        <div className="calc-flex-between calc-limits text-light">
                            <span>ZMW 2,000</span>
                            <span>ZMW 50,000</span>
                            <span>ZMW 100,000</span>
                        </div>
                    </div>

                    {/* Period Selection Area */}
                    <div className="calc-section">
                        <label className="calc-label display-block mb-3">REPAYMENT PERIOD</label>
                        <div className="period-options">
                            <button
                                className={`period-btn ${period === 2 ? 'active' : ''}`}
                                onClick={() => setPeriod(2)}
                            >
                                <h4>2 Weeks</h4>
                                <p>@ 20% Interest</p>
                            </button>

                            <button
                                className={`period-btn ${period === 4 ? 'active' : ''}`}
                                onClick={() => setPeriod(4)}
                            >
                                <h4>4 Weeks</h4>
                                <p>@ 35% Interest</p>
                            </button>
                        </div>
                    </div>

                    {/* Result Area */}
                    <div className="calc-result bg-dark text-white">
                        <div className="result-label">TOTAL REPAYMENT</div>
                        <div className="result-flex">
                            <div className="result-value">{formatCurrency(total)}</div>
                            <div className="result-note">Including<br />fees</div>
                        </div>
                    </div>

                    <a href="https://wa.me/260964319530?text=I%20want%20to%20apply%20for%20a%20loan%20of%20ZMW%2015,000" target="_blank" rel="noopener noreferrer" className="btn btn-primary calc-cta">
                        Apply for this Loan
                    </a>

                </div>

            </div>
        </section>
    );
};

export default Calculator;
