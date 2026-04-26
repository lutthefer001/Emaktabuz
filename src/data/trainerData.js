export const getQuestions = (subject, trainerId) => {
    // Math/Algebra exact questions for better demo
    const mathQuestions1 = [
        { q: "2 ning 5-darajasi nechaga teng?", options: ["16", "32", "64", "25"], answer: 1 },
        { q: "x + 15 = 40 tenglamani yeching", options: ["25", "20", "30", "35"], answer: 0 },
        { q: "Ildiz ostida 144 nechaga teng?", options: ["10", "12", "14", "16"], answer: 1 },
        { q: "100 ning 20% i qancha?", options: ["10", "20", "25", "30"], answer: 1 },
        { q: "7 * 8 = ?", options: ["54", "56", "64", "48"], answer: 1 },
        { q: "5! (5 faktorial) nechaga teng?", options: ["100", "120", "150", "60"], answer: 1 },
        { q: "3x = 27, x=?", options: ["6", "7", "8", "9"], answer: 3 },
        { q: "Logarifm asos 10 dan 100 nechaga teng?", options: ["1", "2", "3", "10"], answer: 1 },
        { q: "-5 + (-8) = ?", options: ["-3", "-13", "13", "3"], answer: 1 },
        { q: "Kvadratning tomoni 4 bo'lsa, uning yuzi nechaga teng?", options: ["8", "12", "16", "20"], answer: 2 },
    ];

    const physicsQuestions = [
        { q: "Kuch qanday harf bilan belgilanadi?", options: ["m", "v", "F", "a"], answer: 2 },
        { q: "Erkin tushish tezlanishi g=?", options: ["9.8 m/s²", "10.5 m/s²", "8.9 m/s²", "12.0 m/s²"], answer: 0 },
        { q: "Nyutonning nechta qonuni bor?", options: ["1", "2", "3", "4"], answer: 2 },
        { q: "Tezlik qaysi harf bilan belgilanadi?", options: ["v", "s", "t", "a"], answer: 0 },
        { q: "Massaning o'lchov birligi?", options: ["Metr", "Kilogramm", "Sekund", "Nyuton"], answer: 1 },
        { q: "Energiyaning o'lchov birligi nə?", options: ["Vatt", "Joul", "Paskal", "Gers"], answer: 1 },
        { q: "Bosim qanday formula bilan topiladi?", options: ["P=F/S", "P=m*g", "P=v/t", "P=A/t"], answer: 0 },
        { q: "Zichlik formulasini toping.", options: ["p=m/V", "p=F/S", "p=m*a", "p=v*t"], answer: 0 },
        { q: "Tok kuchi nimada o'lchanadi?", options: ["Amper", "Volt", "Om", "Vatt"], answer: 0 },
        { q: "Kapasitet birligi nima?", options: ["Farada", "Henri", "Kulon", "Tesla"], answer: 0 },
    ];

    if ((subject === 'Algebra' || subject === 'Matematika') && trainerId === 1) return mathQuestions1;
    if (subject === 'Fizika' && trainerId === 1) return physicsQuestions;

    // Generic generator for other subjects / trainers to always give exactly 10 questions
    const questions = [];
    for (let i = 1; i <= 10; i++) {
        questions.push({
            q: `${subject} fani bo'yicha ${trainerId}-trenajerning ${i}-chi maxsus nazorat savoli. Mantiqiy jihatdan eng to'g'ri variantni tanlang:`,
            options: [
                `Xato variant A`,
                `To'g'ri yechim va isbot`,
                `Chalg'ituvchi variant C`,
                `Umutuman xato D`
            ],
            answer: 1 // Correct is initially index 1
        });
    }

    // Shuffle options to make it randomized and challenging
    return questions.map(q => {
        const correctOption = q.options[q.answer];
        const shuffled = [...q.options].sort(() => Math.random() - 0.5);
        const newAnswerIndex = shuffled.indexOf(correctOption);
        return {
            q: q.q,
            options: shuffled,
            answer: newAnswerIndex
        };
    });
};
