document.addEventListener('DOMContentLoaded', () => {
    const patternInput = document.getElementById('patternInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const randomBtn = document.getElementById('randomBtn');
    const dataList = document.getElementById('dataList');
    const resultOutput = document.getElementById('resultOutput');
    const statusMsg = document.getElementById('statusMsg');

    const displayPattern = () => {
        const rawInput = patternInput.value;
        const arr = rawInput
            .split(/[ ,]+/)
            .map(v => v.trim())
            .filter(v => v === '0' || v === '1');

        if (arr.length === 0) {
            statusMsg.textContent = "Please enter only 0s and 1s.";
            resultOutput.textContent = "—";
            dataList.innerHTML = '';
            return;
        }

        renderItems(arr);
        resultOutput.textContent = arr.length;
        statusMsg.textContent = "Pattern displayed successfully.";
    };

    const renderItems = (arr) => {
        dataList.innerHTML = '';
        arr.forEach((val, idx) => {
            const div = document.createElement('div');
            div.className = 'item';
            div.textContent = val;
            dataList.appendChild(div);
        });
    };

    const generateRandom = () => {
        const length = 10;
        const randomData = Array.from({ length }, () =>
            Math.random() < 0.5 ? 0 : 1
        );
        patternInput.value = randomData.join(', ');
        displayPattern();
    };

    analyzeBtn.addEventListener('click', displayPattern);
    randomBtn.addEventListener('click', generateRandom);

    displayPattern();
});

