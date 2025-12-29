// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const lengthBtn = document.getElementById('lengthBtn');
const resetBtn = document.getElementById('resetBtn');
const resultOutput = document.getElementById('resultOutput');

// State
let myArray = [10, 20, 30, 40];

// Init
renderArray();
// Auto-show length on load (optional, but good for UX)
showLength();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
lengthBtn.addEventListener('click', showLength);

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
        // Try parsing number
        const numValue = Number(value);
        const finalValue = isNaN(numValue) ? value : numValue;

        myArray.push(finalValue);
        itemInput.value = '';
        itemInput.focus();

        renderArray();
        showLength(); // Update length immediately
    }
}

function showLength() {
    // THE TASK: array.length
    const len = myArray.length;

    resultOutput.textContent = len;
    resultOutput.classList.add('show-result');
}

function resetArray() {
    myArray = []; // Empty array
    renderArray();
    showLength();
}
