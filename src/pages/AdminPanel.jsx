import React, { useState } from 'react';
import { Layout } from '../layouts/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useData } from '../context/DataContext';
import './AdminPanel.css';

export const AdminPanel = () => {
    const { users, deleteUser, addUser, subjects, addSubject } = useData();

    const [showAddForm, setShowAddForm] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', role: 'student', username: '', password: '123' });

    const [showAddSubForm, setShowAddSubForm] = useState(false);
    const [newSubject, setNewSubject] = useState('');

    const handleAddSubmit = (e) => {
        e.preventDefault();
        if (newUser.name && newUser.username) {
            addUser(newUser);
            setShowAddForm(false);
            setNewUser({ name: '', role: 'student', username: '', password: '123' });
        }
    };

    const handleDelete = (id) => {
        if (window.confirm("Haqiqatdan ham bu foydalanuvchini o'chirmoqchimisiz?")) {
            deleteUser(id);
        }
    };

    const handleSubSubmit = (e) => {
        e.preventDefault();
        if (newSubject.trim()) {
            addSubject(newSubject.trim());
            setShowAddSubForm(false);
            setNewSubject('');
        }
    };

    return (
        <Layout>
            <div className="page-header">
                <h2>Admin Panel</h2>
                <p className="text-muted">Foydalanuvchilar, sinflar, fanlar va tizim sozlamalarini boshqarish</p>
            </div>

            <div className="admin-grid">
                {/* Users Card */}
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="section-title" style={{ marginBottom: 0 }}>Foydalanuvchilar ro'yxati</h3>
                        <Button variant="primary" onClick={() => setShowAddForm(!showAddForm)}>
                            {showAddForm ? 'Yopish' : '+ Yangi foydalanuvchi'}
                        </Button>
                    </div>

                    {showAddForm && (
                        <div className="add-user-form mb-4 p-4 border rounded glass-panel animate-fade-in">
                            <form onSubmit={handleAddSubmit} className="flex gap-4 items-end">
                                <div className="flex-col gap-2">
                                    <label className="text-sm">Ism familiya</label>
                                    <input type="text" className="settings-input" required value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} placeholder="F.I.Sh" />
                                </div>
                                <div className="flex-col gap-2">
                                    <label className="text-sm">Login</label>
                                    <input type="text" className="settings-input" required value={newUser.username} onChange={e => setNewUser({ ...newUser, username: e.target.value })} placeholder="username" />
                                </div>
                                <div className="flex-col gap-2">
                                    <label className="text-sm">Rol</label>
                                    <select className="settings-select" value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
                                        <option value="student">O'quvchi</option>
                                        <option value="teacher">O'qituvchi</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                                <Button type="submit" variant="success">Qo'shish</Button>
                            </form>
                        </div>
                    )}

                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>F.I.Sh</th>
                                    <th>Login</th>
                                    <th>Rol</th>
                                    <th>Harakatlar</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.name}</td>
                                        <td><span className="badge-gray">{u.username}</span></td>
                                        <td>
                                            <span className={`role-badge role-${u.role}`}>
                                                {u.role === 'admin' ? 'Admin' : u.role === 'teacher' ? 'O\'qituvchi' : 'O\'quvchi'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex gap-2">
                                                <button className="action-btn text-red" onClick={() => handleDelete(u.id)}>O'chirish</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Subjects Card */}
                <Card className="mt-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="section-title" style={{ marginBottom: 0 }}>Maktab fanlari</h3>
                        <Button variant="primary" onClick={() => setShowAddSubForm(!showAddSubForm)}>
                            {showAddSubForm ? 'Yopish' : '+ Yangi fan'}
                        </Button>
                    </div>

                    {showAddSubForm && (
                        <div className="add-user-form mb-4 p-4 border rounded glass-panel animate-fade-in">
                            <form onSubmit={handleSubSubmit} className="flex gap-4 items-end">
                                <div className="flex-col gap-2">
                                    <label className="text-sm">Fan nomi</label>
                                    <input type="text" className="settings-input" required value={newSubject} onChange={e => setNewSubject(e.target.value)} placeholder="Masalan: Biologiya" />
                                </div>
                                <Button type="submit" variant="success">Fanni qo'shish</Button>
                            </form>
                        </div>
                    )}

                    <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                        {subjects.map(s => (
                            <span key={s} className="badge-gray px-3 py-1" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                                {s}
                            </span>
                        ))}
                    </div>
                </Card>
            </div>
        </Layout>
    );
};
