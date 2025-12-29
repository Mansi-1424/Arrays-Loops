// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const findBtn = document.getElementById('findBtn');
const resetBtn = document.getElementById('resetBtn');
const resultOutput = document.getElementById('resultOutput');

// State
let myArray = [1, 2, 3, 4, 5];

// Init
renderArray();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
findBtn.addEventListener('click', findElement);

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

function findElement() {
    // THE TASK: find(x => x > 2)
    const found = myArray.find(x => x > 2);

    if (found !== undefined) {
        resultOutput.textContent = found;
        resultOutput.classList.add('show-result');
        // Optional: Highlight success
        resultOutput.style.color = 'green';
    } else {
        resultOutput.textContent = "Not Found";
        resultOutput.classList.add('show-result');
        // Optional: Highlight failure
        resultOutput.style.color = 'red';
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
    resultOutput.style.color = 'inherit';
}
