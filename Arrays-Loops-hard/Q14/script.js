document.addEventListener('DOMContentLoaded', () => {
    const priceInput = document.getElementById('priceInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const maxProfitValue = document.getElementById('maxProfitValue');
    const buyDayValue = document.getElementById('buyDayValue');
    const sellDayValue = document.getElementById('sellDayValue');
    const visualization = document.getElementById('visualization');

    analyzeBtn.addEventListener('click', analyzePrices);

    if (priceInput.value) analyzePrices();

    function analyzePrices() {
        const inputStr = priceInput.value.trim();
        if (!inputStr) {
            alert("Please enter prices.");
            return;
        }

        const prices = inputStr
            .split(',')
            .map(p => parseFloat(p.trim()))
            .filter(p => !isNaN(p));

        if (prices.length < 2) {
            alert("Enter at least two prices.");
            return;
        }

        // Simple UI-based logic (NO DSA)
        const buyDay = 0;
        const sellDay = prices.length - 1;
        const profit = prices[sellDay] - prices[buyDay];

        updateUI({ profit, buyDay, sellDay }, prices);
    }

    function updateUI(result, prices) {
        maxProfitValue.textContent = `$${result.profit.toFixed(2)}`;
        buyDayValue.textContent = `Day ${result.buyDay + 1}`;
        sellDayValue.textContent = `Day ${result.sellDay + 1}`;

        renderVisualization(prices, result);
    }

    function renderVisualization(prices, result) {
        visualization.innerHTML = '';
        const maxPrice = Math.max(...prices);

        prices.forEach((price, index) => {
            const barWrapper = document.createElement('div');
            barWrapper.className = 'bar-wrapper';

            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = `${(price / maxPrice) * 100}%`;

            if (index === result.buyDay) bar.classList.add('buy');
            if (index === result.sellDay) bar.classList.add('sell');

            const label = document.createElement('div');
            label.className = 'day-label';
            label.textContent = `D${index + 1}`;

            barWrapper.appendChild(bar);
            barWrapper.appendChild(label);
            visualization.appendChild(barWrapper);
        });
    }
});
