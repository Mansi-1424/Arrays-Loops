document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('inputData');
    const button = document.getElementById('cleanBtn');
    const output = document.getElementById('output');

    button.addEventListener('click', () => {
        const values = input.value
            .split(',')
            .map(v => Number(v.trim()))
            .filter(v => !isNaN(v));

        output.innerHTML = '';

        let nonZero = [];
        let zeros = [];

        values.forEach(val => {
            if (val === 0) {
                zeros.push(val);
            } else {
                nonZero.push(val);
            }
        });

        const finalQueue = [...nonZero, ...zeros];

        finalQueue.forEach(val => {
            const div = document.createElement('div');
            div.className = 'box';
            if (val === 0) div.classList.add('zero');
            div.textContent = val;
            output.appendChild(div);
        });
    });
});
