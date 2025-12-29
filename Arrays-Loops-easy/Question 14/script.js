// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const loopBtn = document.getElementById('loopBtn');
const resetBtn = document.getElementById('resetBtn');
const consoleOutput = document.getElementById('consoleOutput');

// State
let myArray = ["One", "Two", "Three"];

// Init
renderArray();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
loopBtn.addEventListener('click', runForLoop);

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

function runForLoop() {
    // Clear console to show fresh iteration
    consoleOutput.innerHTML = '';

    if (myArray.length === 0) {
        appendLog("Array is empty, nothing to loop.");
        return;
    }

    appendLog("--- Starting For Loop ---");

    // THE TASK: for (let i = 0; i < arr.length; i++)
    for (let i = 0; i < myArray.length; i++) {
        // Log to visual console
        appendLog(`i=${i}: ${myArray[i]}`);

        // Log to real console
        console.log(myArray[i]);
    }

    appendLog("--- Loop Finished ---");
}

function resetArray() {
    myArray = ["One", "Two", "Three"];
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
