// Basic DOM Manipulation
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const convertBtn = document.getElementById('convertBtn');
const resetBtn = document.getElementById('resetBtn');
const resultOutput = document.getElementById('resultOutput');

// Initial Data
let myColor = ["Red", "Green", "White", "Black"];

// Initialize View
renderArray();
// Auto-show result on load
convertArray();

// Event Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
convertBtn.addEventListener('click', convertArray);

// Allow "Enter" key to add items
itemInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addItem();
});

// Functions

function renderArray() {
    arrayList.innerHTML = '';
    for (let i = 0; i < myColor.length; i++) {
        const span = document.createElement('span');
        span.className = 'array-item';
        span.textContent = myColor[i];
        arrayList.appendChild(span);
    }
}

function addItem() {
    // Robust: trim whitespace
    const value = itemInput.value.trim();
    if (value !== '') {
        myColor.push(value);
        itemInput.value = '';
        itemInput.focus();
        renderArray();

        // Clear result on modification (optional, or could auto-update)
        resultOutput.textContent = '';
        resultOutput.classList.remove('show-result');
    }
}

function resetArray() {
    // Empty the array completely
    myColor = [];
    renderArray();
    resultOutput.textContent = '';
    resultOutput.classList.remove('show-result');
}

function convertArray() {
    // Handle empty array case for visibility
    if (myColor.length === 0) {
        resultOutput.textContent = '""';
        resultOutput.className = 'output-box show-result';
        return;
    }

    // Explicitly join with comma
    const result = myColor.join(',');

    resultOutput.textContent = result;
    resultOutput.className = 'output-box show-result';
}
