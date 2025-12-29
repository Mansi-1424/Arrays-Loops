document.addEventListener('DOMContentLoaded', () => {
    const solveBtn = document.getElementById('solveBtn');
    const resultSection = document.getElementById('resultSection');
    const resultText = document.getElementById('resultText');
    const rangeBadge = document.getElementById('rangeBadge');
    const visualizer = document.getElementById('visualizer');
    const arrayInput = document.getElementById('arrayInput');
    const targetInput = document.getElementById('targetInput');

    solveBtn.addEventListener('click', () => {
        const inputStr = arrayInput.value.trim();
        const targetValue = parseInt(targetInput.value);

        if (!inputStr || isNaN(targetValue)) {
            alert('Please enter expenses and a target sum!');
            return;
        }

        const expenses = inputStr.split(',')
            .map(s => parseInt(s.trim()))
            .filter(n => !isNaN(n));

        if (expenses.length === 0) {
            alert('Please enter valid expenses!');
            return;
        }

        analyzeBudget(expenses, targetValue);
        resultSection.style.display = 'block';
        resultSection.scrollIntoView({ behavior: 'smooth' });
    });

    function analyzeBudget(expenses, target) {
        const n = expenses.length;
        let startIndex = -1;
        let endIndex = -1;

        // NAIVE JAVASCRIPT LOGIC O(N^2)
        // No prefix sums, no hash maps.
        for (let i = 0; i < n; i++) {
            let currentSum = 0;
            for (let j = i; j < n; j++) {
                currentSum += expenses[j];

                if (currentSum === target) {
                    startIndex = i;
                    endIndex = j;
                    break;
                }
            }
            if (startIndex !== -1) break;
        }

        // Update UI Summary
        if (startIndex !== -1) {
            resultText.innerHTML = `Found matching budget period from Index <span style="color: #06b6d4; font-weight: 700;">${startIndex}</span> to <span style="color: #06b6d4; font-weight: 700;">${endIndex}</span>.`;
            rangeBadge.textContent = `Range: [${startIndex}, ${endIndex}]`;
        } else {
            resultText.textContent = 'No contiguous period matches the exact target budget.';
            rangeBadge.textContent = 'Range: Not Found';
        }

        renderVisualizer(expenses, startIndex, endIndex);
    }

    function renderVisualizer(expenses, start, end) {
        visualizer.innerHTML = '';

        expenses.forEach((val, idx) => {
            const card = document.createElement('div');
            card.className = 'expense-card';
            card.textContent = val;

            if (start !== -1 && idx >= start && idx <= end) {
                card.classList.add('found');
            } else if (start !== -1) {
                card.classList.add('faded');
                card.style.opacity = '0.3';
            }

            card.style.animationDelay = `${idx * 0.05}s`;
            visualizer.appendChild(card);
        });
    }
});
旋
