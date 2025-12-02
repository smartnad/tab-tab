import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Send, Users, Activity } from 'lucide-react';
import './Admin.css';

const Admin = () => {
    const [announcement, setAnnouncement] = useState('');
    const [password, setPassword] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const { addAnnouncement } = useApp();

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            setIsAuthenticated(true);
        } else {
            alert('Invalid password');
        }
    };

    const sendAnnouncement = () => {
        if (!announcement.trim()) return;
        addAnnouncement(announcement);
        alert(`Announcement sent: ${announcement}`);
        setAnnouncement('');
    };

    if (!isAuthenticated) {
        return (
            <div className="page-content flex-center" style={{ height: '80vh' }}>
                <form onSubmit={handleLogin} className="card glass" style={{ width: '100%' }}>
                    <h2 style={{ marginBottom: '1rem' }}>Admin Login</h2>
                    <input
                        type="password"
                        placeholder="Enter Admin Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--surface-light)',
                            background: 'var(--background)',
                            color: 'var(--text)',
                            marginBottom: '1rem'
                        }}
                    />
                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>Login</button>
                </form>
            </div>
        );
    }

    return (
        <div className="page-content">
            <h2 className="page-title">Admin Dashboard</h2>

            <div className="stats-grid">
                <div className="card glass">
                    <div className="stat-icon"><Users size={24} /></div>
                    <h3>1,234</h3>
                    <p>Total Users</p>
                </div>
                <div className="card glass">
                    <div className="stat-icon"><Activity size={24} /></div>
                    <h3>856</h3>
                    <p>Active Miners</p>
                </div>
            </div>

            <div className="card glass" style={{ marginTop: '2rem' }}>
                <h3>Send Announcement</h3>
                <textarea
                    placeholder="Type your message here..."
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    style={{
                        width: '100%',
                        height: '100px',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--surface-light)',
                        background: 'var(--background)',
                        color: 'var(--text)',
                        margin: '1rem 0',
                        resize: 'none'
                    }}
                />
                <button onClick={sendAnnouncement} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Send size={18} /> Send to All
                </button>
            </div>
        </div>
    );
};

export default Admin;
