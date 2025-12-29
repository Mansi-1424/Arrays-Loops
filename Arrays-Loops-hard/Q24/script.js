// ===== POPUP ELEMENTS =====
const popupOverlay = document.getElementById("popupOverlay");
const popupContent = document.getElementById("popupContent");
const closePopup = document.getElementById("closePopup");

closePopup.addEventListener("click", () => {
  popupOverlay.classList.remove("active");
});

// ===== MAIN LOGIC =====
document.getElementById("scanBtn").addEventListener("click", () => {
  const input = document.getElementById("codeInput").value.trim();
  const secureDiv = document.getElementById("secure");
  const insecureDiv = document.getElementById("insecure");

  secureDiv.innerHTML = "";
  insecureDiv.innerHTML = "";

  if (!input) {
    secureDiv.textContent = "Please enter access codes.";
    return;
  }

  const codes = input
    .split(",")
    .map(v => Number(v.trim()))
    .filter(v => !isNaN(v) && v > 1);

  // Prime check (array methods only)
  const isPrime = num =>
    Array.from({ length: num - 2 }, (_, i) => i + 2)
      .every(divisor => num % divisor !== 0);

  const primeCodes = codes.filter(isPrime);
  const nonPrimeCodes = codes.filter(code => !isPrime(code));

  // Result panel output
  secureDiv.innerHTML = `
    🔐 Secure (Prime Codes): 
    <span class="secure">${primeCodes.join(", ") || "None"}</span>
  `;

  insecureDiv.innerHTML = `
    ⚠️ Blocked (Non-Prime Codes): 
    <span class="insecure">${nonPrimeCodes.join(", ") || "None"}</span>
  `;

  // ===== POPUP TRIGGER =====
  if (primeCodes.length > 0) {
    popupContent.innerHTML = `
      Prime access codes verified:<br>
      <strong class="secure">${primeCodes.join(", ")}</strong>
    `;
    popupOverlay.classList.add("active");
  }
});
