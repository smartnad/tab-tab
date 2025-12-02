import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, CheckCircle, Gift, ArrowRight } from 'lucide-react';
import './Earn.css';

const Earn = () => {
    const { claimDailyReward, dailyStreak, lastDailyReward, completeTask, completedTasks } = useApp();
    const [claimStatus, setClaimStatus] = useState(null);

    const tasks = [
        { id: 'twitter', title: 'Follow us on Twitter', reward: 50, icon: '🐦' },
        { id: 'telegram', title: 'Join Telegram Channel', reward: 50, icon: '✈️' },
        { id: 'youtube', title: 'Subscribe to YouTube', reward: 100, icon: '📺' },
        { id: 'instagram', title: 'Follow on Instagram', reward: 50, icon: '📸' },
    ];

    const handleClaim = () => {
        const result = claimDailyReward();
        if (result.success) {
            setClaimStatus(`Claimed +${result.reward} TAB!`);
        } else {
            setClaimStatus(result.message);
        }
        setTimeout(() => setClaimStatus(null), 3000);
    };

    const handleTask = (task) => {
        if (completedTasks.includes(task.id)) return;

        // Simulate opening link
        // window.open('...', '_blank');

        // Auto complete for demo
        completeTask(task.id, task.reward);
        alert(`Task completed! +${task.reward} TAB`);
    };

    const isClaimedToday = () => {
        if (!lastDailyReward) return false;
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;
        return now - lastDailyReward < oneDay;
    };

    return (
        <div className="page-content">
            <h2 className="page-title">Earn More</h2>

            {/* Daily Reward Section */}
            <div className="daily-reward-card">
                <div className="reward-header">
                    <div className="reward-icon-bg">
                        <Calendar size={24} />
                    </div>
                    <div className="reward-info">
                        <h3>Daily Reward</h3>
                        <p>Streak: {dailyStreak} Days</p>
                    </div>
                </div>

                <div className="streak-visual">
                    {[...Array(7)].map((_, i) => (
                        <div key={i} className={`streak-day ${i < dailyStreak % 7 ? 'completed' : ''} ${i === dailyStreak % 7 ? 'current' : ''}`}>
                            <span>Day {i + 1}</span>
                            <Gift size={16} />
                        </div>
                    ))}
                </div>

                <button
                    className={`claim-btn ${isClaimedToday() ? 'disabled' : ''}`}
                    onClick={handleClaim}
                    disabled={isClaimedToday()}
                >
                    {isClaimedToday() ? 'Come Back Tomorrow' : 'Claim Reward'}
                </button>
                {claimStatus && <p className="claim-status">{claimStatus}</p>}
            </div>

            {/* Tasks Section */}
            <h3 className="section-title">Bonus Tasks</h3>
            <div className="tasks-list">
                {tasks.map(task => {
                    const isCompleted = completedTasks.includes(task.id);
                    return (
                        <div key={task.id} className={`task-card ${isCompleted ? 'completed' : ''}`} onClick={() => handleTask(task)}>
                            <div className="task-icon">{task.icon}</div>
                            <div className="task-info">
                                <h4>{task.title}</h4>
                                <span className="task-reward">+{task.reward} TAB</span>
                            </div>
                            <div className="task-action">
                                {isCompleted ? <CheckCircle size={20} className="text-success" /> : <ArrowRight size={20} />}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Earn;
