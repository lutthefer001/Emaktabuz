import React, { useState, useEffect } from 'react';
import { Layout } from '../layouts/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useData } from '../context/DataContext';
import { getQuestions } from '../data/trainerData';
import './Trainer.css';

export const Trainer = () => {
    const { subjects } = useData();
    const [selectedSub, setSelectedSub] = useState(null);
    const [selectedTrainerId, setSelectedTrainerId] = useState(null);

    // Timer state
    const [timeLeft, setTimeLeft] = useState(0);

    const [score, setScore] = useState({
        active: false,
        finished: false,
        correct: 0,
        wrong: 0,
        currentIndex: 0,
        questions: []
    });

    useEffect(() => {
        let timer;
        if (score.active && !score.finished && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && score.active && !score.finished) {
            // Auto finish when time is up
            setScore(prev => ({ ...prev, finished: true }));
        }
        return () => clearInterval(timer);
    }, [score.active, score.finished, timeLeft]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const handleSubjectClick = (sub) => {
        setSelectedSub(sub);
        setSelectedTrainerId(null);
        setScore({ active: false, finished: false, correct: 0, wrong: 0, currentIndex: 0, questions: [] });
    };

    const startQuiz = (trainerId) => {
        const generatedQs = getQuestions(selectedSub, trainerId);
        setSelectedTrainerId(trainerId);
        setTimeLeft(15 * 60); // 15 minutes limit
        setScore({
            active: true,
            finished: false,
            correct: 0,
            wrong: 0,
            currentIndex: 0,
            questions: generatedQs
        });
    };

    const handleRetry = () => {
        startQuiz(selectedTrainerId);
    };

    const handleBackToSubjects = () => {
        setSelectedSub(null);
        setSelectedTrainerId(null);
        setScore({ active: false, finished: false, correct: 0, wrong: 0, currentIndex: 0 });
    };

    const handleAnswer = (selectedIndex) => {
        const currentQ = score.questions[score.currentIndex];
        const isCorrect = selectedIndex === currentQ.answer;

        setScore(prev => {
            const nextIndex = prev.currentIndex + 1;
            const isFinished = nextIndex >= prev.questions.length;

            return {
                ...prev,
                correct: isCorrect ? prev.correct + 1 : prev.correct,
                wrong: !isCorrect ? prev.wrong + 1 : prev.wrong,
                currentIndex: nextIndex,
                finished: isFinished
            };
        });
    };

    return (
        <Layout>
            <div className="page-header animate-fade-in flex justify-between items-center">
                <div>
                    <h2>Trenajer</h2>
                    <p className="text-muted">Fanlar bo'yicha bilimlarni mustahkamlash</p>
                </div>
                {selectedSub && !score.active && (
                    <Button variant="outline" onClick={handleBackToSubjects}>Orqaga qaytish</Button>
                )}
            </div>

            {!selectedSub && !score.active && (
                <div className="subjects-grid animate-fade-in">
                    {subjects.map(sub => (
                        <Card key={sub} className="trainer-card text-center glass-panel" hoverable onClick={() => handleSubjectClick(sub)}>
                            <div className="trainer-icon">📚</div>
                            <h3>{sub}</h3>
                            <p className="text-muted mt-2 mb-4" style={{ fontSize: '0.875rem' }}>
                                2 ta 15-daqiqalik trenajer
                            </p>
                            <Button variant="primary">
                                Fan ichiga kirish
                            </Button>
                        </Card>
                    ))}
                </div>
            )}

            {selectedSub && !score.active && (
                <div className="trainers-selection animate-fade-in mt-6">
                    <h3 className="mb-6 text-center text-blue" style={{ fontSize: '1.5rem' }}>{selectedSub} fani</h3>
                    <div className="flex justify-center gap-6">
                        <Card className="trainer-level-card text-center glass-panel hoverable" onClick={() => startQuiz(1)}>
                            <h2>1-Trenajer</h2>
                            <p className="mt-2 text-muted">10 ta savol • 15 daqiqa • Min pass: 7 ta</p>
                            <Button className="mt-4" variant="primary">Boshlash</Button>
                        </Card>
                        <Card className="trainer-level-card text-center glass-panel hoverable" onClick={() => startQuiz(2)}>
                            <h2>2-Trenajer</h2>
                            <p className="mt-2 text-muted">10 ta savol • 15 daqiqa • Min pass: 7 ta</p>
                            <Button className="mt-4" variant="success">Boshlash</Button>
                        </Card>
                    </div>
                </div>
            )}

            {score.active && (
                <div className="quiz-container animate-fade-in">
                    <Card className="glass-panel" style={{ maxWidth: 800, margin: '0 auto' }}>
                        <div className="flex justify-between items-center mb-4 pb-4" style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <div>
                                <h3 className="text-blue">{selectedSub}</h3>
                                <p className="text-muted" style={{ fontSize: '0.85rem' }}>{selectedTrainerId}-trenajer</p>
                            </div>

                            {!score.finished && (
                                <div className={`timer-badge ${timeLeft < 180 ? 'timer-danger' : ''}`}>
                                    ⏳ Qolgan vaqt: {formatTime(timeLeft)}
                                </div>
                            )}

                            <div className="flex gap-4">
                                <span className="text-green font-medium">✅ {score.correct}</span>
                            </div>
                        </div>

                        {!score.finished && timeLeft > 0 ? (
                            <div className="quiz-body animate-fade-in" key={score.currentIndex}>
                                <div className="progress-bar-bg mb-4">
                                    <div className="progress-bar-fill" style={{ width: `${(score.currentIndex / score.questions.length) * 100}%` }}></div>
                                </div>
                                <p className="text-muted mb-2 font-medium">Savol {score.currentIndex + 1} / {score.questions.length}</p>
                                <h2 className="mb-6" style={{ fontSize: '1.4rem', lineHeight: '1.6' }}>
                                    {score.questions[score.currentIndex].q}
                                </h2>

                                <div className="options-grid">
                                    {score.questions[score.currentIndex].options.map((opt, i) => (
                                        <button
                                            key={i}
                                            className="option-btn"
                                            onClick={() => handleAnswer(i)}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="quiz-result text-center py-4 animate-fade-in">
                                {score.correct >= 7 ? (
                                    <>
                                        <div className="result-icon mb-4">🏆</div>
                                        <h2 className="mb-2 text-green">Ajoyib natija!</h2>
                                        <p className="mb-6">Siz jami {score.questions.length} ta savoldan <span className="text-blue font-medium">{score.correct} tasiga</span> to'g'ri javob berdingiz va 60% lik sinovdan muvaffaqiyatli o'tdingiz.</p>
                                        <Button variant="success" onClick={handleBackToSubjects}>
                                            Boshqa fanlarni tanlash
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <div className="result-icon mb-4" style={{ filter: 'drop-shadow(0 0 20px rgba(239, 68, 68, 0.4))' }}>❌</div>
                                        <h2 className="mb-2 text-red">Afsuski, o'ta olmadingiz!</h2>
                                        <p className="mb-6">Siz {score.questions.length} ta savoldan faqat <span className="text-red font-medium">{score.correct} tasiga</span> to'g'ri javob beribsiz. O'tish uchun 60% dan ko'p, ya'ni kamida 7 so'rovga to'g'ri javob berishingiz kerak (15 minut ichida).</p>
                                        <Button variant="outline" style={{ borderColor: 'var(--grade-red)', color: 'var(--grade-red)' }} onClick={handleRetry}>
                                            Boshidan urinib ko'rish
                                        </Button>
                                    </>
                                )}
                            </div>
                        )}
                    </Card>
                </div>
            )}
        </Layout>
    );
};
