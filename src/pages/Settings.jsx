import React, { useState } from 'react';
import { Layout } from '../layouts/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import './Settings.css';

export const Settings = () => {
    const { user, updateProfile } = useAuth();
    const { theme, setTheme, lang, setLang } = useData();

    const [name, setName] = useState(user?.name || '');
    const [selectedTheme, setSelectedTheme] = useState(theme);
    const [selectedLang, setSelectedLang] = useState(lang);
    const [successMsg, setSuccessMsg] = useState('');

    const handleSave = () => {
        updateProfile(name);
        setTheme(selectedTheme);
        setLang(selectedLang);

        setSuccessMsg("O'zgarishlar muvaffaqiyatli saqlandi!");
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    return (
        <Layout>
            <div className="page-header">
                <h2>Sozlamalar</h2>
                <p className="text-muted">Profilingiz va tizim sozlamalarini boshqarish</p>
            </div>

            <div className="settings-grid">
                <Card className="settings-card">
                    <h3 className="section-title">Profil ma'lumotlari</h3>

                    {successMsg && <div className="success-msg">{successMsg}</div>}

                    <div className="settings-form">
                        <div className="input-group">
                            <label>Ism / F.I.Sh</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="settings-input"
                            />
                        </div>

                        <div className="input-group">
                            <label>Foydalanuvchi roli</label>
                            <input type="text" defaultValue={user?.role} disabled className="disabled-input settings-input" />
                        </div>

                        <div className="input-group">
                            <label>Tizim tili</label>
                            <select
                                className="settings-select"
                                value={selectedLang}
                                onChange={(e) => setSelectedLang(e.target.value)}
                            >
                                <option value="uz">O'zbekcha</option>
                                <option value="ru">Русский</option>
                                <option value="en">English</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label>Interfeys rejimi</label>
                            <select
                                className="settings-select"
                                value={selectedTheme}
                                onChange={(e) => setSelectedTheme(e.target.value)}
                            >
                                <option value="dark">Qora rejim (Dark)</option>
                                <option value="light">Oq rejim (Light)</option>
                            </select>
                        </div>

                        <Button variant="primary" className="mt-4 w-auto self-start" onClick={handleSave}>O'zgarishlarni saqlash</Button>
                    </div>
                </Card>
            </div>
        </Layout>
    );
};
