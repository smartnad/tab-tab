import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Settings, Shield, HelpCircle, LogOut } from 'lucide-react';
import './Profile.css';

const Profile = () => {
    const { user } = useApp();

    return (
        <div className="page-content">
            <div className="profile-header">
                <div className="avatar-container">
                    {user?.photoURL ? (
                        <img src={user.photoURL} alt="Profile" className="avatar-img" />
                    ) : (
                        <div className="avatar-placeholder">
                            <User size={40} />
                        </div>
                    )}
                </div>
                <h2 className="profile-name">{user?.displayName || 'Guest User'}</h2>
                <p className="profile-email">{user?.email || 'guest@example.com'}</p>
            </div>

            <div className="menu-list">
                <button className="menu-item">
                    <div className="menu-icon">
                        <User size={20} />
                    </div>
                    <span className="menu-label">Account Information</span>
                </button>
                <button className="menu-item">
                    <div className="menu-icon">
                        <Shield size={20} />
                    </div>
                    <span className="menu-label">Security & Privacy</span>
                </button>
                <button className="menu-item">
                    <div className="menu-icon">
                        <Settings size={20} />
                    </div>
                    <span className="menu-label">App Settings</span>
                </button>
                <button className="menu-item">
                    <div className="menu-icon">
                        <HelpCircle size={20} />
                    </div>
                    <span className="menu-label">Help & Support</span>
                </button>
            </div>

            <button className="logout-btn">
                <LogOut size={20} />
                <span>Log Out</span>
            </button>

            <p className="app-version">Version 1.0.0 (Beta)</p>
        </div>
    );
};

export default Profile;
