const solveBtn = document.getElementById('solveBtn');
const intervalInput = document.getElementById('intervalInput');
const resultSection = document.getElementById('resultSection');
const outputArray = document.getElementById('outputArray');
const countBadge = document.getElementById('countBadge');

// Convert HH or HH:MM to decimal
function timeToDecimal(timeStr) {
    const parts = timeStr.split(':');
    const h = parseInt(parts[0], 10);
    const m = parts[1] ? parseInt(parts[1], 10) : 0;
    if (h < 0 || h > 23 || m < 0 || m > 59) throw new Error("Invalid time: " + timeStr);
    return h + m / 60;
}

// Merge overlapping intervals
function mergeIntervals(intervals) {
    if (!intervals.length) return [];
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
        const last = merged[merged.length - 1];
        const current = intervals[i];
        if (current[0] <= last[1]) last[1] = Math.max(last[1], current[1]);
        else merged.push(current);
    }
    return merged;
}

solveBtn.addEventListener('click', () => {
    const input = intervalInput.value.trim();
    if (!input) { alert("Enter intervals!"); return; }

    let intervals = [];
    try {
        input.split(';').map(s => s.trim()).forEach(part => {
            if (!part.includes('-')) throw new Error();
            const [startStr, endStr] = part.split('-').map(s => s.trim());
            const start = timeToDecimal(startStr);
            const end = timeToDecimal(endStr);
            if (end <= start) throw new Error();
            intervals.push([start, end]);
        });
    } catch {
        alert("Invalid format. Use HH-HH or HH:MM-HH:MM separated by semicolons.");
        return;
    }

    const merged = mergeIntervals(intervals);
    const resultStr = merged.map(([s, e]) => {
        const pad = n => n.toString().padStart(2, '0');
        const sh = Math.floor(s), sm = Math.round((s - sh) * 60);
        const eh = Math.floor(e), em = Math.round((e - eh) * 60);
        return `${pad(sh)}:${pad(sm)}-${pad(eh)}:${pad(em)}`;
    });

    outputArray.textContent = resultStr.join('; ');
    countBadge.textContent = `Blocks: ${merged.length}`;
    resultSection.style.display = 'block';
});
