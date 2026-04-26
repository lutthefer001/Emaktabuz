import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';
import './Layout.css';

export const Layout = ({ children }) => {
    const { user, logout } = useAuth();

    return (
        <div className="layout">
            <Sidebar />
            <main className="main-content flex-col">
                <header className="top-header glass-panel">
                    <div className="header-info">
                        <h1>O'quv yili 2025-2026</h1>
                    </div>
                    <div className="user-profile">
                        <div className="avatar">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
                        <span>{user?.name || 'Foydalanuvchi'}</span>
                        <button onClick={logout} className="logout-btn" title="Tizimdan chiqish">
                            <LogOut size={18} />
                        </button>
                    </div>
                </header>
                <div className="page-content animate-fade-in">
                    {children}
                </div>
            </main>
        </div>
    );
};
