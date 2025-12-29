const analyzeBtn = document.getElementById("analyzeBtn");
const valuesInput = document.getElementById("valuesInput");
const barGraph = document.getElementById("barGraph");

analyzeBtn.addEventListener("click", () => {
    const raw = valuesInput.value.trim();

    if (!raw) {
        alert("Please enter values");
        return;
    }

    const values = raw
        .split(",")
        .map(v => Number(v.trim()))
        .filter(v => !isNaN(v));

    if (values.length === 0) {
        alert("Enter valid numbers");
        return;
    }

    renderGraph(values);
});

// function renderGraph(values) {
//     barGraph.innerHTML = "";

//     const maxValue = Math.max(...values.map(v => Math.abs(v)));

//     values.forEach((value, index) => {
//         // Wrapper for bar + label
//         const barWrapper = document.createElement("div");
//         barWrapper.classList.add("bar-wrapper");

//         // Value label
//         const valueLabel = document.createElement("span");
//         valueLabel.classList.add("bar-value");
//         valueLabel.textContent = value;

//         // Bar element
//         const bar = document.createElement("div");
//         bar.classList.add("bar", value >= 0 ? "positive" : "negative");

//         const height = (Math.abs(value) / maxValue) * 100;
//         bar.style.height = `${height}%`;
//         bar.style.animationDelay = `${index * 0.1}s`;

//         // Append in correct order
//         if (value >= 0) {
//             barWrapper.appendChild(valueLabel);
//             barWrapper.appendChild(bar);
//         } else {
//             barWrapper.appendChild(bar);
//             barWrapper.appendChild(valueLabel);
//         }

//         barGraph.appendChild(barWrapper);
//     });
// }

function renderGraph(values) {
    barGraph.innerHTML = "";

    const maxValue = Math.max(...values.map(v => Math.abs(v)));

    values.forEach((value, index) => {

        // Wrapper
        const wrapper = document.createElement("div");
        wrapper.className = "bar-wrapper";

        // Value Text (ALWAYS ON TOP)
        const valueText = document.createElement("div");
        valueText.className = "bar-value";
        valueText.textContent = value;

        // Bar
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.classList.add(value >= 0 ? "positive" : "negative");

        const height = (Math.abs(value) / maxValue) * 100;
        bar.style.height = `${height}%`;
        bar.style.animationDelay = `${index * 0.1}s`;

        // Always same order
        wrapper.appendChild(valueText);
        wrapper.appendChild(bar);

        barGraph.appendChild(wrapper);
    });
}
