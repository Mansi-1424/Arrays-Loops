document.addEventListener('DOMContentLoaded', () => {
    const solveBtn = document.getElementById('solveBtn');
    const resultSection = document.getElementById('resultSection');
    const stepBadge = document.getElementById('stepBadge');
    const visualizer = document.getElementById('visualizer');
    const arrayInput = document.getElementById('arrayInput');
    const rotationInput = document.getElementById('rotationInput');

    solveBtn.addEventListener('click', () => {
        const inputStr = arrayInput.value.trim();
        const kStr = rotationInput.value.trim();

        if (!inputStr) {
            alert('Please enter employee names!');
            return;
        }

        const employees = inputStr.split(',').map(s => s.trim()).filter(s => s !== '');
        let k = parseInt(kStr);

        if (employees.length === 0) {
            alert('Please enter valid employee names!');
            return;
        }

        if (isNaN(k)) k = 0;

        rotateShifts(employees, k);
        resultSection.style.display = 'block';
        resultSection.scrollIntoView({ behavior: 'smooth' });
    });

    function rotateShifts(employees, k) {
        const n = employees.length;
        const normalizedK = k % n;
        stepBadge.textContent = `Steps: ${k}`;

        // logic: naive right rotation
        // We'll use slice for simplicity which is very "JS logic", 
        // effectively doing [last K] + [rest]

        let rotated;
        if (normalizedK === 0) {
            rotated = [...employees];
        } else {
            const part1 = employees.slice(n - normalizedK);
            const part2 = employees.slice(0, n - normalizedK);
            rotated = part1.concat(part2);
        }

        renderVisualizer(rotated, normalizedK);
    }

    function renderVisualizer(rotated, k) {
        visualizer.innerHTML = '';

        rotated.forEach((name, index) => {
            const card = document.createElement('div');
            card.className = 'shift-card';
            // Highlight the first K elements as they are the ones that moved from the back
            if (index < k) {
                card.classList.add('rotated');
            }
            card.textContent = name;
            card.style.animationDelay = `${index * 0.1}s`;
            visualizer.appendChild(card);
        });
    }
});
