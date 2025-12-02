import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Wallet, Users, User, Trophy, Gift } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
    const navItems = [
        { icon: Home, label: 'Mine', path: '/' },
        { icon: Gift, label: 'Earn', path: '/earn' },
        { icon: Trophy, label: 'Rank', path: '/leaderboard' },
        { icon: Wallet, label: 'Wallet', path: '/wallet' },
        { icon: User, label: 'Profile', path: '/profile' },
    ];

    return (
        <nav className="bottom-nav">
            <div className="bottom-nav-container">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon
                                    size={24}
                                    strokeWidth={isActive ? 2.5 : 2}
                                    fill={isActive ? "currentColor" : "none"}
                                    className="nav-icon"
                                />
                                <span className="nav-label">{item.label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;
