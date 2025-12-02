import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, onSnapshot } from 'firebase/firestore';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [miningActive, setMiningActive] = useState(false);
    const [balance, setBalance] = useState(0.00);
    const [miningRate, setMiningRate] = useState(0.5); // Coins per hour
    const [miningEndTime, setMiningEndTime] = useState(null);
    const [announcements, setAnnouncements] = useState([]);
    const [lastDailyReward, setLastDailyReward] = useState(null);
    const [dailyStreak, setDailyStreak] = useState(0);
    const [completedTasks, setCompletedTasks] = useState([]);

    // Mock data for demo
    useEffect(() => {
        const savedBalance = localStorage.getItem('tabtab_balance');
        const savedMiningEnd = localStorage.getItem('tabtab_mining_end');
        const savedUser = localStorage.getItem('tabtab_user');
        const savedDaily = localStorage.getItem('tabtab_daily_reward');
        const savedStreak = localStorage.getItem('tabtab_streak');
        const savedTasks = localStorage.getItem('tabtab_tasks');

        if (savedBalance) setBalance(parseFloat(savedBalance));
        if (savedDaily) setLastDailyReward(parseInt(savedDaily));
        if (savedStreak) setDailyStreak(parseInt(savedStreak));
        if (savedTasks) setCompletedTasks(JSON.parse(savedTasks));

        if (savedMiningEnd) {
            const endTime = parseInt(savedMiningEnd);
            if (Date.now() < endTime) {
                setMiningActive(true);
                setMiningEndTime(endTime);
            } else {
                setMiningActive(false);
                setMiningEndTime(null);
            }
        }

        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }

        setLoading(false);
    }, []);

    const login = (email, password) => {
        const newUser = {
            uid: 'user-' + Date.now(),
            displayName: email.split('@')[0],
            email: email,
            photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
        };
        setUser(newUser);
        localStorage.setItem('tabtab_user', JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('tabtab_user');
    };

    const addAnnouncement = (message) => {
        const newAnnouncement = {
            id: Date.now(),
            message,
            date: new Date().toLocaleDateString()
        };
        setAnnouncements(prev => [newAnnouncement, ...prev]);
    };

    const claimDailyReward = () => {
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;

        if (lastDailyReward && now - lastDailyReward < oneDay) {
            return { success: false, message: 'Already claimed today!' };
        }

        const reward = 10 + (dailyStreak * 5); // Base 10 + 5 per streak day
        setBalance(prev => {
            const newBal = prev + reward;
            localStorage.setItem('tabtab_balance', newBal);
            return newBal;
        });

        setLastDailyReward(now);
        localStorage.setItem('tabtab_daily_reward', now);

        setDailyStreak(prev => {
            const newStreak = prev + 1;
            localStorage.setItem('tabtab_streak', newStreak);
            return newStreak;
        });

        return { success: true, reward };
    };

    const completeTask = (taskId, reward) => {
        if (completedTasks.includes(taskId)) return;

        setBalance(prev => {
            const newBal = prev + reward;
            localStorage.setItem('tabtab_balance', newBal);
            return newBal;
        });

        setCompletedTasks(prev => {
            const newTasks = [...prev, taskId];
            localStorage.setItem('tabtab_tasks', JSON.stringify(newTasks));
            return newTasks;
        });
    };

    // Mining Loop
    useEffect(() => {
        let interval;
        if (miningActive && miningEndTime) {
            interval = setInterval(() => {
                const now = Date.now();
                if (now >= miningEndTime) {
                    setMiningActive(false);
                    setMiningEndTime(null);
                    localStorage.removeItem('tabtab_mining_end');
                    clearInterval(interval);
                } else {
                    const increment = (miningRate / 3600);
                    setBalance(prev => {
                        const newBal = prev + increment;
                        localStorage.setItem('tabtab_balance', newBal);
                        return newBal;
                    });
                }
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [miningActive, miningEndTime, miningRate]);

    const startMining = () => {
        if (miningActive) return;
        const duration = 24 * 60 * 60 * 1000;
        const endTime = Date.now() + duration;
        setMiningActive(true);
        setMiningEndTime(endTime);
        localStorage.setItem('tabtab_mining_end', endTime);
    };

    const value = {
        user,
        loading,
        balance,
        miningActive,
        miningEndTime,
        miningRate,
        startMining,
        login,
        logout,
        announcements,
        addAnnouncement,
        claimDailyReward,
        dailyStreak,
        lastDailyReward,
        completeTask,
        completedTasks
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
