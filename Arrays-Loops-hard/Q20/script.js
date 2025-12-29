document.getElementById("analyzeBtn").addEventListener("click", () => {
    const input = document.getElementById("marksInput").value.trim();
    const result = document.getElementById("result");

    if (!input) {
        result.textContent = "Please enter subject marks.";
        return;
    }

    const entries = input.split(",");
    let highestMark = -1;
    let topSubject = "";

    for (let i = 0; i < entries.length; i++) {
        const parts = entries[i].split("-");
        if (parts.length !== 2) continue;

        const subject = parts[0].trim();
        const mark = Number(parts[1].trim());

        if (!isNaN(mark) && mark > highestMark) {
            highestMark = mark;
            topSubject = subject;
        }
    }

    if (highestMark === -1) {
        result.textContent = "Invalid format. Use Subject-Mark.";
        return;
    }

    result.innerHTML = `
    🏆 Subject: <strong>${topSubject}</strong><br>
    📈 Highest Score: 
    <strong style="color:#4ade80">${highestMark}</strong>
  `;
});
