function saveScore(profession, score) {
    const history = JSON.parse(localStorage.getItem('scoreHistory')) || [];
    history.push({ profession, score, date: new Date().toLocaleDateString() });
    localStorage.setItem('scoreHistory', JSON.stringify(history));
}

function getScoreHistory() {
    return JSON.parse(localStorage.getItem('scoreHistory')) || [];
}