import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, CheckSquare, Settings, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

export const Sidebar = () => {
    const { user } = useAuth();

    return (
        <aside className="sidebar glass-panel">
            <div className="sidebar-header">
                <div className="logo">
                    <span className="logo-icon"></span>
                    <h2>eMaktab Clone</h2>
                </div>
            </div>

            <nav className="sidebar-nav">
                <ul>
                    <li>
                        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                            <Home size={20} />
                            <span>Asosiy panel</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/grading" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                            <CheckSquare size={20} />
                            <span>Baholash</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/trainer" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                            <Trophy size={20} />
                            <span>Trenajer</span>
                        </NavLink>
                    </li>
                    {user?.role === 'admin' && (
                        <li>
                            <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                <Users size={20} />
                                <span>Admin Panel</span>
                            </NavLink>
                        </li>
                    )}
                </ul>
            </nav>

            <div className="sidebar-footer">
                <NavLink to="/settings" className="nav-link">
                    <Settings size={20} />
                    <span>Sozlamalar ({user?.role})</span>
                </NavLink>
            </div>
        </aside>
    );
};
