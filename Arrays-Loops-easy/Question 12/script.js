// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const mapBtn = document.getElementById('mapBtn');
const resetBtn = document.getElementById('resetBtn');
const resultOutput = document.getElementById('resultOutput');

// State
let myArray = [1, 2, 3, 4, 5];

// Init
renderArray();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
mapBtn.addEventListener('click', doubleElements);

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
        // Enforce Numbers
        const numValue = Number(value);
        if (!isNaN(numValue)) {
            myArray.push(numValue);
            itemInput.value = '';
            itemInput.focus();

            renderArray();
            clearResult();
        } else {
            alert("Please enter a valid number");
        }
    }
}

function doubleElements() {
    // THE TASK: map(x => x * 2)
    const doubled = myArray.map(x => x * 2);

    if (doubled.length > 0) {
        resultOutput.textContent = doubled.join(', ');
        resultOutput.classList.add('show-result');
    } else {
        resultOutput.textContent = "[]";
        resultOutput.classList.add('show-result');
    }
}

function resetArray() {
    myArray = [1, 2, 3, 4, 5];
    renderArray();
    clearResult();
}

function clearResult() {
    resultOutput.textContent = '';
    resultOutput.classList.remove('show-result');
}
