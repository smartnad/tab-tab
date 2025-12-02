import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Gem, Clock, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
    const { balance, miningActive, miningEndTime, miningRate, startMining, announcements } = useApp();
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        if (miningActive && miningEndTime) {
            const interval = setInterval(() => {
                const now = Date.now();
                const diff = miningEndTime - now;

                if (diff <= 0) {
                    setTimeLeft('00:00:00');
                } else {
                    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
                    const minutes = Math.floor((diff / (1000 * 60)) % 60);
                    const seconds = Math.floor((diff / 1000) % 60);
                    setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
                }
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setTimeLeft('');
        }
    }, [miningActive, miningEndTime]);

    return (
        <div className="page-content">
            <div className="balance-card">
                <span className="balance-label">Total Balance</span>
                <h1 className="balance-amount">{balance.toFixed(4)} <span className="currency">TAB</span></h1>
                <div className="mining-stats">
                    <div className="stat-item">
                        <TrendingUp size={16} />
                        <span>+{miningRate} / hr</span>
                    </div>
                    <div className="stat-item">
                        <Sparkles size={16} />
                        <span>Active</span>
                    </div>
                </div>
            </div>

            <div className="mining-container">
                <motion.button
                    className={`mining-btn ${miningActive ? 'active' : ''}`}
                    onClick={startMining}
                    whileTap={{ scale: 0.9 }}
                    disabled={miningActive}
                >
                    <div className="mining-btn-inner">
                        <Gem size={64} strokeWidth={1.5} />
                    </div>
                    {miningActive && <div className="ripple"></div>}
                </motion.button>

                <div className="mining-status">
                    {miningActive ? (
                        <>
                            <h3 className="status-title">Mining in Progress</h3>
                            <div className="timer">
                                <span>{timeLeft}</span>
                            </div>
                            <p className="status-desc">You are earning TAB coins! Come back tomorrow to restart.</p>
                        </>
                    ) : (
                        <>
                            <h3 className="status-title">Start Mining</h3>
                            <p className="status-desc">Tap the gem to start earning TAB coins for the next 24 hours.</p>
                        </>
                    )}
                </div>
            </div>

            {/* Announcements Section */}
            <div className="announcements-section">
                <h3 className="section-title">Latest News</h3>

                {/* Default Welcome Message */}
                <div className="news-card">
                    <div className="news-header">
                        <span className="news-tag">Launch</span>
                        <span className="news-date">Today</span>
                    </div>
                    <p className="news-title">Tab-Tab Mining is Live!</p>
                    <p className="news-desc">Start mining today. Withdrawals open in 2028. Build your balance now!</p>
                </div>

                {/* Dynamic Announcements from Admin */}
                {announcements && announcements.map((ann) => (
                    <div key={ann.id} className="news-card">
                        <div className="news-header">
                            <span className="news-tag">Update</span>
                            <span className="news-date">{ann.date}</span>
                        </div>
                        <p className="news-title">Admin Announcement</p>
                        <p className="news-desc">{ann.message}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
