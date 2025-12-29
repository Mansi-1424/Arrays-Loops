document.addEventListener('DOMContentLoaded', () => {
    const auditBtn = document.getElementById('auditBtn');
    const sequenceInput = document.getElementById('sequenceInput');
    const resultsArea = document.getElementById('resultsArea');
    const visualizerPanel = document.getElementById('visualizerPanel');
    const missingVal = document.getElementById('missingVal');
    const repeatingVal = document.getElementById('repeatingVal');
    const packetGrid = document.getElementById('packetGrid');

    auditBtn.addEventListener('click', () => {
        const inputStr = sequenceInput.value;
        const arr = inputStr.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));

        if (arr.length < 2) {
            alert("Please enter at least 2 numbers.");
            return;
        }

        const n = arr.length;
        const result = auditSequence(arr, n);

        displayResults(result, arr, n);
    });

    /**
     * Naive approach to find missing and repeating numbers
     * Uses a frequency counter (basic logic)
     */
    function auditSequence(arr, n) {
        // Create frequency counter (1-indexed for convenience)
        const counts = {};
        for (let i = 1; i <= n; i++) {
            counts[i] = 0;
        }

        // Count occurrences using a simple loop
        for (let i = 0; i < arr.length; i++) {
            const num = arr[i];
            if (counts[num] !== undefined) {
                counts[num]++;
            }
        }

        let missing = -1;
        let repeating = -1;

        // Find missing and repeating by checking counts
        for (let i = 1; i <= n; i++) {
            if (counts[i] === 0) {
                missing = i;
            } else if (counts[i] > 1) {
                repeating = i;
            }
        }

        return { missing, repeating, counts };
    }

    function displayResults(result, originalArr, n) {
        // Show sections
        resultsArea.style.display = 'grid';
        visualizerPanel.style.display = 'block';

        // Set values with simple animation feel
        missingVal.textContent = result.missing !== -1 ? result.missing : "None";
        repeatingVal.textContent = result.repeating !== -1 ? result.repeating : "None";

        // Reset visualizer
        packetGrid.innerHTML = '';

        // Generate visualizer items
        for (let i = 1; i <= n; i++) {
            const packet = document.createElement('div');
            packet.className = 'packet';

            const count = result.counts[i];

            if (count === 0) {
                packet.classList.add('missing');
            } else if (count > 1) {
                packet.classList.add('repeating');
            } else {
                packet.classList.add('present');
            }

            packet.innerHTML = `
                <span class="label">PKT-${i}</span>
                <span class="num">${i}</span>
            `;

            // Staggered entrance animation
            packet.style.opacity = '0';
            packet.style.transform = 'translateY(10px)';
            packetGrid.appendChild(packet);

            setTimeout(() => {
                packet.style.transition = 'all 0.4s ease';
                packet.style.opacity = '1';
                packet.style.transform = 'translateY(0)';
            }, i * 30);
        }

        // Scroll to results
        resultsArea.scrollIntoView({ behavior: 'smooth' });
    }
});
