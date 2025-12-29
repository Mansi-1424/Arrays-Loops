// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const filterBtn = document.getElementById('filterBtn');
const resetBtn = document.getElementById('resetBtn');
const resultOutput = document.getElementById('resultOutput');

// State
let myArray = [1, 2, 3, 4, 5, 6, 7, 8];

// Init
renderArray();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
filterBtn.addEventListener('click', filterEvens);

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

function filterEvens() {
    // THE TASK: filter(x => x % 2 === 0)
    const evens = myArray.filter(x => x % 2 === 0);

    if (evens.length > 0) {
        resultOutput.textContent = evens.join(', ');
        resultOutput.classList.add('show-result');
    } else {
        resultOutput.textContent = "No even numbers found";
        resultOutput.classList.add('show-result');
    }
}

function resetArray() {
    myArray = [1, 2, 3, 4, 5, 6, 7, 8];
    renderArray();
    clearResult();
}

function clearResult() {
    resultOutput.textContent = '';
    resultOutput.classList.remove('show-result');
}
