document.getElementById("analyzeBtn").addEventListener("click", () => {
    const input = document.getElementById("marksInput").value.trim();
    const output = document.getElementById("output");

    if (!input) {
        output.textContent = "Please enter student marks.";
        return;
    }

    const marks = input
        .split(",")
        .map(v => Number(v.trim()))
        .filter(v => !isNaN(v) && v >= 0 && v <= 100);

    if (marks.length === 0) {
        output.textContent = "Invalid marks. Enter numbers between 0 and 100.";
        return;
    }

    let gradeA = 0;
    let gradeB = 0;
    let gradeC = 0;

    // Loop through marks
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] >= 75) {
            gradeA++;
        } else if (marks[i] >= 50) {
            gradeB++;
        } else {
            gradeC++;
        }
    }

    output.innerHTML = `
    Total Students: <strong>${marks.length}</strong><br><br>
    <span style="color:#4ade80">Grade A (75+):</span> <strong>${gradeA}</strong><br>
    <span style="color:#60a5fa">Grade B (50–74):</span> <strong>${gradeB}</strong><br>
    <span style="color:#f87171">Grade C (&lt;50):</span> <strong>${gradeC}</strong>
  `;
});
