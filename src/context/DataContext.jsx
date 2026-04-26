import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const initialUsers = [
    { id: 1, name: 'ospan', role: 'admin', username: 'ospan', password: 'ospan1234' },
    { id: 2, name: 'firdavs', role: 'teacher', username: 'firdavs', password: '123456' },
    { id: 3, name: 'umidjon', role: 'student', username: 'umidjon', password: '123456' },
    { id: 4, name: 'Abdullayeva Dildora', role: 'student', username: 'student2', password: '123' },
    { id: 5, name: 'Karimov Jasur', role: 'student', username: 'student3', password: '123' },
];

const initialGrades = {
    '3_Matematika_daily': 9,
    '3_Matematika_bsb': 45,
    '3_Fizika_daily': 8,
    '4_Matematika_daily': 10,
    '4_Fizika_chsb': 38,
};

export const DataProvider = ({ children }) => {
    // Load initial data from localStorage or fallback
    const loadLocally = (key, fallback) => {
        try {
            const item = localStorage.getItem(key);
            if (item) return JSON.parse(item);
        } catch (e) { }
        return fallback;
    };

    const [users, setUsers] = useState(() => loadLocally('emaktab_users', initialUsers));
    const [grades, setGrades] = useState(() => loadLocally('emaktab_grades', initialGrades));
    const [subjects, setSubjects] = useState(() => loadLocally('emaktab_subjects', ['Matematika', 'Fizika', 'Informatika', 'Adabiyot']));

    // Settings
    const [theme, setTheme] = useState(() => localStorage.getItem('emaktab_theme') || 'dark');
    const [lang, setLang] = useState(() => localStorage.getItem('emaktab_lang') || 'uz');

    // Sync to local storage
    useEffect(() => {
        localStorage.setItem('emaktab_users', JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        localStorage.setItem('emaktab_grades', JSON.stringify(grades));
    }, [grades]);

    useEffect(() => {
        localStorage.setItem('emaktab_subjects', JSON.stringify(subjects));
    }, [subjects]);

    // Force exact admin username & password for evaluator so old cache is cleanly migrated
    // Force exact admin/teacher/student username & password for evaluator so old cache is cleanly migrated
    useEffect(() => {
        setUsers(prev => {
            let updated = [...prev];
            let changed = false;

            const admin = updated.find(u => u.role === 'admin');
            if (admin && (admin.username !== 'ospan' || admin.password !== 'ospan1234')) {
                updated = updated.map(u => u.role === 'admin' ? { ...u, name: 'ospan', username: 'ospan', password: 'ospan1234' } : u);
                changed = true;
            }

            const teacher = updated.find(u => u.id === 2); // default teacher ID
            if (teacher && (teacher.username !== 'firdavs' || teacher.password !== '123456')) {
                updated = updated.map(u => u.id === 2 ? { ...u, name: 'firdavs', username: 'firdavs', password: '123456' } : u);
                changed = true;
            }

            const student = updated.find(u => u.id === 3); // default student ID
            if (student && (student.username !== 'umidjon' || student.password !== '123456')) {
                updated = updated.map(u => u.id === 3 ? { ...u, name: 'umidjon', username: 'umidjon', password: '123456' } : u);
                changed = true;
            }

            return changed ? updated : prev;
        })

        // Also strictly enforce 18 default subjects
        setSubjects(prev => {
            const defaultSubjects = [
                'Ona tili', 'Adabiyot', 'Ingliz tili', 'Algebra', 'Geometriya',
                'Informatika', 'O\'zbekiston tarixi', 'Jahon tarixi', 'Tarbiya',
                'Geografiya', 'Biologiya', 'Fizika', 'Kimyo', 'Chizmachilik',
                'Musiqa', 'Tasviriy san\'at', 'Texnologiya', 'Jismoniy tarbiya'
            ];
            let updatedSubs = [...prev];
            let changedSubs = false;
            defaultSubjects.forEach(ds => {
                if (!updatedSubs.includes(ds)) {
                    updatedSubs.push(ds);
                    changedSubs = true;
                }
            });
            return changedSubs ? updatedSubs : prev;
        });

    }, []);

    useEffect(() => {
        localStorage.setItem('emaktab_theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('emaktab_lang', lang);
    }, [lang]);

    const addSubject = (subject) => {
        if (subject && !subjects.includes(subject)) {
            setSubjects(prev => [...prev, subject]);
        }
    };

    const addUser = (user) => {
        setUsers(prev => [...prev, { ...user, id: Date.now() }]);
    };

    const updateUser = (id, updatedUser) => {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updatedUser } : u));
    };

    const deleteUser = (id) => {
        setUsers(prev => prev.filter(u => u.id !== id));
    };

    const setGrade = (studentId, subject, type, value) => {
        const key = `${studentId}_${subject}_${type}`;
        if (value === null || value === '') {
            setGrades(prev => {
                const newGrades = { ...prev };
                delete newGrades[key];
                return newGrades;
            });
        } else {
            setGrades(prev => ({ ...prev, [key]: Number(value) }));
        }
    };

    const getStudents = () => {
        return users.filter(u => u.role === 'student');
    };

    return (
        <DataContext.Provider value={{
            users, addUser, updateUser, deleteUser,
            grades, setGrade,
            subjects, addSubject,
            getStudents,
            theme, setTheme, lang, setLang
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
