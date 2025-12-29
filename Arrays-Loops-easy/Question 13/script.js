// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const logBtn = document.getElementById('logBtn');
const resetBtn = document.getElementById('resetBtn');
const consoleOutput = document.getElementById('consoleOutput');

// State
let myArray = ["Apple", "Banana", "Cherry"];

// Init
renderArray();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
logBtn.addEventListener('click', logElements);

// Enter key support
itemInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addItem();
});

// Functions
function renderArray() {
    arrayList.innerHTML = '';

    if (myArray.length === 0) {
        arrayList.innerHTML = '<span class="empty-msg">Array is empty</span>';
        return;
    }

    myArray.forEach(item => {
        const span = document.createElement('span');
        span.className = 'array-item';
        span.textContent = item;
        arrayList.appendChild(span);
    });
}

function addItem() {
    const value = itemInput.value.trim();
    if (value) {
        myArray.push(value);
        itemInput.value = '';
        itemInput.focus();

        renderArray();
        appendLog(`Added: "${value}"`);
    }
}

function logElements() {
    // Clear console first? Or keep history?
    // Let's clear to show the fresh iteration
    consoleOutput.innerHTML = '';

    if (myArray.length === 0) {
        appendLog("Array is empty, nothing to iterate.");
        return;
    }

    appendLog("--- Starting forEach Loop ---");

    // THE TASK: forEach(item => console.log(item))
    myArray.forEach((item, index) => {
        // Logging to our visual console
        // Adding a small delay for visual effect? No, simple is better.
        appendLog(`Index ${index}: ${item}`);

        // Literal console log as per task req
        console.log(item);
    });

    appendLog("--- Loop Finished ---");
}

function resetArray() {
    myArray = ["Apple", "Banana", "Cherry"];
    renderArray();
    consoleOutput.innerHTML = '<span class="console-comment">// Console cleared and array reset</span>';
}

function appendLog(text) {
    if (consoleOutput.innerHTML.includes('Logs will appear here')) {
        consoleOutput.innerHTML = '';
    }

    const div = document.createElement('div');
    div.className = 'log-entry';
    div.textContent = text;
    consoleOutput.appendChild(div);

    // Scroll to bottom
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
}
