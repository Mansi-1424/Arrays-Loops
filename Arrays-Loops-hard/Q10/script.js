document.addEventListener('DOMContentLoaded', () => {
    const solveBtn = document.getElementById('solveBtn');
    const resultSection = document.getElementById('resultSection');
    const visualizer = document.getElementById('visualizer');
    const arrayInput = document.getElementById('arrayInput');
    const countBadge = document.getElementById('countBadge');

    solveBtn.addEventListener('click', () => {
        const inputStr = arrayInput.value.trim();

        if (!inputStr) {
            alert('Please enter inventory weights!');
            return;
        }

        const weights = inputStr.split(',')
            .map(s => parseInt(s.trim()))
            .filter(n => !isNaN(n));

        if (weights.length === 0) {
            alert('Please enter a valid sequence of weights!');
            return;
        }

        const balancedArr = balanceWeights(weights);
        updateUI(balancedArr);
    });

    function balanceWeights(arr) {
        // 1. Create a copy and sort (Ascending)
        const sorted = [...arr].sort((a, b) => a - b);
        const n = sorted.length;
        const result = [];

        // 2. Naive Alternating logic: Max, Min, Second Max, Second Min...
        let start = 0;
        let end = n - 1;

        while (start <= end) {
            // Pick Max (if available)
            if (end >= start) {
                result.push({ value: sorted[end], type: 'max' });
                end--;
            }

            // Pick Min (if available)
            if (start <= end) {
                result.push({ value: sorted[start], type: 'min' });
                start++;
            }
        }

        return result;
    }

    function updateUI(balancedArr) {
        resultSection.style.display = 'block';
        visualizer.innerHTML = '';
        countBadge.textContent = `Items: ${balancedArr.length}`;

        balancedArr.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'item-card';

            card.innerHTML = `
                <span class="weight-val">${item.value}</span>
                <span class="type-tag ${item.type}">${item.type}</span>
            `;

            card.style.animationDelay = `${index * 0.1}s`;
            visualizer.appendChild(card);
        });

        // Smooth scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }
});
旋
