document.getElementById("calculateBtn").addEventListener("click", () => {
    const input = document.getElementById("usageInput").value.trim();
    const output = document.getElementById("output");

    if (!input) {
        output.textContent = "Please enter daily usage hours.";
        return;
    }

    const usageHours = input
        .split(",")
        .map(v => Number(v.trim()))
        .filter(v => !isNaN(v) && v >= 0);

    if (usageHours.length === 0) {
        output.textContent = "Invalid input. Enter valid numeric values.";
        return;
    }

    let totalUsage = 0;

    // Loop to calculate total usage
    for (let i = 0; i < usageHours.length; i++) {
        totalUsage += usageHours[i];
    }

    output.innerHTML = `
    Total Days Tracked: <strong>${usageHours.length}</strong><br>
    Total Usage Time: 
    <strong style="color:#4ade80">${totalUsage.toFixed(2)} hours</strong>
  `;
});
