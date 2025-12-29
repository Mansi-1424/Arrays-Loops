const calculateBtn = document.getElementById('calculateBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const arrayInput = document.getElementById('arrayInput');
const resultSection = document.getElementById('resultSection');
const resultGrid = document.getElementById('resultGrid');

calculateBtn.addEventListener('click', () => {
    const input = arrayInput.value.trim();

    if (!input) {
        showFeedback('Please enter some numbers.', 'error');
        return;
    }

    const values = input
        .split(',')
        .map(v => Number(v.trim()))
        .filter(v => !isNaN(v));

    if (values.length === 0) {
        showFeedback('Invalid input. Please use comma-separated numbers.', 'error');
        return;
    }

    // Calculation logic
    const totalProduct = values.reduce((acc, current) => acc * current, 1);
    const output = values.map(v => totalProduct / v);

    // UI Rendering
    resultGrid.innerHTML = '';
    resultSection.style.display = 'block';

    output.forEach((value, index) => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <span>Index ${index}</span>
            <strong>${Number.isInteger(value) ? value : value.toFixed(2)}</strong>
        `;
        resultGrid.appendChild(card);
    });

    // Smooth scroll to results
    resultSection.scrollIntoView({ behavior: 'smooth' });
});

clearBtn.addEventListener('click', () => {
    arrayInput.value = '';
    resultSection.style.display = 'none';
    resultGrid.innerHTML = '';
    arrayInput.focus();
});

copyBtn.addEventListener('click', () => {
    const cards = resultGrid.querySelectorAll('strong');
    const results = Array.from(cards).map(card => card.innerText).join(', ');

    if (results) {
        navigator.clipboard.writeText(results).then(() => {
            const originalText = copyBtn.innerText;
            copyBtn.innerText = 'Copied!';
            setTimeout(() => copyBtn.innerText = originalText, 2000);
        });
    }
});

function showFeedback(message, type) {
    // Simple alert for now, but can be improved with a toast system later
    alert(message);
}
