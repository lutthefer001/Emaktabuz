import React from 'react';
import { Card } from '../components/Card';
import { GradeBadge } from '../components/GradeBadge';
import { Layout } from '../layouts/Layout';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import './Dashboard.css';

export const Dashboard = () => {
    const { user } = useAuth();
    const { grades, subjects, getStudents } = useData();

    const isStudent = user?.role === 'student';

    // Calculate average for student
    let averageGrade = 0;
    let totalGrades = 0;
    let recentGradesList = [];

    if (isStudent && user) {
        let sum = 0;

        // We'll collect all grades under this student
        Object.keys(grades).forEach(key => {
            const [sId, sub, type] = key.split('_');
            if (parseInt(sId) === user.id) {
                sum += grades[key];
                totalGrades++;
                recentGradesList.push({ subject: sub, type, grade: grades[key] });
            }
        });

        if (totalGrades > 0) {
            averageGrade = (sum / totalGrades).toFixed(1);
        }
    }

    // Teacher/Admin perspective
    const totalStudents = getStudents().length;

    return (
        <Layout>
            <div className="dashboard-header animate-fade-in">
                <div className="flex-col gap-2">
                    <h2>Xush kelibsiz, <span style={{ color: 'var(--color-blue)' }}>{user?.name}</span></h2>
                    <p className="text-muted">
                        {isStudent ? "Bu yerdan kundalik va baholaringizni kuzatishingiz mumkin" : "O'qituvchi va tizimning umumiy xulosalari paneli"}
                    </p>
                </div>
            </div>

            <div className="dashboard-stats animate-fade-in" style={{ animationDelay: '0.1s' }}>
                {isStudent ? (
                    <>
                        <Card hoverable className="glass-panel">
                            <h3 className="card-title">O'rtacha ballingiz</h3>
                            <div className="stat-value">{averageGrade > 0 ? averageGrade : '-'}</div>
                            <div className="stat-change text-green">{averageGrade >= 40 ? "Ajoyib ko'rsatkich" : "O'rtacha holatda"}</div>
                        </Card>
                        <Card hoverable className="glass-panel">
                            <h3 className="card-title">Davomat</h3>
                            <div className="stat-value">98%</div>
                            <div className="stat-change text-green">A'lo darajada</div>
                        </Card>
                        <Card hoverable className="glass-panel">
                            <h3 className="card-title">Yakuniy baholashlar</h3>
                            <div className="stat-value">2</div>
                            <div className="stat-change text-yellow">Yaqin oralig'da (BSB / CHSB)</div>
                        </Card>
                    </>
                ) : (
                    <>
                        <Card hoverable className="glass-panel">
                            <h3 className="card-title">Umumiy O'quvchilar</h3>
                            <div className="stat-value">{totalStudents}</div>
                            <div className="stat-change text-blue">Sinfda biriktirilganlar</div>
                        </Card>
                        <Card hoverable className="glass-panel">
                            <h3 className="card-title">Topshirilgan BSB / CHSB</h3>
                            <div className="stat-value">2/5</div>
                            <div className="stat-change text-yellow">Qisman yakunlangan</div>
                        </Card>
                        <Card hoverable className="glass-panel">
                            <h3 className="card-title">Davomat darajasi</h3>
                            <div className="stat-value">94%</div>
                            <div className="stat-change text-green">Qoniqarli</div>
                        </Card>
                    </>
                )}
            </div>

            {isStudent && (
                <>
                    <h3 className="section-title animate-fade-in" style={{ animationDelay: '0.2s' }}>Sizning eng so'nggi baholaringiz</h3>
                    <div className="recent-grades-grid animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        {recentGradesList.map((item, idx) => {
                            // Map types
                            const typeNames = { daily: 'Kundalik (Max: 10)', bsb: 'BSB (Max: 50)', chsb: 'CHSB (Max: 40)' };
                            const maxScores = { daily: 10, bsb: 50, chsb: 40 };

                            return (
                                <Card key={idx} className="flex-row items-center justify-between glass-panel" hoverable>
                                    <div>
                                        <h4 className="subject-name">{item.subject}</h4>
                                        <span className="grade-date">{typeNames[item.type]}</span>
                                    </div>
                                    <GradeBadge grade={item.grade} max={maxScores[item.type]} />
                                </Card>
                            )
                        })}

                        {recentGradesList.length === 0 && (
                            <div className="text-muted p-4">Sizda hozircha hech qanday baho yo'q</div>
                        )}
                    </div>
                </>
            )}

            {!isStudent && (
                <Card className="glass-panel mt-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <h3>Eslatma</h3>
                    <p className="text-muted mt-2">O'quvchilarning baholarini "Baholash" qismidan to'liq kiritish va tahrirlash imkoniga egasiz. Tizimda 3 xil baho kiritilishi ko'zda tutilgan: Kundalik (Max 10), BSB (Max 50) va CHSB (Max 40).</p>
                </Card>
            )}
        </Layout>
    );
};
