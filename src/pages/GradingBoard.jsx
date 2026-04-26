import React, { useState } from 'react';
import { Layout } from '../layouts/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { GradeBadge } from '../components/GradeBadge';
import './GradingBoard.css';

export const GradingBoard = () => {
    const { user } = useAuth();
    const { getStudents, subjects, grades, setGrade, addUser } = useData();

    const isTeacherOrAdmin = user?.role === 'admin' || user?.role === 'teacher';
    const studentsList = isTeacherOrAdmin ? getStudents() : getStudents().filter(s => s.id === user?.id);

    const [activeTab, setActiveTab] = useState(subjects[0]);

    // For adding grade dynamically inline
    const [editingGrade, setEditingGrade] = useState(null); // { studentId, type }
    const [tempGradeValue, setTempGradeValue] = useState('');

    // For adding NEW student from grading board (Teacher ability)
    const [showAddStudent, setShowAddStudent] = useState(false);
    const [newStudent, setNewStudent] = useState({ name: '', username: '', password: '123' });

    const handleGradeClick = (studentId, type, currentGrade) => {
        if (!isTeacherOrAdmin) return;
        setEditingGrade({ studentId, type });
        setTempGradeValue(currentGrade || '');
    };

    const handleSaveGrade = () => {
        if (!editingGrade) return;

        let newValue = parseInt(tempGradeValue);

        // Validate Max Score logic based on editingGrade.type
        let max = 10;
        if (editingGrade.type === 'bsb') max = 50;
        if (editingGrade.type === 'chsb') max = 40;

        if (tempGradeValue === '') {
            setGrade(editingGrade.studentId, activeTab, editingGrade.type, null);
        } else {
            if (isNaN(newValue) || newValue < 1 || newValue > max) {
                alert(`Baho noto'g'ri. (Max: ${max})`);
                return;
            }
            setGrade(editingGrade.studentId, activeTab, editingGrade.type, newValue);
        }
        setEditingGrade(null);
    };

    const handleCancelEdit = () => {
        setEditingGrade(null);
    };

    const handleAddStudent = (e) => {
        e.preventDefault();
        if (newStudent.name.trim() && newStudent.username.trim()) {
            addUser({
                name: newStudent.name,
                role: 'student',
                username: newStudent.username,
                password: newStudent.password
            });
            setShowAddStudent(false);
            setNewStudent({ name: '', username: '', password: '123' });
        }
    };

    const gradeTypes = [
        { key: 'daily', label: 'Kundalik (10)', max: 10 },
        { key: 'bsb', label: 'BSB (50)', max: 50 },
        { key: 'chsb', label: 'CHSB (40)', max: 40 }
    ];

    return (
        <Layout>
            <div className="page-header flex justify-between items-center">
                <div>
                    <h2>{isTeacherOrAdmin ? "Baholash tizimi" : "Olingan baholar"}</h2>
                    <p className="text-muted">{isTeacherOrAdmin ? "O'quvchilarni baholash va ro'yxatini ko'rish" : "O'zingizning baholaringizni kuzating"}</p>
                </div>
                {isTeacherOrAdmin && (
                    <Button variant="primary" onClick={() => setShowAddStudent(!showAddStudent)}>
                        {showAddStudent ? "- Yopish" : "+ O'quvchi qo'shish"}
                    </Button>
                )}
            </div>

            {showAddStudent && isTeacherOrAdmin && (
                <Card className="mb-4">
                    <form className="flex gap-4 items-end" onSubmit={handleAddStudent}>
                        <div className="flex-col gap-2">
                            <label className="text-sm font-medium">O'quvchi F.I.Sh</label>
                            <input required type="text" className="settings-input" value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Familiya Ism" />
                        </div>
                        <div className="flex-col gap-2">
                            <label className="text-sm font-medium">Login</label>
                            <input required type="text" className="settings-input" value={newStudent.username} onChange={e => setNewStudent({ ...newStudent, username: e.target.value })} placeholder="login" />
                        </div>
                        <Button type="submit" variant="success">Qo'shish</Button>
                    </form>
                </Card>
            )}

            {/* Subject Tabs */}
            <div className="subject-tabs flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
                {subjects.map(sub => (
                    <button
                        key={sub}
                        className={`tab-btn ${activeTab === sub ? 'active' : ''}`}
                        onClick={() => setActiveTab(sub)}
                    >
                        {sub}
                    </button>
                ))}
            </div>

            <Card className="grading-card">
                <div className="table-responsive">
                    <table className="grading-table">
                        <thead>
                            <tr>
                                <th width="50">No</th>
                                <th width="300">O'quvchi F.I.Sh</th>
                                {gradeTypes.map(t => (
                                    <th key={t.key} className="text-center">{t.label}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {studentsList.map((student, index) => (
                                <tr key={student.id}>
                                    <td>{index + 1}</td>
                                    <td className="font-medium">{student.name}</td>

                                    {gradeTypes.map(t => {
                                        const gradeVal = grades[`${student.id}_${activeTab}_${t.key}`];
                                        const isEditing = editingGrade?.studentId === student.id && editingGrade?.type === t.key;

                                        return (
                                            <td key={t.key} className="text-center">
                                                {isEditing ? (
                                                    <div className="grade-edit-mode">
                                                        <input
                                                            type="number"
                                                            min="1" max={t.max}
                                                            autoFocus
                                                            value={tempGradeValue}
                                                            onChange={(e) => setTempGradeValue(e.target.value)}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter') handleSaveGrade();
                                                                if (e.key === 'Escape') handleCancelEdit();
                                                            }}
                                                        />
                                                        <div className="grade-actions">
                                                            <button onClick={handleSaveGrade} className="text-green">✔</button>
                                                            <button onClick={handleCancelEdit} className="text-red">✖</button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div
                                                        className={`grade-cell ${isTeacherOrAdmin ? 'editable' : ''}`}
                                                        onClick={() => handleGradeClick(student.id, t.key, gradeVal)}
                                                        title={isTeacherOrAdmin ? "Bahoni o'zgartirish" : ""}
                                                    >
                                                        <GradeBadge grade={gradeVal} max={t.max} />
                                                    </div>
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}

                            {studentsList.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center text-muted py-4">O'quvchilar yo'q</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </Layout>
    );
};
