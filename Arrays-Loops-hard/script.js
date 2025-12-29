let serviceQueue = ["Water Issue", "Power Cut", "Garbage Pickup"];
let ascending = true;

function renderQueue() {
  const box = document.getElementById("queueDisplay");
  box.innerHTML = "";

  serviceQueue.forEach(item => {
    const div = document.createElement("div");
    div.className = "request";
    div.textContent = item;
    box.appendChild(div);
  });

//   document.getElementById("joinView").textContent = serviceQueue.join(" → ");
  document.getElementById("stringView").textContent = serviceQueue.toString();
//   document.getElementById("localeView").textContent = serviceQueue.toLocaleString();
}

// push()
function addRequest() {
  const val = serviceInput.value.trim();
  if (!val) return;
  serviceQueue.push(val);
  renderQueue();
}

// unshift()
function addEmergency() {
  const val = serviceInput.value.trim();
  if (!val) return;
  serviceQueue.unshift("🚨 " + val);
  renderQueue();
}

// 🔴 FIXED DELETE UNIQUE WITH POPUP
function deleteUnique() {
  const val = serviceInput.value.trim();
  if (!val) {
    alert("Please enter a value to delete");
    return;
  }

  // check if item exists
  if (!serviceQueue.includes(val)) {
    alert("⚠️ Item is already deleted or not present in the list");
    return;
  }

  // delete only once
  serviceQueue = serviceQueue.filter(item => item !== val);
  alert(`✅ "${val}" has been deleted successfully`);
  renderQueue();
}

// sort A-Z / Z-A (ASCII)
function sortQueue() {
  if (ascending) {
    serviceQueue.sort();
  } else {
    serviceQueue.sort().reverse();
  }
  ascending = !ascending;
  renderQueue();
}

renderQueue();
