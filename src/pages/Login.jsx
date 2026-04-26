import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import './Login.css';

export const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const success = login(username, password);
        if (success) {
            navigate('/');
        } else {
            setError('Login yoki parol noto\'g\'ri! Kiritish: admin/admin, teacher/teacher, yoki student/student');
        }
    };

    return (
        <div className="login-container">
            <Card className="login-card glass-panel">
                <div className="login-header">
                    <div className="login-logo-icon"></div>
                    <h2>Kirish (eMaktab Clone)</h2>
                    <p className="text-muted">Tizimga kirish uchun login va parolni kiriting.</p>
                </div>

                {error && <div className="login-error">{error}</div>}

                <form onSubmit={handleLogin} className="login-form">
                    <div className="input-group">
                        <label>Login (Foydalanuvchi nomi)</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Masalan: admin"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Parol</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <Button type="submit" variant="primary" className="login-submit-btn">
                        Tizimga kirish
                    </Button>
                </form>
            </Card>
        </div>
    );
};
