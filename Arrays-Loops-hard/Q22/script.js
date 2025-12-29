document.getElementById("checkBtn").addEventListener("click", () => {
    const sensorInput = document.getElementById("sensorInput").value.trim();
    const limitInput = document.getElementById("limitInput").value.trim();
    const output = document.getElementById("output");

    if (!sensorInput || !limitInput) {
        output.textContent = "Please enter sensor readings and safe limit.";
        return;
    }

    const readings = sensorInput
        .split(",")
        .map(val => Number(val.trim()))
        .filter(val => !isNaN(val));

    const safeLimit = Number(limitInput);

    if (readings.length === 0 || isNaN(safeLimit)) {
        output.textContent = "Invalid input values.";
        return;
    }

    let alertTriggered = false;
    let breachedValues = [];

    // Loop through sensor readings
    for (let i = 0; i < readings.length; i++) {
        if (readings[i] > safeLimit) {
            alertTriggered = true;
            breachedValues.push(readings[i]);
        }
    }

    if (alertTriggered) {
        output.innerHTML = `
      🚨 <span class="alert">ALERT TRIGGERED!</span><br>
      Unsafe Readings Detected: ${breachedValues.join(", ")}<br>
      Safe Limit: ${safeLimit}
    `;
    } else {
        output.innerHTML = `
      ✅ <span class="safe">All sensors within safe range</span><br>
      Safe Limit: ${safeLimit}
    `;
    }
});
