// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const sortBtn = document.getElementById('sortBtn');
const resetBtn = document.getElementById('resetBtn');
const resultOutput = document.getElementById('resultOutput');

// State - Unsorted initially
let myArray = [40, 10, 15, 20, 5, 1];

// Init
renderArray();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
sortBtn.addEventListener('click', sortArray);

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
        // Enforce Numbers for sorting demo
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

function sortArray() {
    // Check empty
    if (myArray.length === 0) {
        resultOutput.textContent = "[]";
        resultOutput.classList.add('show-result');
        return;
    }

    // THE TASK: sort((a,b) => a-b)
    // Create a COPY to sort so we don't mess up the input list visual order if we wanted to show before/after
    // But usually for these demos, we just sort the array itself or show the sorted string. 
    // Let's sort the array proper and update the view to show it IS sorted.

    myArray.sort((a, b) => a - b);

    renderArray(); // Update the main list to show it's sorted now

    // Also show in result box as string
    resultOutput.textContent = myArray.join(', ');
    resultOutput.classList.add('show-result');
}

function resetArray() {
    myArray = [40, 10, 15, 20, 5, 1]; // Reset to default unsorted
    renderArray();
    clearResult();
}

function clearResult() {
    resultOutput.textContent = '';
    resultOutput.classList.remove('show-result');
}
