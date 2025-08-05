const profession = localStorage.getItem('selectedProfession');
if (!profession) window.location.href = "index.html";

const quizForm = document.getElementById('quizForm');
const professionData = quizData[profession];

professionData.categories.forEach((cat, catIndex) => {
    const catTitle = document.createElement('h2');
    catTitle.textContent = cat.name;
    quizForm.appendChild(catTitle);

    cat.questions.forEach((question, qIndex) => {
        const qEl = document.createElement('div');
        qEl.innerHTML = `<p>${question.q}</p>`;
        question.options.forEach((opt, optIndex) => {
            const input = document.createElement('input');
            input.type = "radio";
            input.name = `${catIndex}-${qIndex}`;
            input.value = question.scores[optIndex];
            qEl.appendChild(input);
            qEl.innerHTML += opt + "<br>";
        });
        quizForm.appendChild(qEl);
    });
});

document.getElementById('submitQuiz').addEventListener('click', () => {
    let totalScore = 0;
    let answered = true;

    document.querySelectorAll('input[type=radio]:checked').forEach(input => {
        totalScore += parseInt(input.value);
    });

    const totalQuestions = document.querySelectorAll('input[type=radio]').length / 4;
    if (document.querySelectorAll('input[type=radio]:checked').length < totalQuestions) {
        alert("Please answer all questions!");
        answered = false;
    }

    if (answered) {
        saveScore(profession, totalScore);
        window.location.href = "dashboard.html";
    }
});