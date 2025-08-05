const history = getScoreHistory();
const list = document.getElementById('scoreHistory');

history.forEach(entry => {
    const li = document.createElement('li');
    li.textContent = `${entry.date} - ${entry.profession} - Score: ${entry.score}`;
    list.appendChild(li);
});

const ctx = document.getElementById('scoreChart');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: history.map(h => h.date),
        datasets: [{
            label: 'Digital Health Score',
            data: history.map(h => h.score),
            borderColor: 'blue',
            fill: false
        }]
    }
});