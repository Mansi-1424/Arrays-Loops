let inventory = ["Laptop", "Mouse", "Mouse", "Keyboard"];

function render() {
  const display = document.getElementById("inventoryDisplay");
  display.innerHTML = "";

  inventory.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = item;
    display.appendChild(div);
  });
}

// ADD ITEM
function addItem() {
  const input = document.getElementById("itemInput");
  const value = input.value.trim();

  if (!value) {
    alert("Please enter an item name.");
    return;
  }

  inventory.push(value);
  input.value = "";
  render();
}

// DELETE ONE OCCURRENCE (DUPLICATE SAFE)
function deleteItem() {
  const input = document.getElementById("itemInput");
  const value = input.value.trim();

  if (!value) {
    alert("Please enter an item to delete.");
    return;
  }

  // Find index of ONE occurrence
  const index = inventory.indexOf(value);

  if (index === -1) {
    alert("⚠️ Item already deleted or not present in queue.");
    return;
  }

  // Remove ONLY one matching item
  inventory.splice(index, 1);

  input.value = "";
  render();
}

// SORT A → Z
function sortAZ() {
  inventory.sort((a, b) => a.localeCompare(b));
  render();
}

// SORT Z → A
function sortZA() {
  inventory.sort((a, b) => b.localeCompare(a));
  render();
}

// SORT ASCII
function sortASCII() {
  inventory.sort((a, b) => a.charCodeAt(0) - b.charCodeAt(0));
  render();
}

render();
