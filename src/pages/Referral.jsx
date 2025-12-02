import React from 'react';
import { useApp } from '../context/AppContext';
import { Copy, Share2, Users } from 'lucide-react';
import './Referral.css';

const Referral = () => {
    const { user } = useApp();
    const referralCode = user?.uid ? user.uid.substring(0, 8).toUpperCase() : 'LOADING';

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralCode);
        alert('Referral code copied!');
    };

    return (
        <div className="page-content">
            <div className="referral-card glass">
                <h2>Invite Friends</h2>
                <p>Earn 10% bonus for each friend you invite!</p>

                <div className="code-box">
                    <span className="code-label">Your Code</span>
                    <div className="code-display">
                        <span className="code">{referralCode}</span>
                        <button onClick={copyToClipboard} className="copy-btn">
                            <Copy size={20} />
                        </button>
                    </div>
                </div>

                <button className="btn-primary share-btn">
                    <Share2 size={20} />
                    <span>Share Link</span>
                </button>
            </div>

            <div className="referrals-list-section">
                <h3>Your Team</h3>
                <div className="empty-state">
                    <Users size={48} className="text-secondary" />
                    <p>You haven't invited anyone yet.</p>
                    <p className="sub-text">Share your code to start building your team!</p>
                </div>
            </div>
        </div>
    );
};

export default Referral;
