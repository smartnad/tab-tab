import React from 'react';
import { Bell } from 'lucide-react';
import './Header.css';

const Header = ({ title = "Tab-Tab" }) => {
    return (
        <header className="header">
            <div className="header-container">
                <h1 className="header-title">{title}</h1>
                <button className="header-icon-btn">
                    <Bell size={24} />
                    <span className="notification-dot"></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
