import React from 'react';
import { useApp } from '../context/AppContext';
import { Lock, ArrowUpRight, ArrowDownLeft, History } from 'lucide-react';
import './Wallet.css';

const Wallet = () => {
    const { balance } = useApp();

    return (
        <div className="page-content">
            <div className="wallet-card glass">
                <span className="wallet-label">Available Balance</span>
                <h1 className="wallet-amount">{balance.toFixed(4)} <span className="currency">TAB</span></h1>
                <div className="wallet-actions">
                    <button className="action-btn" disabled>
                        <div className="icon-box deposit">
                            <ArrowDownLeft size={24} />
                        </div>
                        <span>Deposit</span>
                    </button>
                    <button className="action-btn" disabled>
                        <div className="icon-box withdraw">
                            <ArrowUpRight size={24} />
                        </div>
                        <span>Withdraw</span>
                    </button>
                </div>
            </div>

            <div className="sell-section">
                <button className="sell-btn" disabled>
                    <Lock size={20} />
                    <span>Sell Coin</span>
                </button>
                <p className="lock-message">Selling starts in 2028</p>
            </div>

            <div className="transactions-section">
                <div className="section-header">
                    <h3>History</h3>
                    <button className="see-all">See All</button>
                </div>
                <div className="transactions-list">
                    {/* Mock Transactions */}
                    <div className="transaction-item">
                        <div className="tx-icon mining">
                            <History size={20} />
                        </div>
                        <div className="tx-details">
                            <span className="tx-title">Mining Reward</span>
                            <span className="tx-date">Today, 10:00 AM</span>
                        </div>
                        <span className="tx-amount positive">+12.00 TAB</span>
                    </div>
                    <div className="transaction-item">
                        <div className="tx-icon mining">
                            <History size={20} />
                        </div>
                        <div className="tx-details">
                            <span className="tx-title">Mining Reward</span>
                            <span className="tx-date">Yesterday, 09:30 AM</span>
                        </div>
                        <span className="tx-amount positive">+11.50 TAB</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;
