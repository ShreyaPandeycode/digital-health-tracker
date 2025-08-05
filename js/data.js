const quizData = {
    student: {
        categories: [
            {
                name: "Screen Time & Usage",
                questions: [
                    { q: "How many total hours do you use digital devices daily?", options: ["0–2 hrs", "3–5 hrs", "6–8 hrs", "9+ hrs"], scores: [0,1,2,3] },
                    { q: "How many hours are productive (study, learning, coding)?", options: ["7+ hrs","4–6 hrs","2–3 hrs","0–1 hrs"], scores: [0,1,2,3] }
                ]
            },
            {
                name: "Sleep & Night Habits",
                questions: [
                    { q: "How often do you use your device after midnight?", options: ["Never","1–2 times/week","3–5 times/week","Daily"], scores: [0,1,2,3] }
                ]
            }
        ]
    },
    workingProfessional: {},
    gamer: {},
    freelancer: {},
    normalPerson: {}
};