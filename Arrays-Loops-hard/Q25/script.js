// ===== POPUP ELEMENTS =====
const signalPopup = document.getElementById("signalPopup");
const signalPopupText = document.getElementById("signalPopupText");
const closeSignalPopup = document.getElementById("closeSignalPopup");

closeSignalPopup.addEventListener("click", () => {
  signalPopup.classList.remove("active");
});

// ===== MAIN VERIFICATION LOGIC =====
document.getElementById("verifyBtn").addEventListener("click", () => {
  const input = document.getElementById("signalInput").value.trim();
  const validDiv = document.getElementById("validSignals");
  const invalidDiv = document.getElementById("invalidSignals");

  validDiv.innerHTML = "";
  invalidDiv.innerHTML = "";

  if (!input) {
    validDiv.textContent = "Please enter signal codes.";
    return;
  }

  const signals = input
    .split(",")
    .map(v => v.trim())
    .filter(v => v !== "");

  const isPalindrome = value =>
    value === value.split("").reverse().join("");

  const valid = signals.filter(isPalindrome);
  const invalid = signals.filter(v => !isPalindrome(v));

  // ===== DISPLAY RESULTS =====
  validDiv.innerHTML = `
    🟢 Valid (Palindrome Signals):
    <span class="valid">${valid.join(", ") || "None"}</span>
  `;

  invalidDiv.innerHTML = `
    🔴 Corrupted (Non-Palindrome Signals):
    <span class="invalid">${invalid.join(", ") || "None"}</span>
  `;

  // ===== POPUP LOGIC =====
  if (valid.length > 0) {
    signalPopupText.innerHTML = `
      Secure palindrome signals detected:<br>
      <strong class="valid">${valid.join(", ")}</strong>
    `;
    signalPopup.classList.add("active");
  }
});
