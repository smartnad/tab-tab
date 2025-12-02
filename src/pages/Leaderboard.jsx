import React from 'react';
import { Trophy, Medal, User } from 'lucide-react';
import './Leaderboard.css';

const Leaderboard = () => {
    const topMiners = [
        { id: 1, name: 'CryptoKing', balance: 15420, avatar: '👑' },
        { id: 2, name: 'MinerPro', balance: 12350, avatar: '🚀' },
        { id: 3, name: 'TabMaster', balance: 10890, avatar: '💎' },
        { id: 4, name: 'Alice', balance: 9500, avatar: '👩' },
        { id: 5, name: 'Bob', balance: 8200, avatar: '👨' },
        { id: 6, name: 'Charlie', balance: 7600, avatar: '🧑' },
        { id: 7, name: 'David', balance: 6400, avatar: '👱' },
    ];

    return (
        <div className="page-content">
            <h2 className="page-title">Leaderboard</h2>

            <div className="top-three">
                <div className="podium second">
                    <div className="podium-avatar">{topMiners[1].avatar}</div>
                    <div className="podium-rank">2</div>
                    <p className="podium-name">{topMiners[1].name}</p>
                    <p className="podium-score">{topMiners[1].balance}</p>
                </div>
                <div className="podium first">
                    <div className="crown"><Trophy size={24} fill="#FFD700" color="#FFD700" /></div>
                    <div className="podium-avatar">{topMiners[0].avatar}</div>
                    <div className="podium-rank">1</div>
                    <p className="podium-name">{topMiners[0].name}</p>
                    <p className="podium-score">{topMiners[0].balance}</p>
                </div>
                <div className="podium third">
                    <div className="podium-avatar">{topMiners[2].avatar}</div>
                    <div className="podium-rank">3</div>
                    <p className="podium-name">{topMiners[2].name}</p>
                    <p className="podium-score">{topMiners[2].balance}</p>
                </div>
            </div>

            <div className="leaderboard-list">
                {topMiners.slice(3).map((miner, index) => (
                    <div key={miner.id} className="leaderboard-item">
                        <span className="rank">{index + 4}</span>
                        <div className="miner-avatar">{miner.avatar}</div>
                        <div className="miner-info">
                            <span className="miner-name">{miner.name}</span>
                        </div>
                        <span className="miner-score">{miner.balance} TAB</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Leaderboard;
