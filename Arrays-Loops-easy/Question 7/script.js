// Elements
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const arrayList = document.getElementById('arrayList');
const shiftBtn = document.getElementById('shiftBtn');
const resetBtn = document.getElementById('resetBtn');
const removedItemSpan = document.getElementById('removedItem');

// State
let myArray = [1, 2, 3, 4, 5];

// Init
renderArray();

// Listeners
addBtn.addEventListener('click', addItem);
resetBtn.addEventListener('click', resetArray);
shiftBtn.addEventListener('click', removeFirst);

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
        // Try to parse number if it looks like one, else keep string
        const numValue = Number(value);
        const finalValue = isNaN(numValue) ? value : numValue;

        myArray.push(finalValue);
        itemInput.value = '';
        itemInput.focus();
        renderArray();
    }
}

function removeFirst() {
    if (myArray.length === 0) {
        removedItemSpan.textContent = "Nothing to remove!";
        return;
    }

    // THE TASK: shift()
    const removed = myArray.shift();

    removedItemSpan.textContent = removed;
    renderArray();
}

function resetArray() {
    myArray = [1, 2, 3, 4, 5];
    removedItemSpan.textContent = "...";
    renderArray();
}
