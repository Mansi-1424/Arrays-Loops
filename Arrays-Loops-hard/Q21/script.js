// ===== POPUP ELEMENTS =====
const budgetPopup = document.getElementById("budgetPopup");
const budgetPopupBox = document.getElementById("budgetPopupBox");
const budgetPopupTitle = document.getElementById("budgetPopupTitle");
const budgetPopupText = document.getElementById("budgetPopupText");
const closeBudgetPopup = document.getElementById("closeBudgetPopup");

closeBudgetPopup.addEventListener("click", () => {
    budgetPopup.classList.remove("active");
});

// ===== MAIN LOGIC =====
document.getElementById("checkBtn").addEventListener("click", () => {
    const expenseInput = document.getElementById("expenseInput").value.trim();
    const budgetInput = document.getElementById("budgetInput").value.trim();
    const result = document.getElementById("result");

    if (!expenseInput || !budgetInput) {
        result.textContent = "Please enter both expenses and budget.";
        return;
    }

    const expenses = expenseInput
        .split(",")
        .map(val => Number(val.trim()))
        .filter(val => !isNaN(val) && val >= 0);

    const budget = Number(budgetInput);

    if (expenses.length === 0 || isNaN(budget)) {
        result.textContent = "Invalid input. Please check your values.";
        return;
    }

    let totalSpent = 0;

    for (let i = 0; i < expenses.length; i++) {
        totalSpent += expenses[i];
    }

    // ===== RESULT + POPUP =====
    if (totalSpent > budget) {
        result.innerHTML = `
          ⚠️ Total Spent: <strong>${totalSpent}</strong><br>
          💰 Budget: ${budget}<br>
          <span style="color:#f87171;">Budget Exceeded!</span>
        `;

        budgetPopupBox.className = "budget-popup error";
        budgetPopupTitle.textContent = "⚠️ Budget Exceeded";
        budgetPopupText.innerHTML = `
          You spent <strong>${totalSpent}</strong>, which exceeds your budget of
          <strong>${budget}</strong>.
        `;
        budgetPopup.classList.add("active");

    } else {
        result.innerHTML = `
          ✅ Total Spent: <strong>${totalSpent}</strong><br>
          💰 Budget: ${budget}<br>
          <span style="color:#4ade80;">Within Budget</span>
        `;

        budgetPopupBox.className = "budget-popup success";
        budgetPopupTitle.textContent = "✅ Budget Safe";
        budgetPopupText.innerHTML = `
          Great job! Your spending is within the budget limit.
        `;
        budgetPopup.classList.add("active");
    }
});
